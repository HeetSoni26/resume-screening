import { NextResponse } from "next/server";
import * as XLSX from "xlsx";
import { supabase } from "@/lib/supabase";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const jobId = searchParams.get("job_id");
  if (!jobId) return NextResponse.json({ error: "job_id required" }, { status: 400 });
  const { data } = await supabase.from("candidates").select("*").eq("job_id", jobId);
  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.json_to_sheet(data ?? []);
  XLSX.utils.book_append_sheet(wb, ws, "Candidates");
  const csv = XLSX.utils.sheet_to_csv(ws);
  return new NextResponse(csv, { headers: { "Content-Type": "text/csv", "Content-Disposition": `attachment; filename="candidates-${jobId}.csv"` } });
}
