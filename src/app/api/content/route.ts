import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { getContent, saveContent, type SiteContent } from "@/lib/content";

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const content = await getContent();
  return NextResponse.json(content);
}

export async function PUT(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: Partial<SiteContent>;
  try {
    body = (await request.json()) as Partial<SiteContent>;
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const current = await getContent();
  const merged: SiteContent = {
    hero: body.hero ?? current.hero,
    skills: body.skills ?? current.skills,
    experience: body.experience ?? current.experience,
    certificates: body.certificates ?? current.certificates,
    contact: body.contact ?? current.contact,
  };

  const store = await saveContent(merged);
  revalidatePath("/");

  return NextResponse.json({ ok: true, store });
}
