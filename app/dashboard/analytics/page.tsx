"use client";
import { Header } from "@/components/dashboard/Header";
import { Bar, BarChart, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [{ name: "Mon", value: 12 }, { name: "Tue", value: 18 }, { name: "Wed", value: 10 }, { name: "Thu", value: 22 }, { name: "Fri", value: 15 }];
export default function AnalyticsPage() {
  return <div className="space-y-4"><Header title="Analytics" breadcrumbs={["Dashboard","Analytics"]} /><div><input type="date" className="rounded border px-3 py-2" /> <input type="date" className="rounded border px-3 py-2" /></div><div className="grid gap-4 md:grid-cols-2">{Array.from({length:5}).map((_,i)=><div key={i} className="rounded-xl border bg-white p-4"><h3 className="mb-2 font-semibold">Chart {i+1}</h3><ResponsiveContainer width="100%" height={220}>{i%3===0?<LineChart data={data}><XAxis dataKey="name" /><YAxis /><Tooltip /><Line dataKey="value" stroke="#4f46e5" /></LineChart>:i%3===1?<BarChart data={data}><XAxis dataKey="name" /><YAxis /><Bar dataKey="value" fill="#10b981" /></BarChart>:<PieChart><Pie data={data} dataKey="value" nameKey="name" outerRadius={70} fill="#6366f1" /></PieChart>}</ResponsiveContainer></div>)}</div></div>;
}
