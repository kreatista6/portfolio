import { promises as fs } from "fs";
import path from "path";
import {
  heroContent,
  skills,
  experience,
  certificates,
  contact,
  type HeroContent,
  type SkillCategory,
  type ExperienceEntry,
  type CertificateRecord,
  type ContactContent,
} from "@/data/content";

export interface SiteContent {
  hero: HeroContent;
  skills: SkillCategory[];
  experience: ExperienceEntry[];
  certificates: CertificateRecord[];
  contact: ContactContent;
}

export const defaultContent: SiteContent = {
  hero: heroContent,
  skills,
  experience,
  certificates,
  contact,
};

const KV_KEY = "portfolio:content";
const FILE_PATH = path.join(process.cwd(), "data", "content.json");

function kvConfigured(): boolean {
  return Boolean(
    process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN
  );
}

async function kvGet(): Promise<SiteContent | null> {
  const url = process.env.KV_REST_API_URL!;
  const token = process.env.KV_REST_API_TOKEN!;
  const res = await fetch(`${url}/get/${KV_KEY}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { result?: string | null };
  if (!data.result) return null;
  return JSON.parse(data.result) as SiteContent;
}

async function kvSet(content: SiteContent): Promise<void> {
  const url = process.env.KV_REST_API_URL!;
  const token = process.env.KV_REST_API_TOKEN!;
  await fetch(`${url}/set/${KV_KEY}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(content),
  });
}

async function fileGet(): Promise<SiteContent | null> {
  try {
    const raw = await fs.readFile(FILE_PATH, "utf8");
    return JSON.parse(raw) as SiteContent;
  } catch {
    return null;
  }
}

async function fileSet(content: SiteContent): Promise<void> {
  await fs.mkdir(path.dirname(FILE_PATH), { recursive: true });
  await fs.writeFile(FILE_PATH, JSON.stringify(content, null, 2), "utf8");
}

export async function getContent(): Promise<SiteContent> {
  if (kvConfigured()) {
    const stored = await kvGet();
    if (stored) return stored;
  }
  const filed = await fileGet();
  if (filed) return filed;
  return defaultContent;
}

export async function saveContent(
  content: SiteContent
): Promise<"kv" | "file" | "default"> {
  if (kvConfigured()) {
    await kvSet(content);
    return "kv";
  }
  try {
    await fileSet(content);
    return "file";
  } catch {
    // Read-only filesystem (e.g. production without KV configured).
    return "default";
  }
}

export function hasPersistentStore(): boolean {
  return kvConfigured();
}
