"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import type { Product, Store } from "../lib/types";
import { useCart } from "../lib/cart";
import { money } from "../lib/format";
import { Newsletter } from "./forms";

/* KINETIC — THE START LIST. The gate sells the shoe, the drop board IS the store. */

export const SIZES = ["US 7", "US 8", "US 9", "US 10", "US 11", "US 12", "US 13"];

type Drop = { code: string; state: "live" | "upcoming" | "restock"; offsetH: number; ride: string; spec: string; miles: number };
export const DROPS: Record<string, Drop> = {
  "velocity-pro":   { code: "KN-2041-OR", state: "live",     offsetH: 0.24,  ride: "Race day · carbon plate",       spec: "218g · 38mm stack · 8mm drop", miles: 250 },
  "tempo-flux":     { code: "KN-1187-BK", state: "live",     offsetH: 0.47,  ride: "Tempo · nylon plate",           spec: "252g · 36mm stack · 8mm drop", miles: 400 },
  "court-dominion": { code: "KN-0932-BK", state: "live",     offsetH: 0.83, ride: "Court · herringbone grip",      spec: "Carbon shank · mid-cut collar", miles: 350 },
  "summit-grip":    { code: "KN-4220-OR", state: "live",     offsetH: 1.63, ride: "Trail · wet-rock grip",         spec: "298g · 5mm lugs · rock plate", miles: 400 },
  "marathon-arc":   { code: "KN-3105-NV", state: "upcoming", offsetH: 52,   ride: "Marathon · guided stability",   spec: "285g · 40mm stack · 10mm drop", miles: 450 },
  "pivot-x":        { code: "KN-2084-VT", state: "upcoming", offsetH: 79,   ride: "Indoor · rotational traction",  spec: "265g · gum rubber · pivot zones", miles: 300 },
  "ridge-runner":   { code: "KN-3150-GY", state: "upcoming", offsetH: 121,  ride: "Trail race · dry singletrack",  spec: "248g · 3.5mm lugs · drainage", miles: 350 },
  "daily-mile":     { code: "KN-1010-WH", state: "restock",  offsetH: 0,    ride: "Daily · no plate, no gimmicks", spec: "278g · 32mm stack · 10mm drop", miles: 500 },
  "baseline-low":   { code: "KN-0775-BL", state: "restock",  offsetH: 0,    ride: "Court · low & lateral",         spec: "24mm stack · drag guard", miles: 350 },
  "canyon-trek":    { code: "KN-4090-ST", state: "restock",  offsetH: 0,    ride: "Trail · waterproof membrane",   spec: "325g · 36mm stack · 8mm drop", miles: 450 },
};

export function sizeStock(slug: string, size: string): number {
  let h = 0; const s = slug + size;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 997;
  return h % 9;
}
export const sizesLeft = (slug: string) => SIZES.filter(z => sizeStock(slug, z) > 0).length;

export function useYourSize() {
  const [size, setSize] = useState("US 9");
  useEffect(() => { try { const v = localStorage.getItem("kinetic-size"); if (v && SIZES.includes(v)) setSize(v); } catch {} }, []);
  const pick = (z: string) => { setSize(z); try { localStorage.setItem("kinetic-size", z); } catch {} };
  return { size, pick };
}

function useNow() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  return now;
}
const pad = (n: number) => String(n).padStart(2, "0");
function countdown(offsetH: number, now: number) {
  const cycle = offsetH * 3600000;
  let ms = cycle - (now % cycle);
  const s = Math.floor(ms / 1000);
  const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
  return d > 0 ? `${pad(d)}D : ${pad(h)}H : ${pad(m)}M` : `${pad(h)}:${pad(m)}:${pad(sec)}`;
}

