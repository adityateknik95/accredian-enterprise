import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const LEADS_FILE = path.join(process.cwd(), "data", "leads.json");
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function saveLead(lead) {
  // Works on local disk; on serverless hosts the filesystem is read-only,
  // so we fall back to logging. A real deployment would use a database here.
  try {
    await fs.mkdir(path.dirname(LEADS_FILE), { recursive: true });
    let leads = [];
    try {
      leads = JSON.parse(await fs.readFile(LEADS_FILE, "utf-8"));
    } catch {
      // first lead — file doesn't exist yet
    }
    leads.push(lead);
    await fs.writeFile(LEADS_FILE, JSON.stringify(leads, null, 2));
  } catch {
    console.log("New enquiry:", lead);
  }
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = body.name?.trim();
  const email = body.email?.trim();
  const company = body.company?.trim();
  const teamSize = body.teamSize?.trim();
  const message = body.message?.trim() || "";

  if (!name || !email || !company || !teamSize) {
    return NextResponse.json(
      { error: "Please fill in all required fields." },
      { status: 400 }
    );
  }

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  await saveLead({
    name,
    email,
    company,
    teamSize,
    message,
    submittedAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true }, { status: 201 });
}
