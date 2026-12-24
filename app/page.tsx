"use client";
import { useEffect, useMemo, useState } from "react";
import { agents, listings as seed, states, totalPackage, naira, type Listing } from "@/lib/data";

const budgets = [600000, 800000, 1000000, 1500000, 2000000, 3000000, 5000000, 10000000];
const inputCls = "w-full rounded-xl border border-slateteal/20 bg-white px-3 py-2.5 text-sm";
const labelCls = "text-xs font-semibold uppercase tracking-wide text-slateteal";

export default function Home() {
  const [state, setState] = useState("All");
  const [city, setCity] = useState("All");
  const [area, setArea] = useState("All");
  const [beds, setBeds] = useState("Any");
  const [budget, setBudget] = useState(10000000);
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<"houses" | "agents" | "add" | "calculator">("houses");
  const [mine, setMine] = useState<Listing[]>([]);
  const [shortlist, setShortlist] = useState<string[]>([]);
  const [inspecting, setInspecting] = useState<Listing | null>(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    try {
      setMine(JSON.parse(localStorage.getItem("househunt-listings") || "[]"));
      setShortlist(JSON.parse(localStorage.getItem("househunt-shortlist") || "[]"));
    } catch {}
  }, []);

  const all = [...mine, ...seed];
  const areas = useMemo(() => ["All", ...Array.from(new Set(all.filter(l => city === "All" || l.city === city).map(l => l.area)))], [all, city]);
  const filtered = all.filter(l =>
    (state === "All" || l.state === state) &&
    (city === "All" || l.city === city) &&
    (area === "All" || l.area === area) &&
    (beds === "Any" || l.bedrooms === Number(beds)) &&
    totalPackage(l) <= budget &&
    (l.title + l.area + l.city).toLowerCase().includes(search.toLowerCase())
  );

  function toggleShortlist(id: string) {
    const next = shortlist.includes(id) ? shortlist.filter(x => x !== id) : [...shortlist, id];
    setShortlist(next); localStorage.setItem("househunt-shortlist", JSON.stringify(next));
  }
  function pickState(s: string) {
    setState(s); setArea("All");
    const match = states.find(x => x.state === s);
    setCity(match ? match.city : "All");
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <header className="rounded-3xl bg-slateteal p-6 text-white sm:p-10">
        <p className="text-sm uppercase tracking-widest text-white/70">HouseHunt · Nigeria</p>
        <h1 className="mt-2 text-3xl font-bold sm:text-5xl">House hunting, with every fee upfront.</h1>
        <p className="mt-3 max-w-2xl text-white/85">Pick your state and city — Abuja, Lagos, Kaduna or Port Harcourt — see the houses, the agents, the rent, the <b>total package</b> and the <b>inspection fee</b> before you call anyone. Total packages from ₦600k.</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {states.map(s => (
            <button key={s.state} onClick={() => { pickState(s.state); setTab("houses"); }} className="rounded-full bg-white/15 px-4 py-2 text-sm hover:bg-white/25">{s.city} · {s.state}</button>
          ))}
        </div>
      </header>

      <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
        ⚠️ Safety first: never pay an inspection fee before you have seen the agent and the property in person. Verify the agent, the house, and every fee first.
      </div>
      {notice && <div className="mt-4 rounded-2xl bg-slateteal-light p-4 text-sm text-slateteal-dark">{notice}</div>}

      <nav className="mt-6 flex flex-wrap gap-2">
        {([["houses", `Houses (${filtered.length})`], ["agents", "Agents"], ["add", "Add a house"], ["calculator", "Total-package calculator"]] as const).map(([k, label]) => (
          <button key={k} onClick={() => setTab(k)} className={`rounded-full px-4 py-2 text-sm font-medium ${tab === k ? "bg-slateteal text-white" : "bg-white text-slateteal-dark"}`}>{label}</button>
        ))}
        <span className="ml-auto rounded-full bg-white px-4 py-2 text-sm">♥ Shortlist ({shortlist.length})</span>
      </nav>

      {tab === "houses" && (
        <>
          <section className="mt-4 grid gap-3 rounded-3xl bg-white p-4 sm:grid-cols-3 lg:grid-cols-6">
            <label className="space-y-1"><span className={labelCls}>State</span>
              <select className={inputCls} value={state} onChange={e => pickState(e.target.value)}>
                <option>All</option>{states.map(s => <option key={s.state}>{s.state}</option>)}
              </select></label>
            <label className="space-y-1"><span className={labelCls}>City</span>
              <select className={inputCls} value={city} onChange={e => { setCity(e.target.value); setArea("All"); }}>
                <option>All</option>{states.map(s => <option key={s.city}>{s.city}</option>)}
              </select></label>
            <label className="space-y-1"><span className={labelCls}>Area</span>
              <select className={inputCls} value={area} onChange={e => setArea(e.target.value)}>{areas.map(a => <option key={a}>{a}</option>)}</select></label>
            <label className="space-y-1"><span className={labelCls}>Bedrooms</span>
              <select className={inputCls} value={beds} onChange={e => setBeds(e.target.value)}>
                <option>Any</option>{[1, 2, 3, 4].map(n => <option key={n}>{n}</option>)}
              </select></label>
            <label className="space-y-1"><span className={labelCls}>Max total package</span>
              <select className={inputCls} value={budget} onChange={e => setBudget(Number(e.target.value))}>
                {budgets.map(b => <option key={b} value={b}>Up to {naira(b)}</option>)}
              </select></label>
            <label className="space-y-1"><span className={labelCls}>Search</span>
              <input className={inputCls} placeholder="Area or house…" value={search} onChange={e => setSearch(e.target.value)} /></label>
          </section>

          <section className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map(l => {
              const agent = agents.find(a => a.id === l.agentId);
              return (
                <article key={l.id} className="overflow-hidden rounded-3xl bg-white shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={l.image} alt={l.title} className="h-44 w-full object-cover" />
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="font-semibold">{l.title}</h2>
                      <button aria-label="Shortlist" onClick={() => toggleShortlist(l.id)} className="text-lg">{shortlist.includes(l.id) ? "♥" : "♡"}</button>
                    </div>
                    <p className="text-sm text-slate-500">{l.area}, {l.city} · {l.state} · {l.bedrooms} bed · {l.bathrooms} bath</p>
                    <p className="mt-2 text-sm text-slate-600">{l.description}</p>
                    <dl className="mt-4 space-y-1 rounded-2xl bg-mist p-3 text-sm">
                      <div className="flex justify-between"><dt>Rent / year</dt><dd>{naira(l.rent)}</dd></div>
                      <div className="flex justify-between"><dt>Caution</dt><dd>{naira(l.caution)}</dd></div>
                      <div className="flex justify-between"><dt>Service charge</dt><dd>{naira(l.service)}</dd></div>
                      <div className="flex justify-between"><dt>Agency / legal</dt><dd>{naira(l.agencyLegal)}</dd></div>
                      <div className="flex justify-between border-t border-slateteal/15 pt-1 font-bold text-slateteal-dark"><dt>Total package</dt><dd>{naira(totalPackage(l))}</dd></div>
                      <div className="flex justify-between"><dt>Inspection fee</dt><dd className="font-semibold">{naira(l.inspectionFee)}</dd></div>
                    </dl>
                    <p className="mt-3 text-sm text-slate-500">Agent: {agent?.name || "HouseHunt agent"} · {agent?.agency || ""}</p>
                    <button onClick={() => setInspecting(l)} className="mt-3 w-full rounded-xl bg-slateteal py-2.5 text-sm font-medium text-white">Request inspection · {naira(l.inspectionFee)}</button>
                  </div>
                </article>
              );
            })}
          </section>
          {filtered.length === 0 && <p className="mt-10 text-center text-slate-500">No houses match yet — try a higher budget (packages start from ₦600k) or another area.</p>}
        </>
      )}

      {tab === "agents" && (
        <section className="mt-6 grid gap-5 sm:grid-cols-2">
          {agents.map(a => (
            <article key={a.id} className="rounded-3xl bg-white p-6">
              <h2 className="text-lg font-semibold">{a.name}</h2>
              <p className="text-sm text-slate-500">{a.agency} · {a.city} · ★ {a.rating} · {a.listings} listings</p>
              <p className="mt-2 text-sm">Areas: {a.areas.join(", ")}</p>
              <p className="mt-1 text-sm text-slate-500">{a.contactNote}. Real agent phone/WhatsApp details are added when agents register — no invented numbers here.</p>
              <button onClick={() => { setCity(a.city); setTab("houses"); }} className="mt-4 rounded-xl bg-slateteal px-4 py-2 text-sm text-white">See houses in {a.city}</button>
            </article>
          ))}
        </section>
      )}

      {tab === "add" && <AddHouse onAdd={(l) => { const next = [l, ...mine]; setMine(next); localStorage.setItem("househunt-listings", JSON.stringify(next)); setTab("houses"); setNotice("Your house was added on this device. Connect a database/backend to publish it for everyone."); }} />}
      {tab === "calculator" && <Calculator />}

      {inspecting && (
        <div className="fixed inset-0 z-10 flex items-end bg-black/40 p-4 sm:items-center sm:justify-center" onClick={() => setInspecting(null)}>
          <form className="w-full max-w-md rounded-3xl bg-white p-6" onClick={e => e.stopPropagation()}
            onSubmit={e => { e.preventDefault(); const reqs = JSON.parse(localStorage.getItem("househunt-inspections") || "[]"); reqs.push({ listingId: inspecting.id, at: new Date().toISOString() }); localStorage.setItem("househunt-inspections", JSON.stringify(reqs)); setInspecting(null); setNotice(`Inspection request saved for “${inspecting.title}”. Inspection fee: ${naira(inspecting.inspectionFee)} — pay only after seeing the agent and property.`); }}>
            <h2 className="text-lg font-semibold">Request inspection</h2>
            <p className="mt-1 text-sm text-slate-500">{inspecting.title} · {inspecting.area}, {inspecting.city}</p>
            <p className="mt-2 text-sm">Inspection fee: <b>{naira(inspecting.inspectionFee)}</b> · Total package: <b>{naira(totalPackage(inspecting))}</b></p>
            <div className="mt-4 space-y-3">
              <input required className={inputCls} placeholder="Your name" />
              <input required className={inputCls} placeholder="Phone / WhatsApp" />
              <input required type="date" className={inputCls} />
            </div>
            <button className="mt-4 w-full rounded-xl bg-slateteal py-2.5 text-white">Save inspection request</button>
            <button type="button" onClick={() => setInspecting(null)} className="mt-2 w-full py-2 text-sm text-slate-500">Cancel</button>
          </form>
        </div>
      )}

      <footer className="mt-12 pb-6 text-center text-sm text-slate-500">
        HouseHunt · Abuja · Lagos · Kaduna · Port Harcourt · Sample seed listings — replace with verified agent listings before launch.
      </footer>
    </main>
  );
}

