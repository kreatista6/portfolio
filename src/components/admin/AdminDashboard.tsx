"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type {
  HeroContent,
  SkillCategory,
  ExperienceEntry,
  CertificateRecord,
  ContactContent,
} from "@/data/content";
import type { SiteContent } from "@/lib/content";

type Tab = "hero" | "skills" | "experience" | "certificates" | "contact";

const TABS: { id: Tab; label: string }[] = [
  { id: "hero", label: "Hero" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "certificates", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

/* ---------- small field primitives ---------- */

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="block text-code text-foreground/60 mb-1.5">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3 py-2 bg-background border border-foreground/15 rounded-[4px] text-foreground outline-none focus:border-primary/60 transition-colors"
      />
    </label>
  );
}

function TextArea({
  label,
  value,
  onChange,
  rows = 3,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="block text-code text-foreground/60 mb-1.5">
        {label}
        {hint && (
          <span className="text-foreground/35 ml-2">{hint}</span>
        )}
      </span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        className="w-full px-3 py-2 bg-background border border-foreground/15 rounded-[4px] text-foreground outline-none focus:border-primary/60 transition-colors resize-y font-mono text-sm"
      />
    </label>
  );
}

function SectionCard({
  title,
  children,
  onRemove,
}: {
  title: string;
  children: React.ReactNode;
  onRemove?: () => void;
}) {
  return (
    <div className="border border-foreground/15 rounded-[4px] bg-[#0d0f14] p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-code font-bold tracking-[0.2em] uppercase text-foreground/70">
          {title}
        </h4>
        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="text-code text-red-400 hover:text-red-300 transition-colors"
          >
            Remove
          </button>
        )}
      </div>
      {children}
    </div>
  );
}

function AddButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="px-3 py-1.5 border border-primary/40 text-primary text-code rounded-[4px] hover:bg-primary/10 transition-colors"
    >
      + {label}
    </button>
  );
}

/* ---------- section editors ---------- */

function HeroEditor({
  hero,
  onChange,
}: {
  hero: HeroContent;
  onChange: (hero: HeroContent) => void;
}) {
  const set = (key: keyof HeroContent, value: string) =>
    onChange({ ...hero, [key]: value });

  return (
    <div className="grid sm:grid-cols-2 gap-4">
      <Field label="Name" value={hero.name} onChange={(v) => set("name", v)} />
      <Field label="Title" value={hero.title} onChange={(v) => set("title", v)} />
      <div className="sm:col-span-2">
        <Field
          label="Tagline"
          value={hero.tagline}
          onChange={(v) => set("tagline", v)}
        />
      </div>
      <Field
        label="Location"
        value={hero.location}
        onChange={(v) => set("location", v)}
      />
    </div>
  );
}

function SkillsEditor({
  skills,
  onChange,
}: {
  skills: SkillCategory[];
  onChange: (skills: SkillCategory[]) => void;
}) {
  return (
    <div className="space-y-4">
      {skills.map((cat, i) => (
        <SectionCard
          key={i}
          title={cat.category || `Category ${i + 1}`}
          onRemove={() =>
            onChange(skills.filter((_, idx) => idx !== i))
          }
        >
          <Field
            label="Category name"
            value={cat.category}
            onChange={(v) => {
              const next = [...skills];
              next[i] = { ...next[i], category: v };
              onChange(next);
            }}
          />
          <TextArea
            label="Skills"
            hint="one per line"
            value={cat.skills.join("\n")}
            onChange={(v) => {
              const next = [...skills];
              next[i] = {
                ...next[i],
                skills: v.split("\n").map((s) => s.trim()).filter(Boolean),
              };
              onChange(next);
            }}
          />
        </SectionCard>
      ))}
      <AddButton
        label="Add Category"
        onClick={() => onChange([...skills, { category: "", skills: [] }])}
      />
    </div>
  );
}

