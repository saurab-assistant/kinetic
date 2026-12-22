import Image from "next/image";
import Link from "next/link";
import type { Store } from "../lib/types";
import { money } from "../lib/format";
import { Newsletter } from "./forms";
import { FilmInit } from "./film";

/* KINETIC — subtraction first, energy second. Poster type over
   full-bleed product imagery, one CTA per scene, specs as substance. */

const words = (text: string) =>
  text.split(" ").map((w, i) => (
    <span key={i} className="k-word">{w} </span>
  ));

export function StoreHome({ store }: { store: Store }) {
  const b = `/${store.slug}`;
  const picks = ["velocity-pro", "tempo-flux", "daily-mile", "baseline-low"];
  const notes: Record<string, string> = {
    "velocity-pro": "Carbon plate · 38mm stack · 8mm drop · 218g",
    "tempo-flux": "Nylon plate · 36mm stack · 8mm drop · 252g",
    "daily-mile": "No plate, no gimmicks · 500-mile rating · 278g",
    "baseline-low": "Low 24mm stack · lateral outrigger · court feel",
  };
  const best = picks.map(slug => store.products.find(p => p.slug === slug)!).filter(Boolean);
  const from = (col: string) => Math.min(...store.products.filter(p => p.collection === col).map(p => p.price));
  return (
    <div className="k-film">
      <FilmInit />

      {/* SCENE 1 — hero */}
      <section className="k-hero">
        <div className="k-hero-media">
          <Image className="k-hero-img" src="/img/hero.webp" alt="Volt KINETIC Velocity Pro racer mid-air against a dark studio" fill priority sizes="100vw" />
          <div className="k-hero-scrim" aria-hidden="true" />
        </div>
        <div className="k-hero-copy">
          <p className="k-eyebrow k-hero-fade">Velocity Series — Spring Drop</p>
          <h1 className="k-h1">
            <span className="k-line"><span>Move like</span></span>
            <span className="k-line"><span>you <em>mean it.</em></span></span>
          </h1>
          <p className="k-hero-sub k-hero-fade">Carbon plate. Nitrogen foam. 218 grams.<br />Wear-tested 300 miles by runners like you.</p>
          <p className="k-hero-cta k-hero-fade">
            <Link href={`${b}/products/velocity-pro`}>Velocity Pro — {money(240)}</Link>
          </p>
        </div>
        <div className="k-scrollcue k-hero-fade" aria-hidden="true"><span>Scroll</span><i /></div>
      </section>

      {/* SCENE 2 — manifesto + numbers */}
      <section className="k-manifesto">
        <p className="k-manifesto-text">
          {words("Race shoes were built for elites and priced for elites. We put the expensive materials where your feet actually load them — and skip the decorative plastic.")}
        </p>
        <div className="k-numbers" data-k-reveal>
          <div><strong>86%</strong><span>Energy return from nitrogen FluxFoam</span></div>
          <div><strong>218g</strong><span>Velocity Pro, US 10 — plate included</span></div>
          <div><strong>300mi</strong><span>Wear-testing before any model launches</span></div>
          <div><strong>45 days</strong><span>Run in them. Return them worn if wrong</span></div>
        </div>
      </section>

      {/* SCENE 3 — collection chapters */}
      <section aria-label="Collections">
        <Link className="k-chapter" href={`${b}/collections/runners`}>
          <span className="k-chapter-media">
            <Image className="k-chapter-img" src="/img/runners.webp" alt="Ember KINETIC tempo shoe leaving a wet track at night" fill sizes="100vw" />
          </span>
          <span className="k-chapter-copy">
            <span className="k-chapter-kicker">Collection</span>
            <span className="k-chapter-title">Runners</span>
            <span className="k-chapter-note">Daily trainers to carbon racers · from {money(from("runners"))}</span>
            <span className="k-chapter-go">Shop runners →</span>
          </span>
        </Link>
        <Link className="k-chapter right" href={`${b}/collections/court`}>
          <span className="k-chapter-media">
            <Image className="k-chapter-img" src="/img/court.webp" alt="Black and volt KINETIC court shoe in a hard lateral stop" fill sizes="100vw" />
          </span>
          <span className="k-chapter-copy right">
            <span className="k-chapter-kicker">Collection</span>
            <span className="k-chapter-title">Court</span>
            <span className="k-chapter-note">Grip for violent changes of direction · from {money(from("court"))}</span>
            <span className="k-chapter-go">Shop court →</span>
          </span>
        </Link>
        <Link className="k-chapter" href={`${b}/collections/trail`}>
          <span className="k-chapter-media">
            <Image className="k-chapter-img" src="/img/trail.webp" alt="KINETIC trail shoe gripping wet granite above a misty forest" fill sizes="100vw" />
          </span>
          <span className="k-chapter-copy">
            <span className="k-chapter-kicker">Collection</span>
            <span className="k-chapter-title">Trail</span>
            <span className="k-chapter-note">5mm lugs, sticky wet-rock rubber · from {money(from("trail"))}</span>
            <span className="k-chapter-go">Shop trail →</span>
          </span>
        </Link>
        <nav className="k-index" aria-label="All collections" data-k-reveal>
          {store.collections.map((c) => (
            <Link key={c.slug} href={`${b}/collections/${c.slug}`}>{c.name}</Link>
          ))}
          <Link href={`${b}/shop`}>Everything</Link>
        </nav>
      </section>

      {/* SCENE 4 — pieces */}
      <section className="k-pieces">
        <div data-k-reveal>
          <p className="k-eyebrow volt">Most loved</p>
          <h2 className="k-h2">Fast is<br />a spec sheet.</h2>
        </div>
        <div className="k-pieces-grid">
          {best.map((p, i) => (
            <Link key={p.slug} className={`k-piece ${i % 2 ? "offset" : ""}`} href={`${b}/products/${p.slug}`} data-k-reveal>
              <span className="k-piece-media">
                <Image className="k-piece-img" src={p.images[0]} alt={p.name} fill sizes="(max-width:720px) 88vw, 42vw" />
              </span>
              <span className="k-piece-meta"><span>{p.name}</span><span>{money(p.price)}</span></span>
              <span className="k-piece-note">{notes[p.slug]}</span>
            </Link>
          ))}
        </div>
        <p className="k-pieces-more" data-k-reveal>
          <Link href={`${b}/shop`}>Shop everything</Link>
        </p>
      </section>

      {/* SCENE 5 — tech + fit */}
      <section className="k-tech">
        <p className="k-eyebrow volt" data-k-reveal>Inside the shoe</p>
        <h2 className="k-h2" data-k-reveal>Foam first.<br /><em>Plate second.</em></h2>
        <div className="k-tech-grid">
          <div data-k-reveal><h3>Nitrogen FluxFoam</h3><p>Gas-infused midsole foam returning 86% of every footstrike — and still lively past 300 miles, when ordinary EVA has gone flat and harsh.</p></div>
          <div data-k-reveal><h3>Carbon, where it counts</h3><p>A full-length plate stiffens the foam, rocks you forward at toe-off and spares calves late in the race. Racers get carbon; daily trainers deliberately don&apos;t.</p></div>
          <div data-k-reveal><h3>Honest geometry</h3><p>Stack, drop and weight printed on every product page — 38mm, 8mm, 218g on the Velocity Pro. No mystery numbers, no cost-per-mile games.</p></div>
        </div>
        <div className="k-fit" data-k-reveal>
          <div>
            <h3>Fit, without the guesswork</h3>
            <p>Runners fit true to size with a thumb of toe room for long-run swell. Court shoes run snug for lockdown — between sizes, go half up. Free size exchanges ship within 48 hours, and the 45-day trial covers the rest.</p>
          </div>
          <blockquote className="k-quote">
            <p>“Took four minutes off my marathon PB in the Velocity Pro, and my calves still spoke to me the next morning. That has never happened.”</p>
            <footer>Priya Nair · Marathoner, 3:11 PB</footer>
          </blockquote>
        </div>
      </section>

      {/* SCENE 6 — the lab */}
      <section className="k-chapter k-lab">
        <span className="k-chapter-media">
          <Image className="k-chapter-img" src="/img/lab.webp" alt="Engineer flex-testing a volt KINETIC shoe in a dark lab" fill sizes="100vw" />
        </span>
        <span className="k-chapter-copy">
          <span className="k-chapter-kicker">The lab</span>
          <span className="k-chapter-title small">Cut open.<br />Timed. Rebuilt.</span>
          <Link className="k-lab-link" href={`${b}/about`}>Our story</Link>
        </span>
      </section>

      {/* SCENE 7 — process */}
      <section className="k-process">
        <p className="k-eyebrow volt" data-k-reveal>The process</p>
        <h2 className="k-h2" data-k-reveal>Tested by<br />mortals.</h2>
        <ol className="k-steps">
          <li data-k-reveal><span>01</span><div><h3>Cut open</h3><p>We started by slicing worn-out racers in a garage to find where foam actually dies first. That map still decides where materials go.</p></div></li>
          <li data-k-reveal><span>02</span><div><h3>300 miles</h3><p>Every model is wear-tested by 2,000+ club runners, pickup players and trail crews — feet that work like yours, not like a podium.</p></div></li>
          <li data-k-reveal><span>03</span><div><h3>Flex &amp; fail</h3><p>Plates, shanks and outsoles are cycled to failure in the lab, then reinforced at the zones that broke — not decorated where they didn&apos;t.</p></div></li>
          <li data-k-reveal><span>04</span><div><h3>Your trial</h3><p>45 days, worn, full refund if they&apos;re wrong. Returned pairs are cleaned and donated to community sports programmes.</p></div></li>
        </ol>
        <div className="k-care" data-k-reveal>
          <div><h3>How long should they last?</h3><p>Daily trainers rated to 500 miles, racers 200–250 at peak. We publish the rating per model — cost-per-mile is the only price that matters.</p><Link href={`${b}/journal/how-long-should-shoes-last`}>Read the guide →</Link></div>
          <div><h3>From the journal</h3><p>Carbon plates explained without the hype — what they do, who they help, and why your daily trainer probably shouldn&apos;t have one.</p><Link href={`${b}/journal/carbon-plates-explained`}>Carbon, explained →</Link></div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="k-closing">
        <h2 className="k-closing-h">
          <span className="k-closing-line"><span>Your</span></span>
          <span className="k-closing-line"><span><em>move.</em></span></span>
        </h2>
        <p className="k-closing-cta" data-k-reveal>
          <Link href={`${b}/shop`}>Shop the collection</Link>
        </p>
        <div className="k-newsletter" data-k-reveal>
          <Newsletter store={store} />
        </div>
      </section>
    </div>
  );
}