function AddHouse({ onAdd }: { onAdd: (l: Listing) => void }) {
  const [form, setForm] = useState({ title: "", state: "FCT", city: "Abuja", area: "", bedrooms: 2, rent: 600000, caution: 60000, service: 48000, agencyLegal: 60000, inspectionFee: 10000, description: "" });
  const [photo, setPhoto] = useState("/images/house-1.svg");
  const set = (k: string, v: string | number) => setForm(f => ({ ...f, [k]: v }));
  const total = form.rent + form.caution + form.service + form.agencyLegal;
  return (
    <form className="mt-6 grid gap-3 rounded-3xl bg-white p-6 sm:grid-cols-2" onSubmit={e => { e.preventDefault(); onAdd({ id: "mine-" + Date.now(), ...form, bathrooms: Math.max(1, form.bedrooms - 1), type: `${form.bedrooms} bedroom`, image: photo, agentId: "a1" }); }}>
      <h2 className="text-lg font-semibold sm:col-span-2">Add a house (agents & landlords)</h2>
      <input required className={inputCls} placeholder="Title e.g. 2 bedroom flat in Gwarinpa" value={form.title} onChange={e => set("title", e.target.value)} />
      <input required className={inputCls} placeholder="Area" value={form.area} onChange={e => set("area", e.target.value)} />
      <select className={inputCls} value={form.state} onChange={e => { const s = states.find(x => x.state === e.target.value); setForm(f => ({ ...f, state: e.target.value, city: s?.city || f.city })); }}>
        {states.map(s => <option key={s.state}>{s.state}</option>)}
      </select>
      <select className={inputCls} value={form.city} onChange={e => set("city", e.target.value)}>{states.map(s => <option key={s.city}>{s.city}</option>)}</select>
      {([["bedrooms", "Bedrooms"], ["rent", "Rent / year (₦)"], ["caution", "Caution (₦)"], ["service", "Service charge (₦)"], ["agencyLegal", "Agency / legal (₦)"], ["inspectionFee", "Inspection fee (₦)"]] as const).map(([k, label]) => (
        <label key={k} className="space-y-1"><span className={labelCls}>{label}</span>
          <input type="number" min={0} className={inputCls} value={form[k]} onChange={e => set(k, Number(e.target.value))} /></label>
      ))}
      <label className="space-y-1 sm:col-span-2"><span className={labelCls}>House photo</span>
        <input type="file" accept="image/*" className={inputCls} onChange={e => { const f = e.target.files?.[0]; if (f) { const r = new FileReader(); r.onload = () => setPhoto(String(r.result)); r.readAsDataURL(f); } }} /></label>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={photo} alt="House preview" className="h-40 w-full rounded-2xl object-cover sm:col-span-2" />
      <textarea className={inputCls + " sm:col-span-2"} placeholder="Description" value={form.description} onChange={e => set("description", e.target.value)} />
      <p className="rounded-2xl bg-mist p-3 text-sm sm:col-span-2">Total package (auto-calculated): <b>{naira(total)}</b> · Inspection fee: <b>{naira(form.inspectionFee)}</b></p>
      <button className="rounded-xl bg-slateteal py-3 font-medium text-white sm:col-span-2">Publish house on this device</button>
    </form>
  );
}

