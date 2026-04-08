"use client";
import { motion } from "framer-motion";
import { Brain, CheckCircle2, ChevronDown, Star } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

const faqs = [
  "How accurate is the AI scoring?",
  "Can I upload DOCX files?",
  "How fast is screening?",
  "Do you support team accounts?",
  "Can I export reports?",
  "Is candidate data secure?",
];

export default function LandingPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <main className="bg-white text-slate-900">
      <nav className="sticky top-0 z-40 border-b border-slate-100 bg-white/90 backdrop-blur"><div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4"><div className="flex items-center gap-2 font-bold text-indigo-600"><Brain /> HireIQ</div><div className="hidden gap-6 md:flex"><a href="#features">Features</a><a href="#pricing">Pricing</a><a href="#faq">FAQ</a></div><div className="flex gap-2"><Link href="/dashboard"><Button variant="ghost">Open Dashboard</Button></Link><Link href="/dashboard/jobs/new"><Button>Start Free</Button></Link></div></div></nav>
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 md:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}><Badge color="purple">AI-Powered HR Tool</Badge><h1 className="mt-4 text-4xl font-bold md:text-5xl">Screen 500 Resumes in 60 Seconds with AI</h1><p className="mt-4 text-slate-600">Automate resume shortlisting, rank candidates, and focus only on top talent.</p><div className="mt-6 flex gap-3"><Link href="/dashboard/jobs/new"><Button>Start Free Trial</Button></Link><Link href="/dashboard"><Button variant="secondary">Watch Demo</Button></Link></div></motion.div>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-2xl border border-slate-200 p-6 shadow-sm">{["A. Johnson 92","B. Smith 87","C. Lee 81","D. Patel 74"].map((x) => <div key={x} className="mb-3 flex items-center justify-between rounded-lg bg-slate-50 p-3"><span>{x.split(" ")[0]} {x.split(" ")[1]}</span><Badge color="green">{x.split(" ")[2]}</Badge></div>)}</motion.div>
      </section>
      <section className="border-y border-slate-100 bg-slate-50"><div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 md:grid-cols-4">{["10x Faster","95% Accuracy","500+ Companies","2M+ Resumes"].map((s)=><div key={s} className="text-center font-semibold">{s}</div>)}</div></section>
      <section className="mx-auto max-w-7xl px-4 py-16"><h2 className="mb-8 text-center text-3xl font-bold">How It Works</h2><div className="grid gap-6 md:grid-cols-3">{["Post Job","Upload Resumes","Get AI Rankings"].map((s,i)=><div key={s} className="rounded-xl border p-6 text-center"><div className="mx-auto mb-3 h-10 w-10 rounded-full bg-indigo-100 text-indigo-600">{i+1}</div><h3 className="font-semibold">{s}</h3></div>)}</div></section>
      <section id="features" className="mx-auto max-w-7xl px-4 py-16"><h2 className="mb-8 text-3xl font-bold">Features</h2><div className="grid gap-4 md:grid-cols-3">{Array.from({ length: 6 }).map((_, i)=><div key={i} className="rounded-xl border p-5"><CheckCircle2 className="mb-2 text-indigo-600" /><h3 className="font-semibold">Feature {i+1}</h3><p className="text-sm text-slate-600">Powerful hiring workflow tools for recruiters.</p></div>)}</div></section>
      <section id="pricing" className="mx-auto max-w-7xl px-4 py-16"><h2 className="mb-8 text-3xl font-bold">Pricing</h2><div className="grid gap-4 md:grid-cols-3">{[{n:"Free",p:"$0"},{n:"Professional",p:"$99"},{n:"Enterprise",p:"$299"}].map((t)=><div key={t.n} className={`rounded-xl border p-6 ${t.n==="Professional"?"border-indigo-400":"border-slate-200"}`}><h3 className="font-semibold">{t.n} {t.n==="Professional"&&<Badge color="blue">Most Popular</Badge>}</h3><div className="my-3 text-3xl font-bold">{t.p}</div><ul className="mb-4 space-y-1 text-sm"><li>Unlimited screening</li><li>CSV export</li><li>Email workflows</li></ul><Link href="/dashboard/jobs/new"><Button className="w-full">{t.n==="Free"?"Start Free":"Choose Plan"}</Button></Link></div>)}</div></section>
      <section className="mx-auto max-w-7xl px-4 py-16"><h2 className="mb-8 text-3xl font-bold">Testimonials</h2><div className="grid gap-4 md:grid-cols-3">{["Sarah","Michael","Priya"].map((n)=><div key={n} className="rounded-xl border p-5"><div className="mb-2 h-10 w-10 rounded-full bg-slate-200" /><div className="mb-2 flex">{Array.from({length:5}).map((_,i)=><Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />)}</div><p className="text-sm text-slate-600">&ldquo;HireIQ helped us cut hiring time by 70%.&rdquo;</p><p className="mt-2 font-medium">{n}, HR Lead</p></div>)}</div></section>
      <section id="faq" className="mx-auto max-w-4xl px-4 py-16"><h2 className="mb-8 text-3xl font-bold">FAQ</h2><div className="space-y-2">{faqs.map((q,i)=><button key={q} className="w-full rounded-lg border p-4 text-left" onClick={()=>setOpen(open===i?null:i)}><div className="flex items-center justify-between"><span>{q}</span><ChevronDown className={`h-4 w-4 transition ${open===i?"rotate-180":""}`} /></div>{open===i?<motion.p initial={{opacity:0}} animate={{opacity:1}} className="mt-2 text-sm text-slate-600">Yes. HireIQ provides enterprise-grade capabilities for this requirement.</motion.p>:null}</button>)}</div></section>
      <section className="bg-indigo-600 px-4 py-16 text-center text-white"><h2 className="text-3xl font-bold">Ready to Hire Faster with AI?</h2><Link href="/dashboard"><Button className="mt-5 bg-white text-indigo-700 hover:bg-indigo-50">Open App</Button></Link></section>
      <footer className="border-t border-slate-200 px-4 py-8"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 md:flex-row"><p className="text-sm text-slate-500">© 2026 HireIQ. All rights reserved.</p><div className="flex gap-4 text-sm"><Link href="/terms">Terms</Link><Link href="/privacy">Privacy</Link><a href="https://twitter.com" target="_blank" rel="noreferrer">Twitter</a></div></div></footer>
    </main>
  );
}
