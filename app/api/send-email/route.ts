import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

function htmlTemplate(type: "shortlist" | "rejection" | "interview", name: string) {
  if (type === "shortlist") return `<h2>Congratulations ${name}</h2><p>You are shortlisted for the next round.</p>`;
  if (type === "rejection") return `<h2>Hi ${name}</h2><p>Thank you for applying. We are moving ahead with other candidates.</p>`;
  return `<h2>Hello ${name}</h2><p>We would like to invite you for an interview.</p>`;
}

export async function POST(req: Request) {
  const body = await req.json() as { to: string; name: string; type: "shortlist" | "rejection" | "interview" };
  try {
    const res = await resend.emails.send({ from: "HireIQ <noreply@hireiq.ai>", to: body.to, subject: `HireIQ Update: ${body.type}`, html: htmlTemplate(body.type, body.name) });
    return NextResponse.json({ success: true, id: res.data?.id ?? null });
  } catch (error) {
    return NextResponse.json({ success: false, error: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}
