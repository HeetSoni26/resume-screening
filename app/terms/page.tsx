export default function TermsPage() {
  return (
    <main className="mx-auto max-w-4xl p-6 md:p-10">
      <h1 className="text-3xl font-bold">Terms of Service</h1>
      <p className="mt-3 text-slate-600">
        This demo project is provided for evaluation and internal testing of HireIQ workflows.
      </p>
      <div className="mt-6 space-y-3 text-sm text-slate-700">
        <p>1. Use this application responsibly for lawful recruiting workflows.</p>
        <p>2. Do not upload confidential resumes without appropriate consent.</p>
        <p>3. AI scores are assistive signals and not final hiring decisions.</p>
      </div>
    </main>
  );
}
