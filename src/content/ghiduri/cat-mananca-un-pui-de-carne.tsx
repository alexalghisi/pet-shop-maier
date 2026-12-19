import { useState } from "react";
import type { GuideBody, GuideMeta } from "@/lib/guides";

export const meta: GuideMeta = {
  title: "Cât mănâncă un pui de carne până la tăiere",
  description:
    "Consumul de furaj al unui pui de carne pe săptămâni, după obiectivele Ross 308: greutate, consum zilnic și cumulat, indice de conversie, total la 6, 7 și 8 săptămâni.",
  label: "Cât mănâncă un pui de carne până la tăiere",
  blurb:
    "Tabel pe săptămâni după obiectivele Ross 308 și un calculator de furaj și cost pentru numărul tău de pui.",
  cluster: "incubatie",
  published: "2026-12-18",
  verified: "2026-12-19",
  linkedFrom: ["/furaje-pui", "/cat-furaj-pe-luna"],
};

/**
 * Ross 308 / Ross 308 FF Performance Objectives 2022 (Aviagen), as-hatched, metric section:
 * day, body weight (g), daily intake (g), cumulative intake (g), FCR. Read on 2026-12-19.
 */
export const ROSS_AS_HATCHED: [number, number, number, number, number][] = [
  [7, 213, 35, 166, 0.78],
  [14, 533, 67, 535, 1.005],
  [21, 1012, 105, 1155, 1.142],
  [28, 1616, 145, 2051, 1.269],
  [35, 2296, 180, 3211, 1.399],
  [42, 2998, 207, 4586, 1.531],
  [49, 3681, 225, 6115, 1.663],
  [56, 4318, 234, 7733, 1.793],
];

/** Same booklet, male and female tables: weight and cumulative intake (g) at 42 days. */
export const ROSS_42_BY_SEX = { male: [3222, 4886], female: [2774, 4286] } as const;

/** Site data: universal ground compound feed, 60 lei per 30 kg sack. */
export const EXAMPLE_LEI_PER_KG = 60 / 30;

export const rowAt = (weeks: number) => {
  const row = ROSS_AS_HATCHED.find((r) => r[0] === weeks * 7);
  if (!row) throw new Error(`no row for week ${weeks}`);
  const [day, weight, daily, cumulative, fcr] = row;
  return { day, weight, daily, cumulative, fcr };
};

/** Kilograms of feed per bird from day 0 to the end of week `weeks`. */
export const feedKg = (weeks: number) => rowAt(weeks).cumulative / 1000;

/** Feed conversion recomputed from the table: cumulative intake / body weight. */
export const conversion = (weeks: number) => rowAt(weeks).cumulative / rowAt(weeks).weight;

/** Feed eaten per kg of weight gained during week `weeks` alone (from week 2 on). */
export function weekConversion(weeks: number) {
  const now = rowAt(weeks);
  const before = rowAt(weeks - 1);
  return (now.cumulative - before.cumulative) / (now.weight - before.weight);
}

/** Feed, cost and cost per kg of live weight for a flock. */
export function flock(birds: number, weeks: number, leiPerKg: number) {
  const kg = birds * feedKg(weeks);
  const lei = kg * leiPerKg;
  const liveKg = (birds * rowAt(weeks).weight) / 1000;
  return { kg, lei, leiPerBird: lei / birds, leiPerLiveKg: lei / liveKg, liveKg };
}

const f = (n: number, d = 2) => n.toFixed(d).replace(".", ",");
const WEEKS = [1, 2, 3, 4, 5, 6, 7, 8];
const SLAUGHTER = [6, 7, 8];

