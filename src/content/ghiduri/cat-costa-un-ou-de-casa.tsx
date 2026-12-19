import { useState } from "react";
import type { GuideBody, GuideMeta } from "@/lib/guides";

export const meta: GuideMeta = {
  title: "Cât costă un ou de casă: calcul cu furaj la 2 lei/kg",
  description:
    "Costul de furaj pe ou la 50, 70 și 90% ouat, din sacul de 30 kg la 60 de lei și rația de 120 g pe zi. Cu un calculator pentru prețul și găinile tale.",
  label: "Cât costă un ou de casă",
  blurb: "Furajul dintr-un ou la 50, 70 și 90% ouat, cu calculator pentru cifrele tale.",
  cluster: "gaini",
  published: "2026-12-18",
  verified: "2026-12-19",
  linkedFrom: ["/furaj-combinat", "/cat-furaj-pe-luna"],
};

// Site data: sack of 30 kg at 60 lei (/furaj-combinat); 120 g/day and 150 g/day for Brahma
// (src/routes/calculator-furaje.tsx).
export const SACK_LEI = 60;
export const SACK_KG = 30;
export const G_PER_DAY = 120;
export const G_PER_DAY_BRAHMA = 150;
export const LEI_PER_KG = SACK_LEI / SACK_KG;
const LAY_RATES = [50, 70, 90];

/** Lei of feed eaten by one hen in one day. */
export const feedCostPerDay = (gPerDay = G_PER_DAY, leiPerKg = LEI_PER_KG) =>
  (gPerDay / 1000) * leiPerKg;

/**
 * Lei of feed behind one egg. `layPct` is eggs per 100 hens per day: the feed of the hens that
 * did not lay that day is paid by the eggs that were laid.
 */
export const feedCostPerEgg = (layPct: number, gPerDay = G_PER_DAY, leiPerKg = LEI_PER_KG) =>
  layPct > 0 ? feedCostPerDay(gPerDay, leiPerKg) / (layPct / 100) : Infinity;

/** Eggs obtained while the flock eats one sack. */
export const eggsPerSack = (layPct: number, gPerDay = G_PER_DAY, sackKg = SACK_KG) =>
  ((sackKg * 1000) / gPerDay) * (layPct / 100);

/** Kilograms of feed eaten by one hen in `days` days. */
export const feedKg = (days: number, gPerDay = G_PER_DAY) => (days * gPerDay) / 1000;

/** Laying percentage from a count: 7 eggs from 10 hens is 70%. */
export const layPercent = (eggsPerDay: number, hens: number) =>
  hens > 0 ? (eggsPerDay / hens) * 100 : 0;

const lei = (n: number) => n.toFixed(2).replace(".", ",");
const f1 = (n: number) => n.toFixed(1).replace(".", ",");
const int = (n: number) => String(Math.round(n));
/** "2" for 2, "2,50" for 2.5: the price per kilogram as people say it. */
const perKg = (n: number) => (Number.isInteger(n) ? String(n) : lei(n));

const clamp = (value: string, min: number, max: number, fallback: number) => {
  const n = Number(value.replace(",", "."));
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
};

