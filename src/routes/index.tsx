import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Check, Phone, Mail, MapPin } from "lucide-react";
import hero from "@/assets/hero.jpg.asset.json";
import byt from "@/assets/byt.jpg.asset.json";
import { PRACE, STANDARD, spocitej, type Standard, type TypPrace } from "@/lib/kalkulace";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "STAVO GROUP – Jeden tým. Všechna řemesla." },
      { name: "description", content: "Kompletní stavební služby pod jednou značkou. Rekonstrukce, řemesla a orientační kalkulace ceny online." },
      { property: "og:title", content: "STAVO GROUP – Jeden tým. Všechna řemesla." },
      { property: "og:description", content: "Kompletní stavební služby pod jednou značkou." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SLUZBY = [
  "Zednické práce",
  "Elektroinstalace",
  "Voda, topení a odpady",
  "Obklady a dlažby",
  "Malířské a dokončovací práce",
  "Rekonstrukce bytů a domů",
  "Kompletní stavební realizace",
];

const TELEFON = "+420 777 833 066";
const ICO = "23580747";
const EMAIL = "info@stavogroup.cz";

function Logo() {
  return (
    <a href="#" className="text-xl font-extrabold tracking-tight">
      STAVO <span className="rounded-sm bg-primary px-1.5 text-primary-foreground">GROUP</span>
    </a>
  );
}

const btn = "inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-bold text-primary-foreground transition hover:brightness-95";

function Index() {
  return (
    <div className="font-sans text-foreground">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Logo />
          <nav className="hidden gap-8 text-sm md:flex">
            <a href="#sluzby">Služby</a>
            <a href="#o-nas">O nás</a>
            <a href="#kalkulacka">Kalkulačka ceny</a>
            <a href="#kontakt">Kontakt</a>
          </nav>
          <a href="#kontakt" className="rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground">Nezávazná poptávka</a>
        </div>
      </header>

      <section className="relative flex min-h-[640px] items-center overflow-hidden">
       <img src="/images/hero.jpg" alt="Moderní rodinný dům" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-r from-black/75 via-black/45 to-transparent" />
        <div className="relative mx-auto w-full max-w-6xl px-6 py-24 text-white">
          <span className="inline-block rounded-md bg-primary px-3 py-1 text-sm font-semibold text-primary-foreground">Stavby • Rekonstrukce • Řemesla</span>
          <h1 className="mt-6 max-w-3xl text-5xl font-extrabold uppercase leading-[1.05] md:text-7xl">Jeden tým. Všechna řemesla.</h1>
          <p className="mt-6 text-xl">Kompletní stavební služby pod jednou značkou.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#kalkulacka" className={btn}>Získat nabídku zdarma <ArrowRight className="size-5" /></a>
            <a href={`tel:${TELEFON.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 rounded-xl border-2 border-white px-6 py-3.5 font-bold"><Phone className="size-5" /> Zavolejte nám</a>
          </div>
          <p className="mt-5 text-sm text-white/80">bez závazků · rychlá odpověď · nabídka zdarma</p>
        </div>
      </section>

      <section id="sluzby" className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2">
        <img src="/images/byt.jpg" alt="Zrekonstruovaný byt" loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover" />
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-muted-foreground">Pod značkou STAVO GROUP</p>
          <h2 className="mt-3 text-4xl font-extrabold">Vše pro vaši stavbu na jednom místě</h2>
          <ul className="mt-8 space-y-4">
            {SLUZBY.map((s) => (
              <li key={s} className="flex items-center gap-4 text-lg">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"><Check className="size-4" /></span>{s}
              </li>
            ))}
          </ul>
          <a href="#kontakt" className={`${btn} mt-8`}>Chci poptávku <ArrowRight className="size-5" /></a>
        </div>
      </section>

      <section id="o-nas" className="bg-soft py-24 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-4xl font-extrabold">Jeden hlavní kontakt místo chaosu</h2>
          <p className="mt-5 text-lg text-muted-foreground">Od zednických prací přes elektro a vodu až po finální malování. Všechna řemesla koordinujeme sami, takže vy řešíte jen jednoho partnera.</p>
        </div>
      </section>

      <Kalkulacka />

      <section id="kontakt" className="mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-3xl bg-dark px-6 py-16 text-center text-white">
          <h2 className="text-4xl font-extrabold">Máte projekt? Ozvěte se nám.</h2>
          <p className="mt-3 text-white/80">Nezávazně vám připravíme cenovou nabídku.</p>
          <a href={`mailto:${EMAIL}?subject=Poptávka`} className={`${btn} mt-8`}>Získat cenovou nabídku <ArrowRight className="size-5" /></a>
          <div className="mt-10 flex flex-wrap justify-center gap-8 text-sm text-white/80">
            <span className="flex items-center gap-2"><Phone className="size-4 text-primary" />{TELEFON}</span>
            <span className="flex items-center gap-2"><Mail className="size-4 text-primary" />{EMAIL}</span>
            <span className="flex items-center gap-2"><MapPin className="size-4 text-primary" />Praha a okolí</span>
            <span>IČO: {ICO}</span>
          </div>
        </div>
      </section>

      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8">
          <Logo />
          <p className="text-sm text-muted-foreground">IČO: {ICO} · © {new Date().getFullYear()} – Všechna práva vyhrazena | STAVO GROUP</p>
        </div>
      </footer>
    </div>
  );
}

const kc = (n: number) => n.toLocaleString("cs-CZ") + " Kč";
const STANDARD_LABEL: Record<Standard, string> = { zakladni: "Základní", stredni: "Střední", nadstandard: "Nadstandard" };

function Kalkulacka() {
  const [typ, setTyp] = useState<TypPrace>("rekonstrukce");
  const [m2, setM2] = useState(60);
  const [standard, setStandard] = useState<Standard>("stredni");
  const vysledek = spocitej(typ, m2, standard);
  const pole = "mt-2 w-full rounded-xl border bg-background px-4 py-3";

  return (
    <section id="kalkulacka" className="mx-auto max-w-6xl px-6 py-24">
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-muted-foreground">Kalkulačka ceny</p>
        <h2 className="mt-3 text-4xl font-extrabold">Orientační kalkulace</h2>
        <p className="mt-3 text-muted-foreground">Zjistěte za pár vteřin, s jakou cenou počítat.</p>
      </div>
      <div className="mt-12 grid gap-8 rounded-3xl border p-8 md:grid-cols-2">
        <div className="space-y-6">
          <label className="block font-semibold">Typ práce
            <select className={pole} value={typ} onChange={(e) => setTyp(e.target.value as TypPrace)}>
              {(Object.keys(PRACE) as TypPrace[]).map((k) => <option key={k} value={k}>{PRACE[k].label}</option>)}
            </select>
          </label>
          <label className="block font-semibold">Plocha: {m2} m²
            <input type="range" min={1} max={300} value={m2} onChange={(e) => setM2(Number(e.target.value))} className="mt-3 w-full accent-primary" />
          </label>
          <div>
            <p className="font-semibold">Standard</p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {(Object.keys(STANDARD) as Standard[]).map((s) => (
                <button key={s} type="button" onClick={() => setStandard(s)}
                  className={`rounded-xl border px-3 py-3 text-sm font-semibold ${standard === s ? "border-primary bg-primary text-primary-foreground" : ""}`}>
                  {STANDARD_LABEL[s]}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-center rounded-2xl bg-soft p-8 text-center">
          <p className="text-muted-foreground">Orientační cena</p>
          <p className="mt-2 text-3xl font-extrabold md:text-4xl" data-testid="cena">{kc(vysledek.od)} – {kc(vysledek.do)}</p>
          <p className="mt-3 text-sm text-muted-foreground">Cena je pouze orientační, vč. materiálu a práce. Přesnou nabídku připravíme po prohlídce.</p>
          <a href="#kontakt" className={`${btn} mx-auto mt-6`}>Chci přesnou nabídku <ArrowRight className="size-5" /></a>
        </div>
      </div>
    </section>
  );
}