export function Tool() {
  const [birds, setBirds] = useState("20");
  const [weeks, setWeeks] = useState(6);
  const [price, setPrice] = useState(String(EXAMPLE_LEI_PER_KG));

  const n = Math.max(1, Math.floor(Number(birds) || 1));
  const p = Math.max(0, Number(price.replace(",", ".")) || 0);
  const r = flock(n, weeks, p);
  const input = "mt-1 w-full rounded-md border border-border px-3 py-2";

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <div className="grid gap-3 sm:grid-cols-3">
        <div>
          <label className="block font-semibold" htmlFor="pc-birds">
            Număr de pui
          </label>
          <input
            id="pc-birds"
            type="number"
            min={1}
            value={birds}
            onChange={(e) => setBirds(e.target.value)}
            className={input}
          />
        </div>
        <div>
          <label className="block font-semibold" htmlFor="pc-weeks">
            Vârsta la tăiere
          </label>
          <select
            id="pc-weeks"
            value={weeks}
            onChange={(e) => setWeeks(Number(e.target.value))}
            className={input}
          >
            {WEEKS.slice(3).map((w) => (
              <option key={w} value={w}>
                {w} săptămâni ({w * 7} zile)
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block font-semibold" htmlFor="pc-price">
            Prețul furajului, lei/kg
          </label>
          <input
            id="pc-price"
            type="text"
            inputMode="decimal"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className={input}
          />
        </div>
      </div>
      <p className="mt-4 text-lg">
        Furaj necesar: <strong>{f(r.kg, 1)} kg</strong> · cost: <strong>{f(r.lei)} lei</strong>
      </p>
      <p className="text-muted-foreground">
        Pe pui: {f(feedKg(weeks))} kg de furaj, {f(r.leiPerBird)} lei. Pe kilogram de pui viu, la
        greutatea-obiectiv de {f(rowAt(weeks).weight / 1000)} kg: {f(r.leiPerLiveKg)} lei. Calcul
        după obiectivele Ross 308, fără pierderi și fără risipă de furaj.
      </p>
    </div>
  );
}

export default function page(): GuideBody {
  const w6 = rowAt(6);
  const w7 = rowAt(7);
  const w8 = rowAt(8);
  const ex = (weeks: number) => flock(1, weeks, EXAMPLE_LEI_PER_KG);
  const twenty = flock(20, 6, EXAMPLE_LEI_PER_KG);
  const avg7 = w7.cumulative / w7.day;

  return {
    intro: `După obiectivele de performanță Ross 308 publicate de Aviagen, un pui de carne mănâncă ${f(feedKg(6))} kg de furaj până la 6 săptămâni, ${f(feedKg(7))} kg până la 7 și ${f(feedKg(8))} kg până la 8, ajungând la ${f(w6.weight / 1000)}, ${f(w7.weight / 1000)} și ${f(w8.weight / 1000)} kg viu. Sunt cifrele unui hibrid industrial crescut în condiții bune; în gospodărie servesc drept reper de calcul, nu drept promisiune.`,
    sections: [
      {
        h: "Tabelul pe săptămâni: greutate, consum, conversie",
        p: "Cifrele sunt din broșura „Ross 308 / Ross 308 FF Performance Objectives 2022”, tabelul pentru pui nesexați (cocoși și puicuțe împreună), în unități metrice. Greutatea este cea măsurată în fermă, cu furaj în tubul digestiv, iar consumul este pe pui viu.",
        more: [
          "Indicele de conversie arată câte kilograme de furaj s-au consumat, de la prima zi, pentru fiecare kilogram de greutate vie. Se obține împărțind consumul cumulat la greutate: la 42 de zile, " +
            `${w6.cumulative} g / ${w6.weight} g = ${f(conversion(6), 3)}, față de ${f(w6.fcr, 3)} în broșură; diferența de la a treia zecimală vine din rotunjirea greutății și a consumului la grame întregi.`,
          "Ultima coloană este calculată pe pagină și arată altceva: cât furaj a costat kilogramul pus doar în săptămâna respectivă.",
        ],
        table: {
          caption: "Ross 308, pui nesexați: obiective pe săptămâni",
          head: [
            "Vârsta",
            "Greutate vie",
            "Consum pe zi",
            "Consum cumulat",
            "Indice de conversie",
            "Furaj pe kg de spor în săptămâna respectivă",
          ],
          rows: WEEKS.map((w) => {
            const r = rowAt(w);
            return [
              `${w} săpt. (${r.day} zile)`,
              `${r.weight} g`,
              `${r.daily} g`,
              `${f(r.cumulative / 1000)} kg`,
              f(r.fcr, 3),
              w === 1 ? "–" : `${f(weekConversion(w))} kg`,
            ];
          }),
          note: "Primele cinci coloane: Aviagen, Ross 308 Performance Objectives 2022, pagina „As-Hatched Performance”. Ultima coloană: creșterea consumului cumulat împărțită la creșterea în greutate față de săptămâna anterioară.",
        },
      },
      {
        h: "Total de furaj pe pui la 6, 7 și 8 săptămâni",
        p: `Consumul nu crește în linie dreaptă. Primele trei săptămâni cer împreună ${f(feedKg(3))} kg, iar săptămâna a opta singură cere ${f(feedKg(8) - feedKg(7))} kg. De aceea vârsta de tăiere schimbă mult cantitatea de furaj.`,
        table: {
          caption: "Furaj și cost pe pui, la 2 lei/kg",
          head: [
            "Tăiere la",
            "Greutate vie",
            "Furaj pe pui",
            "Cost furaj pe pui",
            "Cost furaj pe kg viu",
          ],
          rows: SLAUGHTER.map((w) => {
            const e = ex(w);
            return [
              `${w} săptămâni`,
              `${f(rowAt(w).weight / 1000)} kg`,
              `${f(feedKg(w))} kg`,
              `${f(e.lei)} lei`,
              `${f(e.leiPerLiveKg)} lei`,
            ];
          }),
          note: "Calculat din consumul cumulat al tabelului Ross 308 și dintr-un preț de 2 lei/kg, luat ca exemplu.",
        },
        more: [
          `Pentru 20 de pui tăiați la 6 săptămâni rezultă ${f(twenty.kg, 1)} kg de furaj, adică ${f(twenty.lei)} lei la 2 lei kilogramul. Calculatorul de sus reface socoteala pentru numărul tău de pui, vârsta aleasă și prețul pe care îl plătești.`,
          `Media pe primele 7 săptămâni este ${f(avg7, 0)} g pe zi (${w7.cumulative} g în ${w7.day} de zile). Calculatorul general de furaje al site-ului folosește pentru pui de carne o medie rotunjită de 100 g pe zi, deci dă o cantitate ceva mai mică decât obiectivul Ross.`,
        ],
      },
      {
        h: "De ce fiecare săptămână în plus costă mai mult",
        p: `Coloana din dreapta a primului tabel arată cât furaj intră într-un kilogram de spor. În săptămâna a șasea, puiul consumă ${f(weekConversion(6))} kg de furaj pentru fiecare kilogram câștigat; în a șaptea, ${f(weekConversion(7))} kg; în a opta, ${f(weekConversion(8))} kg.`,
        more: [
          `La 2 lei kilogramul de furaj, kilogramul de pui viu costă în medie ${f(ex(6).leiPerLiveKg)} lei la 6 săptămâni și ${f(ex(8).leiPerLiveKg)} lei la 8. Kilogramele adăugate între săptămâna a șasea și a opta costă însă ${f(((feedKg(8) - feedKg(6)) * EXAMPLE_LEI_PER_KG) / ((w8.weight - w6.weight) / 1000))} lei fiecare, doar în furaj.`,
          "Calculul privește doar furajul. Broșura are și tabele de randament la tăiere pe greutăți, neredate aici, iar alegerea vârstei ține și de ele; cifrele de mai sus arată numai că furajul din ultimele săptămâni se transformă în greutate tot mai scump.",
        ],
      },
      {
        h: "Cocoși și puicuțe",
        p: `Aceeași broșură are tabele separate pe sexe. La 42 de zile, obiectivul este ${f(ROSS_42_BY_SEX.male[0] / 1000)} kg pentru cocoși, cu ${f(ROSS_42_BY_SEX.male[1] / 1000)} kg de furaj consumat, și ${f(ROSS_42_BY_SEX.female[0] / 1000)} kg pentru puicuțe, cu ${f(ROSS_42_BY_SEX.female[1] / 1000)} kg de furaj.`,
        more: [
          `Diferența de ${f((ROSS_42_BY_SEX.male[0] - ROSS_42_BY_SEX.female[0]) / 1000)} kg la aceeași vârstă explică de ce un lot nesexat nu este uniform la tăiere și de ce tabelul pentru pui nesexați trebuie citit ca o medie a lotului.`,
        ],
      },
      {
        h: "Ce presupun aceste cifre",
        p: "Aviagen le numește obiective, nu medii, și spune explicit în ce condiții sunt valabile. Înainte de a face un buget pe ele, merită citite rezervele din broșură.",
        list: [
          "Sunt performanțe atinse cu management și mediu bune și cu furaje la nivelurile de nutrienți recomandate de producătorul hibridului. Broșura avertizează că performanța medie reală poate fi mai mică.",
          "Sunt pentru hibridul Ross 308. Nu descriu alți hibrizi de carne și nici puii din rase de curte.",
          "Indicele de conversie din tabel nu ține cont de mortalitate: furajul mâncat de puii care se pierd nu este inclus.",
          "Valorile sunt rotunjite, iar broșura precizează că rotunjirea poate da mici diferențe la recalculare.",
          "Furajul risipit din hrănitoare nu apare nicăieri în tabel, dar apare în sacii cumpărați.",
        ],
        more: [
          "Prețul de 2 lei/kg folosit în exemple este al furajului combinat măcinat universal de la magazin (60 de lei sacul de 30 kg). Este un exemplu de calcul, nu o recomandare de furaj: obiectivele Ross presupun furaje la nivelurile de nutrienți recomandate de Aviagen, iar broșura notează că materiile prime disponibile pot limita conținutul de nutrienți și, odată cu el, performanța. Pentru un furaj universal, tabelul nu garantează nimic.",
        ],
      },
    ],
    faqs: [
      {
        q: "Cât furaj mănâncă un pui de carne până la 6 săptămâni?",
        a: `${f(feedKg(6))} kg, după obiectivele Ross 308 pentru pui nesexați, la o greutate vie de ${f(w6.weight / 1000)} kg. În ultima zi a săptămânii a șasea consumul este de ${w6.daily} g pe zi.`,
      },
      {
        q: "Câți saci de furaj îmi trebuie pentru 20 de pui de carne?",
        a: `La tăiere la 6 săptămâni, ${f(twenty.kg, 1)} kg, adică ${f(twenty.kg / 30, 1)} saci de 30 kg. La 7 săptămâni, ${f(20 * feedKg(7), 1)} kg; la 8 săptămâni, ${f(20 * feedKg(8), 1)} kg. Cifrele sunt fără pierderi și fără risipă, așa că în practică se cumpără cu rezervă.`,
      },
      {
        q: "Ce înseamnă indicele de conversie?",
        a: `Kilogramele de furaj consumate pentru un kilogram de greutate vie. Un indice de ${f(w6.fcr, 3)} la 42 de zile înseamnă ${f(w6.fcr, 2)} kg de furaj pentru fiecare kilogram de pui viu.`,
      },
      {
        q: "În cât timp ajunge un pui de carne la 3 kg?",
        a: `În tabelul Ross 308 pentru pui nesexați, obiectivul de ${w6.weight} g este la 42 de zile. Este un obiectiv pentru condiții bune de creștere și furaj la nivelul recomandat; broșura însăși spune că media reală poate fi mai jos.`,
      },
      {
        q: "Tabelul este valabil și pentru puii de țară?",
        a: "Nu. Este tabelul unui hibrid industrial de carne. Pentru puii din rase de curte nu există aici un tabel echivalent, iar consumul lor pe lună se poate estima cu calculatorul de furaje al site-ului.",
      },
    ],
    sources: [
      {
        label: "Aviagen – Ross 308 / Ross 308 FF Performance Objectives 2022",
        href: "https://aviagen.com/assets/Tech_Center/Ross_Broiler/RossxRoss308-BroilerPerformanceObjectives2022-EN.pdf",
        note: "tabelele „As-Hatched Performance”, „Male Performance” și „Female Performance”, secțiunea metrică, și introducerea broșurii",
      },
      {
        label: "Prețul furajului combinat măcinat universal: 60 lei sacul de 30 kg",
        note: "datele magazinului, pagina /furaj-combinat",
      },
      {
        label: "Media de 100 g pe zi pentru pui de carne",
        note: "constanta calculatorului de furaje al site-ului",
      },
      {
        label: "Calcul propriu",
        note: "totalurile, costurile și furajul pe kilogram de spor, calculate din tabelul Aviagen și verificate prin test",
      },
    ],
    related: [
      { to: "/furaje-pui", label: "Furaje pentru pui" },
      { to: "/crestere-pui-de-o-zi", label: "Creșterea puilor de o zi" },
      { to: "/cat-furaj-pe-luna", label: "Cât furaj îți trebuie pe lună" },
      { to: "/calculator-furaje", label: "Calculator de furaje" },
      { to: "/furaj-combinat", label: "Furaj combinat la sac de 30 kg" },
      { to: "/ghiduri", label: "Toate ghidurile" },
    ],
  };
}
