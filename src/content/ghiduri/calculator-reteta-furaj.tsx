import { useState } from "react";
import type { GuideBody, GuideMeta } from "@/lib/guides";

export const meta: GuideMeta = {
  title: "Calculator rețetă furaj: pătratul lui Pearson",
  description:
    "Cum afli câte kilograme de porumb și câte de șrot sau concentrat îți trebuie pentru o țintă de proteină: metoda pas cu pas, trei exemple lucrate și un calculator.",
  label: "Calculator rețetă furaj: pătratul lui Pearson",
  blurb:
    "Proporția dintre cereale și șrot sau concentrat pentru o țintă de proteină, cu trei exemple lucrate.",
  cluster: "retete",
  published: "2026-12-18",
  verified: "2026-12-19",
  linkedFrom: ["/furaj-combinat", "/tarate", "/porumb-boabe"],
};

/**
 * Composition read on 2026-12-19 from the Feedipedia datasheets (INRAE, CIRAD, AFZ, FAO):
 * dry matter (% as fed) and crude protein (% of dry matter). The same figures are used by
 * reteta-furaj-gaini-ouatoare.tsx.
 */
export const FEEDS = {
  porumb: { dm: 86.3, cpDm: 9.4 }, // "Maize grain, Europe"
  grau: { dm: 87.0, cpDm: 12.6 }, // "Wheat grain"
  tarate: { dm: 87.0, cpDm: 17.3 }, // "Wheat bran"
  srotSoia: { dm: 87.7, cpDm: 49.5 }, // "Soybean meal, low protein, type 44-46 and similar"
  srotFloare: { dm: 88.9, cpDm: 31.3 }, // "Sunflower meal, solvent-extracted, non-dehulled"
} as const;

/** Percent of the feed as it sits in the sack, from a percent of dry matter. Two decimals. */
export const asFed = (dm: number, perDm: number) => Math.round(dm * perDm) / 100;

/** Crude protein, % as fed, of one of the Feedipedia ingredients above. */
export const protein = (feed: keyof typeof FEEDS) => asFed(FEEDS[feed].dm, FEEDS[feed].cpDm);

/**
 * Pearson square: shares (0–1) of two ingredients with `a` and `b` percent protein that give
 * `target` percent. Null when the target is not strictly between the two.
 */
export function pearson(a: number, b: number, target: number) {
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  if (!(target > lo && target < hi)) return null;
  const partsA = Math.abs(b - target);
  const partsB = Math.abs(target - a);
  const total = partsA + partsB;
  return { partsA, partsB, total, shareA: partsA / total, shareB: partsB / total };
}

/** Protein of a mix: weighted average over the percentages (which need not add up to 100). */
export function mixProtein(rows: { pct: number; cp: number }[]) {
  const total = rows.reduce((s, r) => s + r.pct, 0);
  if (total <= 0) return 0;
  return rows.reduce((s, r) => s + r.pct * r.cp, 0) / total;
}

/**
 * Three ingredients: one is fixed at `fixedPct` percent of the mix, the other two share the
 * rest. Returns the protein the rest must have and the Pearson split of the rest.
 */
export function pearsonWithFixed(
  fixedPct: number,
  fixedCp: number,
  a: number,
  b: number,
  target: number,
) {
  const rest = 100 - fixedPct;
  if (rest <= 0) return null;
  const restTarget = (target * 100 - fixedPct * fixedCp) / rest;
  const split = pearson(a, b, restTarget);
  if (!split) return null;
  return { rest, restTarget, pctA: split.shareA * rest, pctB: split.shareB * rest, split };
}

const TARGET = 16;
const CONCENTRATE = 30;
const BRAN_FIXED = 10;

const f = (n: number, d = 2) => n.toFixed(d).replace(".", ",");

type Row = { name: string; pct: string; cp: string };

const num = (s: string) => {
  const n = Number(s.replace(",", "."));
  return Number.isFinite(n) && n >= 0 ? n : 0;
};

