"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow">
        <h1 className="mb-4 text-2xl font-bold">Login</h1>
        <div className="space-y-3">
          <Input label="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <div className="flex items-center justify-between text-sm"><label><input type="checkbox" className="mr-2" />Remember me</label><Link href="/auth/signup" className="text-indigo-600">Forgot password?</Link></div>
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          <Button loading={loading} className="w-full" onClick={async () => {
            setLoading(true); setError("");
            const { error: e } = await supabase.auth.signInWithPassword({ email, password });
            setLoading(false);
            if (e) setError(e.message); else router.push("/dashboard");
          }}>Login</Button>
          <p className="text-sm">No account? <Link href="/auth/signup" className="text-indigo-600">Sign up</Link></p>
        </div>
      </div>
    </main>
  );
}