export function Tool() {
  const [price, setPrice] = useState(String(LEI_PER_KG));
  const [grams, setGrams] = useState(String(G_PER_DAY));
  const [hens, setHens] = useState("10");
  const [eggs, setEggs] = useState("7");

  const leiPerKg = clamp(price, 0, 100, LEI_PER_KG);
  const g = clamp(grams, 1, 1000, G_PER_DAY);
  const nHens = Math.round(clamp(hens, 1, 100000, 10));
  const nEggs = clamp(eggs, 0, nHens, 0);
  const pct = layPercent(nEggs, nHens);
  const perEgg = feedCostPerEgg(pct, g, leiPerKg);
  const field = "mt-2 w-full rounded-md border border-border px-3 py-2";

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block font-semibold" htmlFor="ou-pret">
            Preț furaj (lei/kg)
          </label>
          <input
            id="ou-pret"
            inputMode="decimal"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className={field}
          />
        </div>
        <div>
          <label className="block font-semibold" htmlFor="ou-grame">
            Furaj pe găină (g/zi)
          </label>
          <input
            id="ou-grame"
            inputMode="decimal"
            value={grams}
            onChange={(e) => setGrams(e.target.value)}
            className={field}
          />
        </div>
        <div>
          <label className="block font-semibold" htmlFor="ou-gaini">
            Număr de găini
          </label>
          <input
            id="ou-gaini"
            inputMode="numeric"
            value={hens}
            onChange={(e) => setHens(e.target.value)}
            className={field}
          />
        </div>
        <div>
          <label className="block font-semibold" htmlFor="ou-oua">
            Ouă strânse pe zi
          </label>
          <input
            id="ou-oua"
            inputMode="decimal"
            value={eggs}
            onChange={(e) => setEggs(e.target.value)}
            className={field}
          />
        </div>
      </div>
      <p className="mt-4 text-lg" aria-live="polite">
        Procent de ouat: <strong>{int(pct)}%</strong> · furaj pe zi pentru tot efectivul:{" "}
        <strong>{lei(feedCostPerDay(g, leiPerKg) * nHens)} lei</strong>
      </p>
      <p className="mt-2 text-lg" aria-live="polite">
        {Number.isFinite(perEgg) ? (
          <>
            Furaj pe ou: <strong>{lei(perEgg)} lei</strong> · pe 10 ouă:{" "}
            <strong>{lei(perEgg * 10)} lei</strong> · ouă dintr-un sac de {SACK_KG} kg:{" "}
            <strong>{int(eggsPerSack(pct, g))}</strong>
          </>
        ) : (
          <>Fără ouă, costul pe ou nu se poate calcula: furajul se consumă oricum.</>
        )}
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        Calculul cuprinde doar furajul. Schimbă prețul dacă folosești alt furaj.
      </p>
    </div>
  );
}

