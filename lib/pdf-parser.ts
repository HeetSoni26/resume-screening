import mammoth from "mammoth";
import { PDFParse } from "pdf-parse";

export async function parseResume(file: File): Promise<{
  text: string;
  word_count: number;
  file_name: string;
}> {
  const bytes = Buffer.from(await file.arrayBuffer());
  let text = "";
  if (file.type.includes("pdf") || file.name.toLowerCase().endsWith(".pdf")) {
    const parser = new PDFParse({ data: bytes });
    const out = await parser.getText();
    await parser.destroy();
    text = out.text;
  } else if (
    file.type.includes("word") ||
    file.name.toLowerCase().endsWith(".docx")
  ) {
    const out = await mammoth.extractRawText({ buffer: bytes });
    text = out.value;
  }

  const cleaned = text.replace(/\s+/g, " ").trim().slice(0, 4000);
  return {
    text: cleaned,
    word_count: cleaned ? cleaned.split(" ").length : 0,
    file_name: file.name,
  };
}