export function SizeBar({ size, pick, compact = false }: { size: string; pick: (z: string) => void; compact?: boolean }) {
  return (
    <div className={`sl-sizebar ${compact ? "compact" : ""}`} role="group" aria-label="Your size — filters every release">
      <span className="sl-sizebar-label">YOUR SIZE<em>US MEN'S</em></span>
      <strong className="sl-sizebar-current" aria-live="polite"><span key={size} className="sl-restate">{size}</span></strong>
      <div className="sl-sizebar-opts">
        {SIZES.map(z => (
          <button key={z} className={z === size ? "on" : ""} aria-pressed={z === size} onClick={() => pick(z)}>{z.replace("US ", "")}</button>
        ))}
      </div>
      {!compact && <span className="sl-sizebar-note">SIZE GUIDE: TRUE TO SIZE, THUMB OF TOE ROOM</span>}
    </div>
  );
}

function Row({ store, p, i, size, now }: { store: Store; p: Product; i: number; size: string; now: number }) {
  const { add, toggleWish, isWished, showToast } = useCart();
  const [added, setAdded] = useState(false);
  const [notified, setNotified] = useState(false);
  const [watching, setWatching] = useState(false);
  const d = DROPS[p.slug];
  const stock = sizeStock(p.slug, size);
  const left = sizesLeft(p.slug);
  const colour = p.variants[1]?.options[0] || "";
  const doAdd = () => {
    add({ slug: p.slug, name: p.name, price: p.price, image: p.images[0], variant: `Size: ${size} · Colourway: ${colour}` });
    setAdded(true); setTimeout(() => setAdded(false), 1600);
  };
  return (
    <article className={`sl-row ${stock === 0 && d.state !== "upcoming" ? "gone" : ""}`} style={{ "--i": i } as CSSProperties}>
      <span className="sl-num">{pad(i + 1)}</span>
      <Link className="sl-thumb" href={`/${store.slug}/products/${p.slug}`} aria-label={p.name}>
        <Image src={p.images[0]} alt={p.name} fill sizes="180px" />
      </Link>
      <div className="sl-name">
        <h3><Link href={`/${store.slug}/products/${p.slug}`}>{p.name}</Link></h3>
        <p>{d.ride}</p>
        <p className="sl-spec">{d.spec}</p>
        <p className="sl-spec sl-spec-mile">${(p.price / d.miles).toFixed(2)}/mile · rated {d.miles} mi</p>
      </div>
      <span className="sl-code">{d.code}</span>
      <div className="sl-clock">
        {d.state === "restock" ? <><strong>RESTOCKED</strong><em>BACK ON THE LIST</em></>
          : <><strong suppressHydrationWarning>{countdown(d.offsetH, now)}</strong><em>{d.state === "live" ? "● ENDS IN" : "STARTS IN"}</em></>}
      </div>
      <div className="sl-stock">
        <span className="sl-stock-top">{d.state === "upcoming" ? "FULL RANGE ON DROP" : `${left} / ${SIZES.length} SIZES LEFT`}</span>
        <span className="sl-bar" aria-hidden="true"><i key={size} style={{ width: `${d.state === "upcoming" ? 0 : left / SIZES.length * 100}%` }} /></span>
        <span key={size} className={`sl-stock-you sl-restate ${stock === 0 ? "out" : stock <= 2 ? "low" : ""}`}>
          {d.state === "upcoming" ? `${size} HELD FOR DROP` : stock === 0 ? `${size} SOLD OUT` : stock <= 2 ? `${size} — ONLY ${stock} LEFT` : `${size} AVAILABLE ✓`}
        </span>
      </div>
      <span className="sl-price">{p.compareAt && <s>{money(p.compareAt)}</s>}{money(p.price)}</span>
      <div className="sl-action">
        {d.state === "upcoming" ? (
          <button className="sl-btn ghost" aria-pressed={notified} onClick={() => { const next = !notified; setNotified(next); if (next !== isWished(p.slug)) toggleWish(p.slug); showToast(next ? `We'll flag ${p.name} at drop` : "Reminder off"); }}>
            <span key={size} className="sl-restate">{notified ? "ON THE LIST ✓" : "NOTIFY ME"}</span>
          </button>
        ) : stock === 0 ? (
          <button className="sl-btn ghost" aria-pressed={watching} onClick={() => { const next = !watching; setWatching(next); if (next !== isWished(p.slug)) toggleWish(p.slug); showToast(next ? `${p.name} saved — restock watch on` : "Restock watch off"); }}><span key={size} className="sl-restate">{watching ? "WATCHING ✓" : "RESTOCK WATCH"}</span></button>
        ) : (
          <button className={`sl-btn ${added ? "added" : ""}`} aria-live="polite" onClick={doAdd}><span key={size} className="sl-restate">{added ? "IN CART ✓" : `ADD ${size} →`}</span></button>
        )}
      </div>
    </article>
  );
}

