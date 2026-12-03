"use client";

import { useEffect, useState } from "react";

type Vertical = "church" | "business" | "nonprofit";
type Item = { label: string; description: string; action: string };
const content: Record<Vertical, { title: string; strapline: string; accent: string; items: Item[] }> = {
  church: {
    title: "Mount Raymond Community", strapline: "Worship • Connect • Serve", accent: "#e4bc67",
    items: [
      { label: "Service Times", description: "Sunday worship and weekly gatherings", action: "View Schedule" },
      { label: "Prayer Requests", description: "Connect with the ministry care team", action: "Request Prayer" },
      { label: "Events", description: "Stay up to date with upcoming gatherings", action: "Explore Events" },
      { label: "Giving", description: "Support the mission through approved channels", action: "Give" }
    ]
  },
  business: {
    title: "Neighborhood Business", strapline: "Discover • Book • Connect", accent: "#83c7ec",
    items: [
      { label: "Services", description: "Browse available services and packages", action: "Explore Services" },
      { label: "Book an Appointment", description: "Request a time with our team", action: "Book Now" },
      { label: "Current Offers", description: "Find updates from the business", action: "View Offers" },
      { label: "Contact", description: "Connect through Telegram", action: "Message Us" }
    ]
  },
  nonprofit: {
    title: "Community Impact Center", strapline: "Programs • People • Possibility", accent: "#a5deb4",
    items: [
      { label: "Programs", description: "Explore community services and resources", action: "View Programs" },
      { label: "Volunteer", description: "Find an opportunity to serve", action: "Get Involved" },
      { label: "Events", description: "See upcoming community activities", action: "View Events" },
      { label: "Support", description: "Learn how to support our work", action: "Learn More" }
    ]
  }
};

export default function TelegramDemo() {
  const [vertical, setVertical] = useState<Vertical>("church");
  const [telegram, setTelegram] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    const webapp = (window as Window & { Telegram?: { WebApp?: { ready(): void; expand(): void } } }).Telegram?.WebApp;
    if (webapp) { webapp.ready(); webapp.expand(); setTelegram(true); }
  }, []);
  const selected = content[vertical];
  return <main className="min-h-screen bg-[#0c1420] text-white p-5">
    <div className="mx-auto max-w-lg">
      <div className="flex items-center justify-between gap-3 py-4">
        <span className="text-xs font-semibold tracking-[.2em] text-slate-400">GGI SOLUTIONS / MINI APPS</span>
        <span className="rounded-full border border-slate-600 px-3 py-1 text-xs text-slate-300">{telegram ? "Telegram Preview" : "Browser Preview"}</span>
      </div>
      <section className="rounded-3xl bg-[#182439] p-6 shadow-xl">
        <div className="mb-5 flex items-center gap-3"><div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-xl font-bold">G</div><div><p className="text-sm text-slate-400">Powered by GGI Solutions</p><h1 className="text-2xl font-bold">{selected.title}</h1></div></div>
        <p className="text-sm" style={{ color: selected.accent }}>{selected.strapline}</p>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">Your organization's information, services and community in one convenient Telegram Mini App.</p>
        <div className="mt-5 grid grid-cols-3 gap-2" aria-label="Choose organization template">
          {(["church","business","nonprofit"] as Vertical[]).map(v => <button key={v} type="button" onClick={()=>{setVertical(v);setMessage("");}} aria-pressed={vertical===v}
            className={`rounded-xl border px-2 py-3 text-sm capitalize ${vertical===v ? "border-white bg-white text-slate-950" : "border-slate-500 text-slate-200"}`}>{v}</button>)}
        </div>
      </section>
      <div className="mt-5 grid gap-3">
        {selected.items.map(item => <article key={item.label} className="rounded-2xl border border-slate-700 bg-[#152033] p-5">
          <h2 className="text-lg font-semibold">{item.label}</h2><p className="mt-1 text-sm text-slate-400">{item.description}</p>
          <button type="button" className="mt-4 rounded-xl px-4 py-2 text-sm font-semibold text-slate-950" style={{backgroundColor:selected.accent}}
            onClick={()=>setMessage(`${item.action}: this is a demonstration. Client integrations and live content are not yet connected.`)}>{item.action}</button>
        </article>)}
      </div>
      {message && <p role="status" className="mt-4 rounded-xl border border-amber-400/40 bg-amber-400/10 p-4 text-sm">{message}</p>}
      <footer className="py-6 text-center text-xs text-slate-500">Demo templates only — no customer data, payments or messages are processed.</footer>
    </div>
  </main>;
}