function ExperienceEditor({
  experience,
  onChange,
}: {
  experience: ExperienceEntry[];
  onChange: (experience: ExperienceEntry[]) => void;
}) {
  return (
    <div className="space-y-4">
      {experience.map((exp, i) => (
        <SectionCard
          key={i}
          title={exp.role || `Role ${i + 1}`}
          onRemove={() =>
            onChange(experience.filter((_, idx) => idx !== i))
          }
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <Field
              label="Role"
              value={exp.role}
              onChange={(v) => {
                const next = [...experience];
                next[i] = { ...next[i], role: v };
                onChange(next);
              }}
            />
            <Field
              label="Organization"
              value={exp.org}
              onChange={(v) => {
                const next = [...experience];
                next[i] = { ...next[i], org: v };
                onChange(next);
              }}
            />
            <Field
              label="Location"
              value={exp.location}
              onChange={(v) => {
                const next = [...experience];
                next[i] = { ...next[i], location: v };
                onChange(next);
              }}
            />
            <Field
              label="Date range"
              value={exp.dateRange}
              onChange={(v) => {
                const next = [...experience];
                next[i] = { ...next[i], dateRange: v };
                onChange(next);
              }}
            />
          </div>
          <TextArea
            label="Bullet points"
            hint="one per line"
            value={exp.bullets.join("\n")}
            onChange={(v) => {
              const next = [...experience];
              next[i] = {
                ...next[i],
                bullets: v.split("\n").map((s) => s.trim()).filter(Boolean),
              };
              onChange(next);
            }}
          />
        </SectionCard>
      ))}
      <AddButton
        label="Add Role"
        onClick={() =>
          onChange([
            ...experience,
            { role: "", org: "", location: "", dateRange: "", bullets: [] },
          ])
        }
      />
    </div>
  );
}

function CertificatesEditor({
  certificates,
  onChange,
}: {
  certificates: CertificateRecord[];
  onChange: (certificates: CertificateRecord[]) => void;
}) {
  return (
    <div className="space-y-4">
      {certificates.map((cert, i) => (
        <SectionCard
          key={i}
          title={cert.name || `Certificate ${i + 1}`}
          onRemove={() =>
            onChange(certificates.filter((_, idx) => idx !== i))
          }
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <Field
              label="Name"
              value={cert.name}
              onChange={(v) => {
                const next = [...certificates];
                next[i] = { ...next[i], name: v };
                onChange(next);
              }}
            />
            <Field
              label="Issuer"
              value={cert.issuer}
              onChange={(v) => {
                const next = [...certificates];
                next[i] = { ...next[i], issuer: v };
                onChange(next);
              }}
            />
            <Field
              label="Date"
              value={cert.date}
              onChange={(v) => {
                const next = [...certificates];
                next[i] = { ...next[i], date: v };
                onChange(next);
              }}
            />
            <Field
              label="Badge (emoji)"
              value={cert.badge ?? ""}
              onChange={(v) => {
                const next = [...certificates];
                next[i] = { ...next[i], badge: v || undefined };
                onChange(next);
              }}
            />
            <div className="sm:col-span-2">
              <Field
                label="Image path"
                value={cert.image ?? ""}
                onChange={(v) => {
                  const next = [...certificates];
                  next[i] = { ...next[i], image: v || undefined };
                  onChange(next);
                }}
              />
            </div>
            <div className="sm:col-span-2">
              <Field
                label="Verify URL"
                value={cert.verifyUrl ?? ""}
                onChange={(v) => {
                  const next = [...certificates];
                  next[i] = { ...next[i], verifyUrl: v || undefined };
                  onChange(next);
                }}
              />
            </div>
          </div>
        </SectionCard>
      ))}
      <AddButton
        label="Add Certificate"
        onClick={() =>
          onChange([
            ...certificates,
            { id: String(Date.now()), name: "", issuer: "", date: "" },
          ])
        }
      />
    </div>
  );
}

function ContactEditor({
  contact,
  onChange,
}: {
  contact: ContactContent;
  onChange: (contact: ContactContent) => void;
}) {
  const set = (key: keyof ContactContent, value: string) =>
    onChange({ ...contact, [key]: value });

  return (
    <div className="grid sm:grid-cols-2 gap-4">
      <Field label="Email" value={contact.email} onChange={(v) => set("email", v)} />
      <Field label="Location" value={contact.location} onChange={(v) => set("location", v)} />
      <Field label="GitHub URL" value={contact.github} onChange={(v) => set("github", v)} />
      <Field label="LinkedIn URL" value={contact.linkedin} onChange={(v) => set("linkedin", v)} />
      <div className="sm:col-span-2">
        <Field label="Blog URL" value={contact.blog} onChange={(v) => set("blog", v)} />
      </div>
    </div>
  );
}

