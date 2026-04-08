"use client";
import { FileText, Trash2 } from "lucide-react";
import { useDropzone } from "react-dropzone";

export function ResumeDropzone({ files, setFiles }: { files: File[]; setFiles: (files: File[]) => void }) {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      "application/pdf": [".pdf"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
    },
    onDrop: (accepted) => setFiles([...files, ...accepted]),
  });
  return (
    <div className="space-y-4">
      <div {...getRootProps()} className={`cursor-pointer rounded-xl border-2 border-dashed p-8 text-center ${isDragActive ? "border-indigo-400 bg-indigo-50" : "border-slate-300"}`}>
        <input {...getInputProps()} />
        <p>Drag and drop PDF/DOCX resumes, or click to upload</p>
      </div>
      <div className="space-y-2">
        {files.map((f) => (
          <div key={`${f.name}-${f.size}`} className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
            <div className="flex items-center gap-2"><FileText className="h-4 w-4" /> <span>{f.name}</span> <span className="text-xs text-slate-500">({(f.size / 1024).toFixed(1)} KB)</span></div>
            <button onClick={() => setFiles(files.filter((x) => x !== f))}><Trash2 className="h-4 w-4 text-red-500" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}