export default function page(): GuideBody {
  const perDay = feedCostPerDay();
  const yearKg = feedKg(365);
  return {
    intro: `La furaj combinat de ${perKg(LEI_PER_KG)} lei kilogramul și o rație de ${G_PER_DAY} g pe zi, o găină mănâncă de ${lei(perDay)} lei pe zi, fie că ouă, fie că nu. Furajul dintr-un ou costă ${lei(feedCostPerEgg(90))} lei când ouă 9 găini din 10 și ${lei(feedCostPerEgg(50))} lei când ouă doar jumătate. Calculatorul de mai jos face socoteala pentru prețul și efectivul tău.`,
    sections: [
      {
        h: "De la sacul de furaj la costul unui ou",
        p: `Sacul de ${SACK_KG} kg de furaj combinat costă ${SACK_LEI} de lei, adică ${perKg(LEI_PER_KG)} lei kilogramul. Calculatorul de furaje al site-ului socotește ${G_PER_DAY} g pe zi pentru o găină ouătoare adultă: ${(G_PER_DAY / 1000).toFixed(2).replace(".", ",")} kg × ${perKg(LEI_PER_KG)} lei = ${lei(perDay)} lei pe zi.`,
        more: [
          "Costul pe ou depinde de câte găini ouă în ziua respectivă. Procentul de ouat este numărul de ouă strânse într-o zi împărțit la numărul de găini: 7 ouă de la 10 găini înseamnă 70%. Furajul mâncat de cele trei găini care nu au ouat se împarte tot la cele 7 ouă, de aceea costul pe ou este costul zilnic împărțit la procent.",
        ],
        table: {
          caption: `Cost de furaj pe ou la ${perKg(LEI_PER_KG)} lei/kg și ${G_PER_DAY} g pe găină pe zi`,
          head: [
            "Procent de ouat",
            "Furaj pe ou",
            "Furaj la 10 ouă",
            `Ouă dintr-un sac de ${SACK_KG} kg`,
          ],
          rows: LAY_RATES.map((pct) => [
            `${pct}%`,
            `${lei(feedCostPerEgg(pct))} lei`,
            `${lei(feedCostPerEgg(pct) * 10)} lei`,
            int(eggsPerSack(pct)),
          ]),
          note: `Cost pe ou = (g pe zi / 1000 × lei pe kg) / (procent / 100). Un sac de ${SACK_KG} kg înseamnă ${int((SACK_KG * 1000) / G_PER_DAY)} de rații de ${G_PER_DAY} g.`,
        },
      },
      {
        h: "Cât mănâncă o găină într-un an",
        p: `La ${G_PER_DAY} g pe zi, o găină consumă ${f1(yearKg)} kg de furaj pe an, adică ${f1(yearKg / SACK_KG)} saci de ${SACK_KG} kg și ${lei(yearKg * LEI_PER_KG)} lei. Suma este aceeași indiferent de câte ouă face; ce se schimbă este la câte ouă se împarte.`,
        table: {
          caption: "Un an întreg, o găină, la procent mediu de ouat pe tot anul",
          head: ["Procent mediu pe an", "Ouă pe an", "Furaj pe an", "Furaj pe ou"],
          rows: LAY_RATES.map((pct) => [
            `${pct}%`,
            int((365 * pct) / 100),
            `${lei(yearKg * LEI_PER_KG)} lei`,
            `${lei(feedCostPerEgg(pct))} lei`,
          ]),
          note: "Ouă pe an = 365 × procent / 100, rotunjit. Procentul mediu pe an include lunile fără ouă.",
        },
        more: [
          `Lunile fără ouă sunt cele care urcă costul mediu pe ou. O găină care nu ouă deloc 30 de zile, la năpârlire sau în miezul iernii, mănâncă în acest timp de ${lei(perDay * 30)} lei, iar suma se adaugă la costul ouălor din restul anului.`,
        ],
      },
      {
        h: "Cum se schimbă cifrele cu rația și cu prețul",
        p: `Costul crește direct proporțional cu gramele mâncate și cu prețul kilogramului. Calculatorul de furaje folosește ${G_PER_DAY_BRAHMA} g pe zi pentru găinile Brahma, rasă grea: ${lei(feedCostPerDay(G_PER_DAY_BRAHMA))} lei pe zi la același preț.`,
        table: {
          caption: `Furaj pe ou la ${perKg(LEI_PER_KG)} lei/kg, după rație și procent de ouat`,
          head: ["Rație pe zi", "Lei pe zi", ...LAY_RATES.map((pct) => `La ${pct}%`)],
          rows: [110, G_PER_DAY, 130, G_PER_DAY_BRAHMA].map((g) => [
            `${g} g`,
            lei(feedCostPerDay(g)),
            ...LAY_RATES.map((pct) => `${lei(feedCostPerEgg(pct, g))} lei`),
          ]),
          note: "110–130 g este intervalul notat în calculatorul de furaje pentru o găină adultă; 150 g este valoarea lui pentru Brahma.",
        },
        more: [
          "Furajul risipit se plătește la fel ca furajul mâncat. Dacă din hrănitoare ajung pe jos 10 g din fiecare 120 g, rația reală de plătit este 130 g, iar rândul potrivit din tabel este cel de 130 g.",
          `Singurele prețuri confirmate pe site sunt furajul combinat (${SACK_LEI} lei sacul de ${SACK_KG} kg) și tărâțele (40 de lei sacul de 20 kg), ambele ${perKg(LEI_PER_KG)} lei kilogramul. Pentru alt furaj, pune în calculator prețul de pe bonul tău.`,
        ],
      },
      {
        h: "Ce nu intră în calcul",
        p: "Tabelul și calculatorul arată doar furajul combinat, deci cifra lor este un prag de jos: oul de casă nu poate costa mai puțin decât furajul din el.",
        list: [
          "prețul puicuței sau al puiului și furajul mâncat până la primul ou",
          "calciul dat separat și grăunțele sau verdeața date pe lângă furaj",
          "cotețul, gardul, hrănitorile, adăpătorile și reparațiile lor",
          "așternutul și curățenia",
          "curentul pentru lumina de iarnă (consumul în kWh este calculat în ghidul despre lumina în coteț)",
          "tratamentele și vizitele medicului veterinar",
          "găinile pierdute și ouăle sparte, murdare sau negăsite",
          "munca zilnică",
        ],
        more: [
          "Un cost complet ar mai cuprinde cheltuielile de mai jos. Ele diferă mult de la o curte la alta, iar pagina nu are cifre proprii pentru ele. Dacă vrei să compari cu ouăle cumpărate, adună-le pe un an și împarte suma la ouăle strânse în același an.",
        ],
      },
      {
        h: "Cum îți afli procentul de ouat",
        p: "Notează o săptămână ouăle strânse în fiecare zi, adună-le și împarte la 7, apoi la numărul de găini. O singură zi poate înșela: numărul de ouă variază de la o zi la alta, iar ouăle ascunse apar mai târziu.",
        more: [
          `Exemplu: 10 găini, 44 de ouă într-o săptămână. Media este 44 / 7 = ${f1(44 / 7)} ouă pe zi, adică ${int(layPercent(44 / 7, 10))}%. La ${G_PER_DAY} g și ${perKg(LEI_PER_KG)} lei kilogramul, furajul dintr-un ou este ${lei(feedCostPerEgg(layPercent(44 / 7, 10)))} lei.`,
          "Dacă procentul a scăzut fără un motiv vizibil, cauzele se iau pe rând: vârstă, lumină, năpârlire, hrană, apă. Ordinea verificării este în ghidul despre găinile care nu ouă.",
        ],
      },
    ],
    faqs: [
      {
        q: "Cât costă furajul pentru un ou de casă?",
        a: `La ${perKg(LEI_PER_KG)} lei kilogramul și ${G_PER_DAY} g pe zi: ${lei(feedCostPerEgg(90))} lei la 90% ouat, ${lei(feedCostPerEgg(70))} lei la 70% și ${lei(feedCostPerEgg(50))} lei la 50%. Este doar furajul, fără celelalte cheltuieli.`,
      },
      {
        q: "Câte ouă ies dintr-un sac de 30 kg de furaj?",
        a: `Sacul are ${int((SACK_KG * 1000) / G_PER_DAY)} de rații de ${G_PER_DAY} g. La 70% ouat înseamnă ${int(eggsPerSack(70))} de ouă, la 90% ${int(eggsPerSack(90))}, la 50% ${int(eggsPerSack(50))}.`,
      },
      {
        q: "Cât costă să ții o găină un an?",
        a: `Doar furajul: ${f1(yearKg)} kg pe an la ${G_PER_DAY} g pe zi, adică ${lei(yearKg * LEI_PER_KG)} lei la ${perKg(LEI_PER_KG)} lei kilogramul. Cotețul, așternutul, calciul și curentul se adaugă separat.`,
      },
      {
        q: "De ce iarna oul de casă iese mai scump?",
        a: `Pentru că furajul se consumă în continuare, dar ouăle sunt mai puține, iar suma se împarte la mai puține ouă. La 50% ouat furajul pe ou este ${lei(feedCostPerEgg(50))} lei, față de ${lei(feedCostPerEgg(90))} lei la 90%, iar o lună fără niciun ou costă ${lei(perDay * 30)} lei de găină.`,
      },
    ],
    sources: [
      {
        label: `Prețul furajului combinat: ${SACK_LEI} lei sacul de ${SACK_KG} kg`,
        note: "datele magazinului, pagina /furaj-combinat",
      },
      {
        label: `Rația de ${G_PER_DAY} g pe zi (110–130 g) și ${G_PER_DAY_BRAHMA} g pentru Brahma`,
        note: "constantele calculatorului de furaje al site-ului",
      },
      {
        label: "Calcul propriu",
        note: "formulele din notele tabelelor, verificate prin test",
      },
    ],
    related: [
      { to: "/calculator-furaje", label: "Calculator de furaje" },
      { to: "/furaj-combinat", label: "Furaj combinat la sac de 30 kg" },
      { to: "/cat-furaj-pe-luna", label: "Cât furaj îți trebuie pe lună" },
      { to: "/de-ce-nu-oua-gainile", label: "De ce nu ouă găinile" },
      { to: "/lumina-in-cotet-iarna", label: "Lumina în coteț iarna" },
      { to: "/furaje-gaini", label: "Furaje pentru găini" },
      { to: "/ghiduri", label: "Toate ghidurile" },
    ],
  };
}
