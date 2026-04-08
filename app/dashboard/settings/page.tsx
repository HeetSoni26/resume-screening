"use client";
import { useState } from "react";
import { Header } from "@/components/dashboard/Header";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function SettingsPage() {
  const [tab, setTab] = useState<"profile" | "company" | "notifications">("profile");
  return <div className="space-y-4"><Header title="Settings" breadcrumbs={["Dashboard","Settings"]} /><div className="flex gap-2">{(["profile","company","notifications"] as const).map((t)=><Button key={t} variant={tab===t?"primary":"secondary"} onClick={()=>setTab(t)}>{t}</Button>)}</div><div className="rounded-xl border bg-white p-4">{tab==="profile"&&<div className="space-y-3"><Input label="Name" defaultValue="John Recruiter" /><Input label="Email" defaultValue="john@company.com" /><Input label="Change Password" type="password" /><Button>Save Profile</Button></div>}{tab==="company"&&<div className="space-y-3"><Input label="Company Name" defaultValue="Acme Inc" /><Input label="Size" defaultValue="51-200" /><Input label="Industry" defaultValue="SaaS" /><Button>Save Company</Button></div>}{tab==="notifications"&&<div className="space-y-3"><label><input type="checkbox" className="mr-2" defaultChecked />Shortlist emails</label><label><input type="checkbox" className="mr-2" defaultChecked />Rejection emails</label><Button>Save Notifications</Button></div>}</div></div>;
}