/* ---------- dashboard ---------- */

export default function AdminDashboard() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("hero");
  const [content, setContent] = useState<SiteContent | null>(null);
  const [status, setStatus] = useState<{
    kind: "saving" | "saved" | "error";
    message?: string;
  } | null>(null);

  useEffect(() => {
    fetch("/api/content")
      .then(async (res) => {
        if (res.status === 401) {
          router.push("/admin/login");
          return null;
        }
        if (!res.ok) throw new Error("Failed to load content");
        return (await res.json()) as SiteContent;
      })
      .then((data) => {
        if (data) setContent(data);
      })
      .catch(() => setStatus({ kind: "error", message: "Failed to load content" }));
  }, [router]);

  async function handleSave() {
    if (!content) return;
    setStatus({ kind: "saving" });
    try {
      const res = await fetch("/api/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      if (!res.ok) throw new Error("Save failed");
      const data = (await res.json()) as { store?: string };
      setStatus({
        kind: "saved",
        message:
          data.store === "kv"
            ? "Saved to Vercel KV — site is updated."
            : data.store === "file"
              ? "Saved locally — site is updated."
              : "Saved for this session only. Configure Vercel KV to persist.",
      });
    } catch {
      setStatus({ kind: "error", message: "Save failed. Try again." });
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  if (!content) {
    return (
      <main className="min-h-dvh bg-background text-foreground flex items-center justify-center">
        <p className="text-code text-foreground/50">Loading…</p>
      </main>
    );
  }

  return (
    <main className="min-h-dvh bg-background text-foreground">
      <header className="border-b border-foreground/10 bg-[#0d0f14]">
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-code tracking-[0.2em] text-foreground/50">
              ADMIN
            </p>
            <h1 className="text-section-title font-bold">Content Editor</h1>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-code px-3 py-1.5 border border-foreground/15 rounded-[4px] hover:border-primary/40 transition-colors"
            >
              View site ↗
            </a>
            <button
              onClick={handleLogout}
              className="text-code px-3 py-1.5 border border-foreground/15 rounded-[4px] hover:border-red-400/60 hover:text-red-300 transition-colors"
            >
              Log out
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 md:px-12 py-8">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-4 py-2 text-code rounded-[4px] transition-colors ${
                tab === t.id
                  ? "bg-primary text-black font-semibold"
                  : "border border-foreground/15 text-foreground/70 hover:border-primary/40"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Editor */}
        <div className="mb-8">
          {tab === "hero" && (
            <HeroEditor
              hero={content.hero}
              onChange={(hero) => setContent({ ...content, hero })}
            />
          )}
          {tab === "skills" && (
            <SkillsEditor
              skills={content.skills}
              onChange={(skills) => setContent({ ...content, skills })}
            />
          )}
          {tab === "experience" && (
            <ExperienceEditor
              experience={content.experience}
              onChange={(experience) => setContent({ ...content, experience })}
            />
          )}
          {tab === "certificates" && (
            <CertificatesEditor
              certificates={content.certificates}
              onChange={(certificates) =>
                setContent({ ...content, certificates })
              }
            />
          )}
          {tab === "contact" && (
            <ContactEditor
              contact={content.contact}
              onChange={(contact) => setContent({ ...content, contact })}
            />
          )}
        </div>

        {/* Save bar */}
        <div className="sticky bottom-4 flex items-center justify-between gap-4 border border-foreground/15 rounded-[4px] bg-[#0d0f14] px-5 py-4">
          <div className="text-code text-foreground/50">
            {status?.kind === "saving" && "Saving…"}
            {status?.kind === "saved" && (
              <span className="text-primary">{status.message}</span>
            )}
            {status?.kind === "error" && (
              <span className="text-red-400">{status.message}</span>
            )}
            {!status && "Changes save for the whole site."}
          </div>
          <button
            onClick={handleSave}
            disabled={status?.kind === "saving"}
            className="px-5 py-2 bg-primary text-black font-semibold rounded-[4px] hover:shadow-lg hover:shadow-primary/30 transition-all disabled:opacity-50"
          >
            {status?.kind === "saving" ? "Saving…" : "Save Changes"}
          </button>
        </div>
      </div>
    </main>
  );
}