function Calculator() {
  const [rent, setRent] = useState(600000);
  const caution = Math.round(rent * 0.1), service = Math.round(rent * 0.08), agency = Math.round(rent * 0.1);
  return (
    <section className="mt-6 rounded-3xl bg-white p-6">
      <h2 className="text-lg font-semibold">Total-package calculator</h2>
      <p className="text-sm text-slate-500">Estimate the full first payment from rent alone. Budgets on HouseHunt start from ₦600k total package.</p>
      <label className="mt-4 block space-y-1"><span className={labelCls}>Rent / year (₦)</span>
        <input type="number" min={0} step={50000} className={inputCls} value={rent} onChange={e => setRent(Number(e.target.value))} /></label>
      <dl className="mt-4 space-y-1 rounded-2xl bg-mist p-4 text-sm">
        <div className="flex justify-between"><dt>Rent</dt><dd>{naira(rent)}</dd></div>
        <div className="flex justify-between"><dt>Caution (est. 10%)</dt><dd>{naira(caution)}</dd></div>
        <div className="flex justify-between"><dt>Service (est. 8%)</dt><dd>{naira(service)}</dd></div>
        <div className="flex justify-between"><dt>Agency / legal (est. 10%)</dt><dd>{naira(agency)}</dd></div>
        <div className="flex justify-between border-t border-slateteal/15 pt-1 font-bold"><dt>Estimated total package</dt><dd>{naira(rent + caution + service + agency)}</dd></div>
      </dl>
    </section>
  );
}
