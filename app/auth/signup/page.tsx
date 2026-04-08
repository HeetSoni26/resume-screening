"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { supabase } from "@/lib/supabase";

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ fullName: "", company: "", email: "", password: "", confirm: "", terms: false });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 p-4">
      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow">
        <h1 className="mb-4 text-2xl font-bold">Create account</h1>
        <div className="grid gap-3">
          <Input label="Full Name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
          <Input label="Company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
          <Input label="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <Input label="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <Input label="Confirm Password" type="password" value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} />
          <label className="text-sm"><input type="checkbox" checked={form.terms} onChange={(e) => setForm({ ...form, terms: e.target.checked })} className="mr-2" />I agree to terms.</label>
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          <Button loading={loading} onClick={async () => {
            if (!form.terms) return setError("You must accept terms.");
            if (form.password !== form.confirm) return setError("Passwords do not match.");
            setLoading(true); setError("");
            const { error: e } = await supabase.auth.signUp({ email: form.email, password: form.password, options: { data: { full_name: form.fullName, company: form.company } } });
            setLoading(false); if (e) setError(e.message); else router.push("/dashboard");
          }}>Create account</Button>
          <p className="text-sm">Already registered? <Link href="/auth/login" className="text-indigo-600">Login</Link></p>
        </div>
      </div>
    </main>
  );
}
