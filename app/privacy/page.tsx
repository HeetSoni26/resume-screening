export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-4xl p-6 md:p-10">
      <h1 className="text-3xl font-bold">Privacy Policy</h1>
      <p className="mt-3 text-slate-600">
        HireIQ stores uploaded resume data only for screening and evaluation workflows.
      </p>
      <div className="mt-6 space-y-3 text-sm text-slate-700">
        <p>1. Resume text is processed to generate screening scores and summaries.</p>
        <p>2. Do not upload sensitive personal data unless your process allows it.</p>
        <p>3. You are responsible for compliance with your local data protection laws.</p>
      </div>
    </main>
  );
}
