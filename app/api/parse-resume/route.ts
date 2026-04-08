import { NextResponse } from "next/server";
import mammoth from "mammoth";
import { PDFParse } from "pdf-parse";

export async function POST(req: Request) {
  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "File missing" }, { status: 400 });
  const bytes = Buffer.from(await file.arrayBuffer());
  let text = "";
  if (file.name.toLowerCase().endsWith(".pdf")) {
    const parser = new PDFParse({ data: bytes });
    text = (await parser.getText()).text;
    await parser.destroy();
  }
  else if (file.name.toLowerCase().endsWith(".docx")) text = (await mammoth.extractRawText({ buffer: bytes })).value;
  const cleaned = text.replace(/\s+/g, " ").trim().slice(0, 4000);
  return NextResponse.json({ text: cleaned, word_count: cleaned ? cleaned.split(" ").length : 0, file_name: file.name });
}