export function Tool() {
  const [rows, setRows] = useState<Row[]>([
    { name: "Porumb boabe", pct: "70", cp: String(protein("porumb")) },
    { name: "Șrot de soia", pct: "20", cp: String(protein("srotSoia")) },
    { name: "Tărâțe de grâu", pct: "10", cp: String(protein("tarate")) },
    { name: "", pct: "0", cp: "0" },
  ]);
  const [a, setA] = useState(String(protein("porumb")));
  const [b, setB] = useState(String(CONCENTRATE));
  const [target, setTarget] = useState(String(TARGET));

  const set = (i: number, key: keyof Row, value: string) =>
    setRows((rs) => rs.map((r, j) => (j === i ? { ...r, [key]: value } : r)));

  const parsed = rows.map((r) => ({ pct: num(r.pct), cp: num(r.cp) }));
  const total = parsed.reduce((s, r) => s + r.pct, 0);
  const split = pearson(num(a), num(b), num(target));
  const input = "mt-1 w-full rounded-md border border-border px-3 py-2";

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <p className="text-lg font-semibold">Proteina unui amestec, din procente</p>
      <div className="mt-3 space-y-3">
        {rows.map((r, i) => (
          <div key={i} className="grid grid-cols-[1fr_5rem_6rem] gap-2">
            <div>
              <label className="block text-sm" htmlFor={`rf-n-${i}`}>
                Ingredient {i + 1}
              </label>
              <input
                id={`rf-n-${i}`}
                type="text"
                value={r.name}
                onChange={(e) => set(i, "name", e.target.value)}
                className={input}
              />
            </div>
            <div>
              <label className="block text-sm" htmlFor={`rf-p-${i}`}>
                % din rețetă
              </label>
              <input
                id={`rf-p-${i}`}
                type="text"
                inputMode="decimal"
                value={r.pct}
                onChange={(e) => set(i, "pct", e.target.value)}
                className={input}
              />
            </div>
            <div>
              <label className="block text-sm" htmlFor={`rf-c-${i}`}>
                % proteină
              </label>
              <input
                id={`rf-c-${i}`}
                type="text"
                inputMode="decimal"
                value={r.cp}
                onChange={(e) => set(i, "cp", e.target.value)}
                className={input}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-lg">
        Proteina amestecului: <strong>{f(mixProtein(parsed))} %</strong>
      </p>
      <p className="text-sm text-muted-foreground">
        Total introdus: {f(total, 1)} %.
        {Math.abs(total - 100) > 0.05
          ? " Procentele nu dau 100; rezultatul este media ponderată a ceea ce ai introdus."
          : " La 100 kg de amestec, procentele sunt chiar kilogramele."}
      </p>

      <p className="mt-6 text-lg font-semibold">Proporția dintre două ingrediente</p>
      <div className="mt-3 grid grid-cols-3 gap-2">
        <div>
          <label className="block text-sm" htmlFor="rf-a">
            % proteină, ingredientul A
          </label>
          <input
            id="rf-a"
            type="text"
            inputMode="decimal"
            value={a}
            onChange={(e) => setA(e.target.value)}
            className={input}
          />
        </div>
        <div>
          <label className="block text-sm" htmlFor="rf-b">
            % proteină, ingredientul B
          </label>
          <input
            id="rf-b"
            type="text"
            inputMode="decimal"
            value={b}
            onChange={(e) => setB(e.target.value)}
            className={input}
          />
        </div>
        <div>
          <label className="block text-sm" htmlFor="rf-t">
            Țintă, % proteină
          </label>
          <input
            id="rf-t"
            type="text"
            inputMode="decimal"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            className={input}
          />
        </div>
      </div>
      {split ? (
        <p className="mt-4 text-lg">
          La 100 kg: <strong>{f(split.shareA * 100, 1)} kg</strong> din A și{" "}
          <strong>{f(split.shareB * 100, 1)} kg</strong> din B.
        </p>
      ) : (
        <p className="mt-4 text-muted-foreground">
          Ținta trebuie să fie între proteina lui A și proteina lui B; altfel nu există nicio
          proporție care să o atingă.
        </p>
      )}
    </div>
  );
}

export default function page(): GuideBody {
  const corn = protein("porumb");
  const soy = protein("srotSoia");
  const bran = protein("tarate");

  const e1 = pearson(corn, soy, TARGET)!;
  const e2 = pearson(corn, CONCENTRATE, TARGET)!;
  const e3 = pearsonWithFixed(BRAN_FIXED, bran, corn, soy, TARGET)!;

  // The recipes as they would be weighed: whole kilograms per 100 kg.
  const r1: [number, number] = [Math.round(e1.shareA * 100), Math.round(e1.shareB * 100)];
  const r2: [number, number] = [Math.round(e2.shareA * 100), Math.round(e2.shareB * 100)];
  const r3soy = Math.round(e3.pctB);
  const r3: [number, number, number] = [100 - BRAN_FIXED - r3soy, r3soy, BRAN_FIXED];
  const p1 = mixProtein([
    { pct: r1[0], cp: corn },
    { pct: r1[1], cp: soy },
  ]);
  const p2 = mixProtein([
    { pct: r2[0], cp: corn },
    { pct: r2[1], cp: CONCENTRATE },
  ]);
  const p3 = mixProtein([
    { pct: r3[0], cp: corn },
    { pct: r3[1], cp: soy },
    { pct: r3[2], cp: bran },
  ]);

  const feedRows: [string, keyof typeof FEEDS, string][] = [
    ["Porumb boabe", "porumb", "Maize grain, Europe"],
    ["Grâu boabe", "grau", "Wheat grain"],
    ["Tărâțe de grâu", "tarate", "Wheat bran"],
    ["Șrot de soia", "srotSoia", "Soybean meal, low protein, type 44-46"],
    ["Șrot de floarea-soarelui", "srotFloare", "Sunflower meal, solvent-extracted, non-dehulled"],
  ];

  return {
    intro: `Pătratul lui Pearson îți spune în ce proporție amesteci două ingrediente ca să ajungi la o proteină dată. Pentru ${TARGET} % proteină din porumb și șrot de soia rezultă ${f(e1.shareA * 100, 1)} kg de porumb și ${f(e1.shareB * 100, 1)} kg de șrot la 100 kg de amestec; calculul complet și calculatorul sunt mai jos.`,
    sections: [
      {
        h: "Metoda, în patru pași",
        p: "Metoda lucrează cu un singur nutrient, de obicei proteina brută, și cu două ingrediente: unul sub țintă (cereala) și unul peste țintă (șrotul sau concentratul). Dacă ținta nu este între cele două valori, nu există nicio proporție care să o atingă.",
        list: [
          "Scrii proteina primului ingredient în colțul din stânga sus al unui pătrat, proteina celui de-al doilea în stânga jos și ținta în mijloc.",
          "Scazi pe diagonală, fără să ții cont de semn: diferența dintre al doilea ingredient și țintă ajunge în dreapta sus, diferența dintre țintă și primul ingredient ajunge în dreapta jos.",
          "Numărul din dreapta sus reprezintă părțile din primul ingredient, cel din dreapta jos părțile din al doilea. Le aduni ca să afli totalul de părți.",
          "Împarți fiecare număr la total și înmulțești cu 100: ai procentele, adică kilogramele la 100 kg de amestec.",
        ],
        more: [
          "În spatele pătratului este o medie ponderată. Dacă x este cota ingredientului bogat, proteina amestecului este x × B + (1 − x) × A, iar din condiția ca ea să fie egală cu ținta T rezultă x = (T − A) / (B − A). Pătratul este doar un mod de a face această împărțire fără să scrii ecuația.",
        ],
      },
      {
        h: "Proteina ingredientelor: de unde vin cifrele",
        p: "Tabelele de compoziție dau proteina la substanța uscată, iar în sac ingredientul are și apă. Pentru rețetă contează proteina din produsul așa cum îl cântărești: proteina la substanța uscată înmulțită cu procentul de substanță uscată. La porumb, 9,4 % × 86,3 % = 8,11 %.",
        more: [
          "Valorile de mai jos sunt mediile din fișele Feedipedia, baza de date întreținută de INRAE, CIRAD, AFZ și FAO. Sunt medii pe multe probe: la porumbul european, fișa dă pentru proteină un interval de la 7,2 la 12,4 % din substanța uscată. Pentru un concentrat sau un furaj cumpărat la sac, valoarea corectă este cea de pe eticheta sacului, nu cea din tabel.",
        ],
        table: {
          caption: "Proteina brută a ingredientelor folosite în exemple",
          head: [
            "Ingredient",
            "Substanță uscată",
            "Proteină în substanța uscată",
            "Proteină în produsul ca atare",
            "Tabelul din fișa Feedipedia",
          ],
          rows: feedRows.map(([name, key, sheet]) => [
            name,
            `${f(FEEDS[key].dm, 1)} %`,
            `${f(FEEDS[key].cpDm, 1)} %`,
            `${f(protein(key))} %`,
            sheet,
          ]),
          note: "Primele două coloane sunt citite din Feedipedia; a treia este produsul lor, rotunjit la două zecimale.",
        },
      },
      {
        h: `Exemplul 1: porumb și șrot de soia, țintă ${TARGET} %`,
        p: `Porumbul are ${f(corn)} % proteină, șrotul de soia ${f(soy)} %. Pe diagonală: ${f(soy)} − ${TARGET} = ${f(e1.partsA)} părți de porumb și ${TARGET} − ${f(corn)} = ${f(e1.partsB)} părți de șrot, în total ${f(e1.total)} părți.`,
        more: [
          `Porumb: ${f(e1.partsA)} / ${f(e1.total)} = ${f(e1.shareA * 100, 1)} %. Șrot de soia: ${f(e1.partsB)} / ${f(e1.total)} = ${f(e1.shareB * 100, 1)} %. Rotunjit la kilograme întregi, ${r1[0]} kg de porumb și ${r1[1]} kg de șrot la 100 kg dau ${f(p1)} % proteină.`,
        ],
      },
      {
        h: `Exemplul 2: porumb și concentrat proteic de ${CONCENTRATE} %`,
        p: `Concentratul proteic se cumpără la sac, iar proteina lui este cea declarată pe etichetă; aici exemplul presupune un concentrat cu ${CONCENTRATE} % proteină brută. Pe diagonală: ${CONCENTRATE} − ${TARGET} = ${f(e2.partsA)} părți de porumb și ${TARGET} − ${f(corn)} = ${f(e2.partsB)} părți de concentrat, în total ${f(e2.total)}.`,
        more: [
          `Rezultă ${f(e2.shareA * 100, 1)} % porumb și ${f(e2.shareB * 100, 1)} % concentrat. La ${r2[0]} kg de porumb și ${r2[1]} kg de concentrat, amestecul are ${f(p2)} % proteină. Comparat cu exemplul 1, îți trebuie mai mult concentrat decât șrot pentru aceeași țintă, pentru că are mai puțină proteină pe kilogram.`,
          "Un concentrat este, în termenii Regulamentului (CE) nr. 767/2009, un furaj complementar: eticheta lui trebuie să aibă instrucțiuni de folosire (articolul 17), iar când conține aditivi peste nivelurile admise în furajele complete, și cantitatea maximă pe animal sau pe rație (anexa II punctul 4). Dacă pătratul îți dă o cotă mai mare decât cea de pe sac, rămâi la cea de pe sac și completezi proteina din altă sursă.",
        ],
      },
      {
        h: "Exemplul 3: trei ingrediente, cu tărâțe în cotă fixă",
        p: `Pătratul are doar două colțuri, așa că al treilea ingredient se fixează dinainte. Să zicem că vrei ${BRAN_FIXED} % tărâțe de grâu (${f(bran)} % proteină) într-un amestec de ${TARGET} %. Tărâțele aduc ${BRAN_FIXED} × ${f(bran)} / 100 = ${f((BRAN_FIXED * bran) / 100, 3)} puncte de proteină. Restul de ${e3.rest} % trebuie să aducă diferența până la ${TARGET}, deci să aibă (${TARGET} − ${f((BRAN_FIXED * bran) / 100, 3)}) / ${f(e3.rest / 100, 2)} = ${f(e3.restTarget)} % proteină.`,
        more: [
          `Acum faci pătratul pentru porumb și șrot cu ținta ${f(e3.restTarget)} %: ${f(e3.split.shareA * 100, 1)} % porumb și ${f(e3.split.shareB * 100, 1)} % șrot din partea rămasă. Înmulțite cu ${f(e3.rest / 100, 2)}, înseamnă ${f(e3.pctA, 1)} kg de porumb și ${f(e3.pctB, 1)} kg de șrot la 100 kg, plus cele ${BRAN_FIXED} kg de tărâțe.`,
          `Rotunjit: ${r3[0]} kg porumb, ${r3[1]} kg șrot de soia, ${r3[2]} kg tărâțe, cu ${f(p3)} % proteină. Tărâțele au aproape proteina țintei, așa că schimbă puțin proporția dintre porumb și șrot față de exemplul 1.`,
        ],
      },
      {
        h: "Verificarea: proteina amestecului din procente",
        p: "Orice rețetă, cu oricâte ingrediente, se verifică la fel: înmulțești procentul fiecărui ingredient cu proteina lui, aduni și împarți la 100. Calculatorul de sus face exact această adunare.",
        table: {
          caption: "Cele trei rețete rotunjite, verificate rând cu rând",
          head: ["Rețetă la 100 kg", "Calcul", "Proteină brută"],
          rows: [
            [
              `${r1[0]} kg porumb + ${r1[1]} kg șrot de soia`,
              `(${r1[0]} × ${f(corn)} + ${r1[1]} × ${f(soy)}) / 100`,
              `${f(p1)} %`,
            ],
            [
              `${r2[0]} kg porumb + ${r2[1]} kg concentrat ${CONCENTRATE} %`,
              `(${r2[0]} × ${f(corn)} + ${r2[1]} × ${CONCENTRATE}) / 100`,
              `${f(p2)} %`,
            ],
            [
              `${r3[0]} kg porumb + ${r3[1]} kg șrot + ${r3[2]} kg tărâțe`,
              `(${r3[0]} × ${f(corn)} + ${r3[1]} × ${f(soy)} + ${r3[2]} × ${f(bran)}) / 100`,
              `${f(p3)} %`,
            ],
          ],
          note: "Calculat în codul paginii din valorile tabelului de compoziție; funcțiile sunt verificate prin test.",
        },
      },
      {
        h: "Ce nu îți spune metoda",
        p: "Pătratul lui Pearson echilibrează un singur număr. O rețetă care iese bine la proteină brută poate fi greșită la tot restul.",
        list: [
          "Nu calculează calciul, fosforul, sarea sau vitaminele; fiecare trebuie verificat separat, cu aceeași medie ponderată.",
          "Nu ține cont de aminoacizi. În fișele Feedipedia, lizina reprezintă 3,1 % din proteina porumbului și 6,2 % din proteina șrotului de soia: două amestecuri cu aceeași proteină brută pot avea cantități diferite de lizină.",
          "Nu spune nimic despre energie sau fibră, care se schimbă și ele când muți proporția.",
          "Pleacă de la medii. Porumbul din hambar poate fi peste sau sub media din tabel, iar rezultatul se mută odată cu el.",
          "Nu înlocuiește instrucțiunile de pe sacul unui concentrat sau premix.",
        ],
        more: [
          "Pentru găinile ouătoare, unde calciul contează la fel de mult ca proteina, calculul complet este în pagina cu rețeta pentru ouătoare.",
        ],
      },
    ],
    faqs: [
      {
        q: `Cât șrot de soia pun la 100 kg de porumb ca să ajung la ${TARGET} % proteină?`,
        a: `Proporția este ${f(e1.shareA * 100, 1)} % porumb și ${f(e1.shareB * 100, 1)} % șrot în amestecul final. La 100 kg de porumb asta înseamnă ${f((100 * e1.shareB) / e1.shareA, 1)} kg de șrot de soia, cu valorile medii din Feedipedia (${f(corn)} % și ${f(soy)} % proteină).`,
      },
      {
        q: "Pot folosi pătratul lui Pearson cu trei sau patru ingrediente?",
        a: "Direct, nu. Fixezi dinainte cotele ingredientelor suplimentare, calculezi câtă proteină trebuie să aibă restul și faci pătratul pentru cele două ingrediente rămase, ca în exemplul cu tărâțe. Sau grupezi cerealele într-un amestec cu proporție fixă și îl tratezi ca pe un singur ingredient.",
      },
      {
        q: "De ce nu iese calculul dacă ținta este 8 % sau 45 %?",
        a: "Pentru că un amestec nu poate avea mai puțină proteină decât ingredientul cel mai sărac și nici mai multă decât cel mai bogat. Ținta trebuie să fie între cele două valori.",
      },
      {
        q: "Folosesc proteina la substanța uscată sau cea din produsul ca atare?",
        a: "Cea din produsul ca atare, pentru că pe cântar pui produsul cu tot cu apă. Etichetele sacilor declară deja valorile raportate la greutatea furajului; valorile din tabelele de compoziție trebuie înmulțite cu procentul de substanță uscată.",
      },
    ],
    sources: [
      {
        label: "Feedipedia – Maize grain (tabelul „Maize grain, Europe”)",
        href: "https://www.feedipedia.org/node/556",
        note: "substanță uscată, proteină brută, intervalul minim–maxim și lizina",
      },
      {
        label: "Feedipedia – Soybean meal (tabelul „low protein, type 44-46 and similar”)",
        href: "https://www.feedipedia.org/node/674",
      },
      {
        label: "Feedipedia – Wheat bran",
        href: "https://www.feedipedia.org/node/726",
      },
      {
        label: "Feedipedia – Wheat grain",
        href: "https://www.feedipedia.org/node/223",
      },
      {
        label: "Feedipedia – Sunflower meal (tabelul „solvent-extracted, non-dehulled”)",
        href: "https://www.feedipedia.org/node/732",
      },
      {
        label: "Regulamentul (CE) nr. 767/2009, articolul 17 și anexa II punctele 1 și 4",
        href: "https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:02009R0767-20181226",
        note: "versiunea consolidată din 26.12.2018: instrucțiunile de folosire și raportarea valorilor declarate la greutatea furajului",
      },
      {
        label: "Calcul propriu",
        note: "formulele din secțiunea «Metoda, în patru pași», verificate prin testul paginii",
      },
    ],
    related: [
      {
        to: "/reteta-furaj-gaini-ouatoare",
        label: "Rețetă de furaj pentru găini ouătoare, calculată",
      },
      { to: "/furaj-combinat", label: "Furaj combinat la sac de 30 kg" },
      { to: "/porumb-boabe", label: "Porumb boabe" },
      { to: "/tarate", label: "Tărâțe de grâu" },
      { to: "/eticheta-furaj-cum-o-citesti", label: "Cum citești eticheta unui sac de furaj" },
      { to: "/calculator-furaje", label: "Calculator de furaje: cât îți trebuie pe lună" },
      { to: "/ghiduri", label: "Toate ghidurile" },
    ],
  };
}
