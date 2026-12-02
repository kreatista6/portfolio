# CVE content — Notion CRM

The homepage reads CVEs from a Notion database. Editing a row in Notion updates
the site within ~5 minutes — no deploy, no admin password.

## 1. Create the database

In your Notion workspace: new page → "Portfolio CRM" → `/database` → full page →
name it **CVEs**. Add these properties (names are matched case-insensitively,
types matter):

| Property            | Type   | Notes                          |
| ------------------- | ------ | ------------------------------ |
| Name                | Title  | Card title                     |
| CVE ID              | Text   | e.g. `CVE-2026-54107`          |
| Severity            | Select | Critical / High / Medium / Low / Info |
| CVSS                | Number | e.g. `9.8`                     |
| Vulnerability Class | Text   | e.g. `Use-After-Free`          |
| Program             | Text   | Vendor / bounty program        |
| Summary             | Text   | 1–3 sentences                  |
| Disclosed           | Date   | Drives ordering, newest first  |
| Advisory URL        | URL    |                                |
| Writeup URL         | URL    | Optional                       |
| Featured            | Checkbox | Tick exactly one             |
| Status              | Select | Draft / Published              |

Rows with `Status = Draft` never reach the site. Rows with no CVE ID and no
Name are skipped, so a half-typed row cannot break the layout.

## 2. Share it with the editor

Open the **CVEs database page** → `Share` → enter their email → **Can edit**.
Sharing the database page (not a parent page) limits them to this one page.
They accept the invite and can edit from desktop or the Notion mobile app.

## 3. Create the integration

Go to <https://www.notion.so/profile/integrations> → **New integration** →
select the workspace that owns the database → Internal → capabilities:
**Read content** only. Copy the Internal Integration Secret (`ntn_…`).

## 4. Connect the integration to the database

Open the CVEs database page → `•••` (top right) → **Connections** → connect the
integration. Skipping this returns `404 object_not_found` from the API.

## 5. Get the database ID

With the database open as a full page, the URL looks like:

```
https://www.notion.so/<workspace>/<32-char-database-id>?v=<view-id>
```

Copy the 32 characters before `?v=`. If you can't find it, use the Notion API
search endpoint with the integration token, or paste the data source ID instead —
`NOTION_CVE_DB_ID` accepts either a database ID or a data source ID.

Property names are matched loosely: `CVE ID` and `CVE_ID` both work, and
capitalisation is ignored.

## 6. Configure the environment

`.env.local` for local development, and Vercel → Settings → Environment
Variables (Production + Preview) for the live site:

```
NOTION_TOKEN=ntn_...
NOTION_CVE_DB_ID=32charid
```

Redeploy after adding them to Vercel. Both are server-only — never prefix with
`NEXT_PUBLIC_`.

## Behaviour

- Without the two env vars, or if Notion is unreachable, the site falls back to
  the seeded CVE in `src/data/content.ts`. It never renders an empty section.
- Responses are cached in memory for 5 minutes per server instance.
- The featured CVE gets the large typographic block; the rest appear in the
  archive grid below it. If no row is marked Featured, the newest one is used.