export function StoreHome({ store }: { store: Store }) {
  const { size, pick } = useYourSize();
  const now = useNow();
  const [terrain, setTerrain] = useState("All");
  const by = (state: Drop["state"]) => store.products.filter(p => DROPS[p.slug]?.state === state);
  const live = by("live"), upcoming = by("upcoming"), restock = by("restock");
  const terrainPicks = useMemo(() => terrain === "All" ? store.products.slice(0, 4)
    : store.products.filter(p => p.collection === terrain.toLowerCase()).slice(0, 4), [terrain, store.products]);
  const first = live[0];
  const liveInSize = live.filter(p => sizeStock(p.slug, size) > 0).length;
  const dateStr = new Date(now).toLocaleDateString("en-GB", { weekday: "short", day: "2-digit", month: "short" }).toUpperCase();
  return (
    <div className="sl">
      <section className="sl-gate">
        <div className="sl-gate-media" aria-hidden="true">
          <div className="sl-gate-shoe">
            <Image src="/img/hero.webp" alt="" fill priority sizes="(max-width:1120px) and (orientation:portrait) 190vw, 120vw" />
          </div>
        </div>
        <div className="wrap-wide sl-gate-in">
          <p className="sl-gate-meta">
            <span suppressHydrationWarning>{dateStr}</span>
            <span><i className="sl-dot" /> {live.length} LIVE</span>
            <span>{upcoming.length} UPCOMING</span>
            <span>{restock.length} RESTOCKED</span>
          </p>
          <h1 className="sl-gate-title"><span className="sl-gate-line">THE START</span>{" "}<span className="sl-gate-line volt">LIST</span></h1>
          <div className="sl-gate-act">
            {first && (
              <Link className="sl-gate-chip" href={`/${store.slug}/products/${first.slug}`}>
                <b>{first.name} · SIGNAL LIME</b><span>ENDS IN</span><strong suppressHydrationWarning>{countdown(DROPS[first.slug].offsetH, now)}</strong>
              </Link>
            )}
            <div className="sl-gate-ctas">
              <a className="sl-gate-cta" href="#board">SEE THE BOARD ↓</a>
              <Link className="sl-gate-cta ghost" href={`/${store.slug}/shop`}>SHOP ALL SHOES</Link>
            </div>
            <p className="sl-gate-fit"><span key={size} className="sl-restate">{size}: IN STOCK ON {liveInSize} OF {live.length} LIVE DROPS</span></p>
          </div>
          <SizeBar size={size} pick={pick} />
        </div>
      </section>

      <section className="sl-board wrap-wide" id="board" aria-label="Drop board">
        <div className="sl-meta">
          <span>SNEAKER DROPS — TIMED RELEASES / RESTOCKS</span>
          <span suppressHydrationWarning>{dateStr} · ALL TIMES LOCAL</span>
          <span><i className="sl-dot" /> {live.length} LIVE · {upcoming.length} UPCOMING · {restock.length} RESTOCKED</span>
          <span className="sl-meta-end">NO QUEUE JUMPING. FIRST COME, FIRST SERVED.</span>
        </div>
        <div className="sl-cols" aria-hidden="true"><span>#</span><span /><span>SNEAKER</span><span>STYLE CODE</span><span>COUNTDOWN / STATUS</span><span>SIZES REMAINING</span><span>PRICE</span><span>ACTION</span></div>
        <h2 className="sl-group live"><span>● LIVE NOW</span><em>GATES OPEN — ENDS SOON</em><b>{pad(live.length)} LIVE</b></h2>
        {live.map((p, i) => <Row key={p.slug} store={store} p={p} i={i} size={size} now={now} />)}
        <h2 className="sl-group"><span>UPCOMING</span><em>ON THE START LINE</em><b>{pad(upcoming.length)} SCHEDULED</b></h2>
        {upcoming.map((p, i) => <Row key={p.slug} store={store} p={p} i={live.length + i} size={size} now={now} />)}
        <h2 className="sl-group"><span>RESTOCK</span><em>BACK ON THE LIST</em><b>{pad(restock.length)} RETURNING</b></h2>
        {restock.map((p, i) => <Row key={p.slug} store={store} p={p} i={live.length + upcoming.length + i} size={size} now={now} />)}
      </section>

      <section className="sl-ride wrap-wide">
        <div className="sl-ride-head">
          <h2>WHAT'S THE RIDE?</h2>
          <div className="sl-terrain" role="group" aria-label="Filter by terrain">
            {["All", "Runners", "Court", "Trail"].map(t => (
              <button key={t} className={terrain === t ? "on" : ""} aria-pressed={terrain === t} onClick={() => setTerrain(t)}>{t}</button>
            ))}
          </div>
        </div>
        <div className="sl-slips">
          {terrainPicks.map(p => { const d = DROPS[p.slug]; return (
            <article className="sl-slip" key={p.slug}>
              <Link className="sl-slip-img" href={`/${store.slug}/products/${p.slug}`} aria-label={p.name}>
                <Image src={p.images[0]} alt={p.name} fill sizes="(max-width:720px) 50vw, 25vw" />
              </Link>
              <div className="sl-slip-body">
                <p className="sl-slip-code">{d.code} · {p.collection.toUpperCase()}</p>
                <h3><Link href={`/${store.slug}/products/${p.slug}`}>{p.name}</Link></h3>
                <p>{d.spec}</p>
                <p className="sl-slip-miles">RATED {d.miles} MILES · ${(p.price / d.miles).toFixed(2)}/MILE · ★ {p.rating} ({p.reviews})</p>
                <p className="sl-slip-foot"><strong>{money(p.price)}</strong><span className={sizeStock(p.slug, size) === 0 ? "out" : ""}>{sizeStock(p.slug, size) === 0 ? `${size} GONE` : `${size} IN STOCK`}</span></p>
              </div>
            </article>); })}
        </div>
      </section>

      <section className="sl-lab">
        <div className="sl-lab-stage">
          <div className="sl-lab-media" aria-hidden="true"><Image src="/img/lab.webp" alt="" fill sizes="(max-width:900px) 180vw, 100vw" /></div>
          <div className="wrap-wide sl-lab-grid">
            <div><strong>86%</strong><span>ENERGY RETURN — NITROGEN FLUXFOAM</span></div>
            <div><strong>300 MI</strong><span>WEAR-TESTED BEFORE ANY MODEL LAUNCHES</span></div>
            <div><strong>45 DAYS</strong><span>RUN IN THEM. RETURN THEM WORN IF WRONG</span></div>
            <div><strong>$0.24</strong><span>DAILY MILE COST-PER-MILE, PUBLISHED</span></div>
          </div>
        </div>
        <div className="wrap-wide sl-quotes">
          {store.testimonials.map(t => (
            <figure key={t.name}><blockquote>“{t.quote}”</blockquote><figcaption>{t.name.toUpperCase()} — {t.role.toUpperCase()}</figcaption></figure>
          ))}
        </div>
      </section>

      <section className="wrap-wide sl-news">
        <h2>GET THE DROP SHEET.</h2>
        <p>Friday 09:00. Your size, your terrain, nothing else. 15% off first pair with MOVE15.</p>
        <Newsletter store={store} />
      </section>
    </div>
  );
}
