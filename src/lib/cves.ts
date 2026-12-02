import { fallbackCves, type CveEntry, type CveSeverity } from "@/data/content";

const NOTION_VERSION = "2026-03-11";
// No cache in development, so Notion edits show up immediately while setting up.
const CACHE_TTL_MS = process.env.NODE_ENV === "development" ? 0 : 5 * 60 * 1000;
const MAX_PAGES = 3; // 300 rows — a portfolio will never need more
const SEVERITIES: CveSeverity[] = ["Critical", "High", "Medium", "Low", "Info"];

// shortcut: per-instance cache, so each serverless instance refreshes on its own.
// Move to `use cache` + cacheTag when cacheComponents is enabled.
let cache: { at: number; data: CveEntry[] } | null = null;

type NotionProperty = {
  title?: { plain_text?: string }[];
  rich_text?: { plain_text?: string }[];
  select?: { name?: string } | null;
  status?: { name?: string } | null;
  number?: number | null;
  date?: { start?: string } | null;
  url?: string | null;
  checkbox?: boolean;
  formula?: { string?: string | null };
};

type NotionPage = { properties?: Record<string, NotionProperty> };

function normalize(name: string) {
  return name.replace(/[_\s]+/g, " ").trim().toLowerCase();
}

function getProperty(properties: Record<string, NotionProperty>, name: string) {
  const target = normalize(name);
  const key = Object.keys(properties).find(
    (candidate) => normalize(candidate) === target
  );
  return key ? properties[key] : undefined;
}

function getText(properties: Record<string, NotionProperty>, name: string) {
  const property = getProperty(properties, name);
  if (!property) return "";

  const richText = property.title ?? property.rich_text;
  if (Array.isArray(richText)) {
    return richText
      .map((part) => part.plain_text ?? "")
      .join("")
      .trim();
  }

  return (
    property.select?.name ??
    property.status?.name ??
    property.formula?.string ??
    ""
  ).trim();
}

function toCve(page: NotionPage): { cve: CveEntry; draft: boolean } | null {
  const properties = page.properties ?? {};
  const cveId = getText(properties, "CVE ID");
  const title = getText(properties, "Name");

  // Skip empty or half-created rows instead of rendering a broken card.
  if (!cveId && !title) return null;

  const severityName = getText(properties, "Severity");
  const cvss = getProperty(properties, "CVSS")?.number;

  return {
    draft: getText(properties, "Status").toLowerCase() === "draft",
    cve: {
      cveId: cveId || "Unassigned",
      title: title || cveId,
      vulnClass: getText(properties, "Vulnerability Class"),
      program: getText(properties, "Program"),
      severity:
        SEVERITIES.find(
          (severity) => severity.toLowerCase() === severityName.toLowerCase()
        ) ?? "Info",
      cvss: typeof cvss === "number" ? cvss : null,
      summary: getText(properties, "Summary"),
      disclosed: (getProperty(properties, "Disclosed")?.date?.start ?? "").slice(
        0,
        10
      ),
      advisoryUrl: getProperty(properties, "Advisory URL")?.url ?? "",
      writeupUrl: getProperty(properties, "Writeup URL")?.url ?? undefined,
      featured: getProperty(properties, "Featured")?.checkbox === true,
    },
  };
}

async function notionFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`https://api.notion.com/v1${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${process.env.NOTION_TOKEN}`,
      "Notion-Version": NOTION_VERSION,
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Notion ${response.status}: ${await response.text()}`);
  }

  return (await response.json()) as T;
}

async function resolveDataSourceId(): Promise<string | null> {
  const id = process.env.NOTION_CVE_DB_ID;
  if (!id) return null;

  try {
    // Notion now splits a database into data sources; the ID in the page URL is
    // the database, so resolve its first data source.
    const database = await notionFetch<{ data_sources?: { id?: string }[] }>(
      `/databases/${id}`
    );
    return database.data_sources?.[0]?.id ?? null;
  } catch {
    // Not a database ID — let the caller treat it as a data source ID.
    return id;
  }
}

async function fetchFromNotion(): Promise<CveEntry[]> {
  if (!process.env.NOTION_TOKEN) return [];

  const dataSourceId = await resolveDataSourceId();
  if (!dataSourceId) return [];

  const cves: CveEntry[] = [];
  let cursor: string | undefined;

  for (let page = 0; page < MAX_PAGES; page++) {
    const body: { page_size: number; start_cursor?: string } = { page_size: 100 };
    if (cursor) body.start_cursor = cursor;

    const result = await notionFetch<{
      results?: NotionPage[];
      has_more?: boolean;
      next_cursor?: string | null;
    }>(`/data_sources/${dataSourceId}/query`, {
      method: "POST",
      body: JSON.stringify(body),
    });

    for (const row of result.results ?? []) {
      const entry = toCve(row);
      if (entry && !entry.draft) cves.push(entry.cve);
    }

    if (!result.has_more || !result.next_cursor) break;
    cursor = result.next_cursor;
  }

  return cves;
}

export async function getCves(): Promise<CveEntry[]> {
  if (cache && Date.now() - cache.at < CACHE_TTL_MS) return cache.data;

  let data: CveEntry[];
  try {
    data = await fetchFromNotion();
  } catch (error) {
    console.error("[cves] Notion fetch failed, serving fallback:", error);
    return cache?.data ?? fallbackCves;
  }

  if (data.length === 0) data = fallbackCves;

  data.sort((a, b) => (b.disclosed || "").localeCompare(a.disclosed || ""));
  cache = { at: Date.now(), data };
  return data;
}

export function pickFeatured(cves: CveEntry[]): CveEntry | undefined {
  return cves.find((cve) => cve.featured) ?? cves[0];
}
