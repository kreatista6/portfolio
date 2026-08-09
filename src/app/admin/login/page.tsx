"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setPending(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        router.push("/admin");
        router.refresh();
      } else {
        const data = (await res.json()) as { error?: string };
        setError(data.error ?? "Login failed");
        setPending(false);
      }
    } catch {
      setError("Something went wrong. Try again.");
      setPending(false);
    }
  }

  return (
    <main className="min-h-dvh flex items-center justify-center bg-background text-foreground px-6">
      <div className="w-full max-w-sm">
        <div className="border border-foreground/15 rounded-[4px] bg-[#0d0f14] p-8">
          <div className="mb-6">
            <p className="text-code tracking-[0.2em] text-foreground/50">
              ADMIN
            </p>
            <h1 className="text-subsection font-bold mt-1">Admin Login</h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="password"
                className="block text-code text-foreground/60 mb-2"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoFocus
                className="w-full px-3 py-2 bg-background border border-foreground/15 rounded-[4px] text-foreground outline-none focus:border-primary/60 transition-colors"
              />
            </div>

            {error && (
              <p className="text-code text-red-400" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={pending}
              className="w-full px-4 py-2 bg-primary text-black font-semibold rounded-[4px] hover:shadow-lg hover:shadow-primary/30 transition-all disabled:opacity-50"
            >
              {pending ? "Signing in…" : "Sign In"}
            </button>
          </form>
        </div>

        <p className="mt-4 text-center text-code text-foreground/40">
          <a
            href="/"
            className="hover:text-primary transition-colors"
          >
            ← Back to site
          </a>
        </p>
      </div>
    </main>
  );
}
