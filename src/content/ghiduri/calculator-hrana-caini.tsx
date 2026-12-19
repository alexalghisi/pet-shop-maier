import { useState } from "react";
import type { GuideBody, GuideMeta } from "@/lib/guides";

export const meta: GuideMeta = {
  title: "Calculator hrană câini: grame pe zi după greutate",
  description:
    "Introduci greutatea câinelui, activitatea și caloriile de pe sac și afli gramele de hrană uscată pe zi, câte zile ține un sac de 20 kg și costul pe zi.",
  label: "Calculator hrană câini: grame pe zi",
  blurb:
    "Greutate, activitate și kcal/kg de pe sac: grame pe zi, zile pe sac și cost pe zi la prețul tău.",
  cluster: "caini",
  published: "2026-12-18",
  verified: "2026-12-19",
  linkedFrom: ["/hrana-caini", "/cum-alegi-hrana-caini"],
};

/**
 * kcal of metabolisable energy per kg of metabolic weight (kg^0.75) per day.
 * FEDIAF Nutritional Guidelines 2025, annex 7.2.4.1, tables VII-6 (age) and VII-7 (activity).
 * 130 is also the constant of the site's own /calculator-furaje.
 */
export const LEVELS = [
  { id: "predispus", k: 90 },
  { id: "putin-activ", k: 95 },
  { id: "moderat", k: 110 },
  { id: "moderat-intens", k: 125 },
  { id: "tanar", k: 130 },
  { id: "lucru", k: 150 },
] as const;
export type LevelId = (typeof LEVELS)[number]["id"];

/** Energy density used by the site's /calculator-furaje: 3.6 kcal per gram. */
export const SITE_KCAL_PER_KG = 3600;
export const SITE_K = 130;
export const SACK_KG = 20;

/** Daily energy, kcal: k × kg^0.75. */
export const dailyKcal = (kg: number, k: number) => k * Math.pow(kg, 0.75);

/** Grams of food per day at `kcalPerKg` kilocalories per kilogram of food. */
export const gramsPerDay = (kg: number, k: number, kcalPerKg: number) =>
  (dailyKcal(kg, k) / kcalPerKg) * 1000;

/** Whole days a sack lasts. */
export const daysPerSack = (grams: number, sackKg = SACK_KG) => Math.floor((sackKg * 1000) / grams);

/** Cost per day, in the currency of `sackPrice`. */
export const costPerDay = (grams: number, sackPrice: number, sackKg = SACK_KG) =>
  (grams / (sackKg * 1000)) * sackPrice;

const TABLE_WEIGHTS = [5, 10, 15, 20, 25, 30, 40, 50, 60];
const round5 = (n: number) => Math.round(n / 5) * 5;
const int = (n: number) => String(Math.round(n));
const lei = (n: number) => n.toFixed(2).replace(".", ",");

function levelLabel(id: LevelId): string {
  switch (id) {
    case "predispus":
      return "Predispus la îngrășare (90)";
    case "putin-activ":
      return "Puțin activ, sub 1 oră pe zi, sau peste 7 ani (95)";
    case "moderat":
      return "Moderat activ, 1–3 ore pe zi, mișcare ușoară (110)";
    case "moderat-intens":
      return "Moderat activ, 1–3 ore pe zi, mișcare intensă (125)";
    case "tanar":
      return "Adult tânăr, 1–2 ani; formula calculatorului de furaje (130)";
    case "lucru":
      return "Câine de lucru, 3–6 ore pe zi (150)";
  }
}

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

export function Tool() {
  const [kg, setKg] = useState("20");
  const [level, setLevel] = useState<LevelId>("moderat");
  const [kcal, setKcal] = useState(String(SITE_KCAL_PER_KG));
  const [sackKg, setSackKg] = useState(String(SACK_KG));
  const [price, setPrice] = useState("");

  const num = (s: string) => Number(s.replace(",", "."));
  const w = num(kg);
  const e = num(kcal);
  const sk = num(sackKg);
  const pr = num(price);
  const k = LEVELS.find((l) => l.id === level)!.k;
  const valid = w >= 1 && w <= 100 && e >= 2000 && e <= 6000;
  const grams = valid ? gramsPerDay(clamp(w, 1, 100), k, e) : 0;
  const sackOk = sk > 0 && sk <= 50;
  const field = "mt-2 w-full rounded-md border border-border bg-card px-3 py-2";

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block font-semibold" htmlFor="caine-kg">
            Greutatea câinelui (kg)
          </label>
          <input
            id="caine-kg"
            type="number"
            inputMode="decimal"
            min={1}
            max={100}
            step="0.5"
            value={kg}
            onChange={(ev) => setKg(ev.target.value)}
            className={field}
          />
        </div>
        <div>
          <label className="block font-semibold" htmlFor="caine-activitate">
            Vârstă și activitate (kcal pe kg^0,75)
          </label>
          <select
            id="caine-activitate"
            value={level}
            onChange={(ev) => setLevel(ev.target.value as LevelId)}
            className={field}
          >
            {LEVELS.map((l) => (
              <option key={l.id} value={l.id}>
                {levelLabel(l.id)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block font-semibold" htmlFor="caine-kcal">
            Energia hranei, de pe sac (kcal/kg)
          </label>
          <input
            id="caine-kcal"
            type="number"
            inputMode="numeric"
            min={2000}
            max={6000}
            step="10"
            value={kcal}
            onChange={(ev) => setKcal(ev.target.value)}
            className={field}
          />
        </div>
        <div>
          <label className="block font-semibold" htmlFor="caine-sac">
            Greutatea sacului (kg)
          </label>
          <input
            id="caine-sac"
            type="number"
            inputMode="decimal"
            min={1}
            max={50}
            step="0.5"
            value={sackKg}
            onChange={(ev) => setSackKg(ev.target.value)}
            className={field}
          />
        </div>
        <div>
          <label className="block font-semibold" htmlFor="caine-pret">
            Prețul sacului (lei, opțional)
          </label>
          <input
            id="caine-pret"
            type="number"
            inputMode="decimal"
            min={0}
            step="1"
            value={price}
            onChange={(ev) => setPrice(ev.target.value)}
            className={field}
          />
        </div>
      </div>
      {valid ? (
        <dl className="mt-6 space-y-3" aria-live="polite">
          <div>
            <dt className="text-sm text-muted-foreground">Energie pe zi</dt>
            <dd className="font-semibold">{int(dailyKcal(w, k))} kcal</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Hrană uscată pe zi</dt>
            <dd className="text-lg font-semibold text-primary">{int(grams)} g</dd>
          </div>
          {sackOk && (
            <div>
              <dt className="text-sm text-muted-foreground">
                Un sac de {String(sk).replace(".", ",")} kg ține
              </dt>
              <dd className="font-semibold">{daysPerSack(grams, sk)} zile</dd>
            </div>
          )}
          {sackOk && pr > 0 && (
            <div>
              <dt className="text-sm text-muted-foreground">Cost pe zi, la prețul introdus</dt>
              <dd className="font-semibold">{lei(costPerDay(grams, pr, sk))} lei</dd>
            </div>
          )}
        </dl>
      ) : (
        <p className="mt-6 text-muted-foreground">
          Introdu o greutate între 1 și 100 kg și o valoare a energiei între 2000 și 6000 kcal/kg.
        </p>
      )}
      <p className="mt-4 text-sm text-muted-foreground">
        Pentru câini adulți sănătoși. Rezultatul este un punct de plecare: se corectează după
        greutatea și forma câinelui.
      </p>
    </div>
  );
}

export default function page(): GuideBody {
  const g20site = gramsPerDay(20, SITE_K, SITE_KCAL_PER_KG);
  const g20mod = gramsPerDay(20, 110, SITE_KCAL_PER_KG);
  const g20low = gramsPerDay(20, 95, SITE_KCAL_PER_KG);
  const g10mod = gramsPerDay(10, 110, SITE_KCAL_PER_KG);
  const g40mod = gramsPerDay(40, 110, SITE_KCAL_PER_KG);
  const g20at3400 = gramsPerDay(20, 110, 3400);
  const g20at4000 = gramsPerDay(20, 110, 4000);
  const perKg5 = gramsPerDay(5, 110, SITE_KCAL_PER_KG) / 5;
  const perKg40 = g40mod / 40;

  return {
    intro: `Un câine adult de 20 kg, moderat activ, are nevoie de aproximativ ${int(dailyKcal(20, 110))} kcal pe zi, adică în jur de ${int(g20mod)} g dintr-o hrană uscată cu 3600 kcal/kg. Calculatorul de mai jos face socoteala pentru greutatea câinelui tău și pentru caloriile scrise pe sacul tău.`,
    sections: [
      {
        h: "Cum se calculează gramele pe zi",
        p: "Energia de care are nevoie un câine nu crește direct proporțional cu greutatea, ci cu greutatea ridicată la puterea 0,75, numită greutate metabolică. Ghidul nutrițional FEDIAF (ediția 2025, anexa 7.2) folosește această formă: kcal pe zi = coeficient × kg^0,75, unde coeficientul depinde de vârstă și de activitate.",
        more: [
          `Gramele rezultă împărțind energia la densitatea energetică a hranei: grame pe zi = kcal pe zi ÷ kcal/kg × 1000. Pentru 20 kg și coeficientul 110: 20^0,75 = ${Math.pow(20, 0.75).toFixed(2).replace(".", ",")}, deci ${int(dailyKcal(20, 110))} kcal; la 3600 kcal/kg ies ${int(g20mod)} g pe zi.`,
          `Calculatorul de furaje al site-ului folosește coeficientul 130 și 3,6 kcal pe gram, ceea ce dă ${int(g20site)} g pentru același câine. În tabelul FEDIAF pe vârste, 130 este valoarea pentru adulții tineri, de 1–2 ani; pentru 3–7 ani ghidul dă 110 (cu interval 95–130), iar peste 7 ani 95 (80–120). De aceea aici poți alege coeficientul.`,
          `Din cauza exponentului, un câine mic mănâncă mai mult pe kilogram de greutate decât unul mare: la coeficientul 110, un câine de 5 kg primește ${int(perKg5)} g de hrană pentru fiecare kilogram al lui, iar unul de 40 kg doar ${int(perKg40)} g.`,
        ],
      },
      {
        h: "Coeficienții după vârstă și activitate",
        p: "Valorile din lista calculatorului sunt cele din tabelele VII-6 și VII-7 ale ghidului FEDIAF, în kcal de energie metabolizabilă pe kg^0,75 pe zi.",
        list: [
          "90 sau mai puțin: adulți predispuși la îngrășare;",
          "95: activitate redusă, sub o oră pe zi (de exemplu plimbare în lesă); aceeași valoare apare pentru câinii de peste 7 ani;",
          "110: activitate moderată, 1–3 ore pe zi, cu mișcare ușoară; este și valoarea pentru vârsta de 3–7 ani;",
          "125: activitate moderată, 1–3 ore pe zi, cu mișcare intensă;",
          "130: adulți tineri, de 1–2 ani (interval 125–140);",
          "150–175: activitate mare, 3–6 ore pe zi, cum au câinii de lucru de la oi; calculatorul folosește capătul de jos, 150.",
        ],
      },
      {
        h: "Rasă, frig și categorii necuprinse",
        p: "Ghidul notează și diferențe de rasă: pentru Dogul german dă 200, iar pentru Terra Nova 105. Tot acolo scrie că un câine ținut afară iarna poate avea nevoie de cu 10 până la 90% mai multe calorii decât vara.",
        more: [
          "Calculul este pentru câini adulți. Pentru pui, femele gestante și femele care alăptează ghidul are tabele separate, care nu sunt cuprinse aici; la pui subliniază că nu se hrănesc la discreție.",
        ],
      },
      {
        h: "Tabel pentru 5–60 kg",
        p: "Tabelul arată energia și gramele pe zi pentru trei coeficienți, la o hrană cu 3600 kcal/kg (valoarea calculatorului de furaje al site-ului). Dacă pe sacul tău scrie altă valoare, folosește calculatorul de sus.",
        table: {
          caption: "Hrană uscată pe zi, la 3600 kcal/kg",
          head: [
            "Greutate",
            "kcal la 95",
            "g la 95",
            "kcal la 110",
            "g la 110",
            "kcal la 130",
            "g la 130",
          ],
          rows: TABLE_WEIGHTS.map((kg) => [
            `${kg} kg`,
            int(dailyKcal(kg, 95)),
            `${round5(gramsPerDay(kg, 95, SITE_KCAL_PER_KG))} g`,
            int(dailyKcal(kg, 110)),
            `${round5(gramsPerDay(kg, 110, SITE_KCAL_PER_KG))} g`,
            int(dailyKcal(kg, 130)),
            `${round5(gramsPerDay(kg, 130, SITE_KCAL_PER_KG))} g`,
          ]),
          note: "Calculat: coeficient × kg^0,75, împărțit la 3,6 kcal/g; gramele sunt rotunjite la 5 g. Coeficienții 95, 110 și 130 sunt din tabelele VII-6 și VII-7 ale ghidului FEDIAF 2025.",
        },
      },
      {
        h: "De ce diferă rezultatul de tabelul de pe sac",
        p: "Tabelul de pe sac este făcut de producător pentru hrana lui. Ghidul FEDIAF spune că instrucțiunile de hrănire trebuie să indice cantitățile zilnice și că anexa lui 7.2 poate fi baza calculului, dar nu impune un coeficient anume. Diferențele vin din trei locuri.",
        list: [
          `Densitatea energetică. Aceeași nevoie de ${int(dailyKcal(20, 110))} kcal înseamnă ${int(g20at3400)} g dintr-o hrană cu 3400 kcal/kg și ${int(g20at4000)} g dintr-una cu 4000 kcal/kg. Citește valoarea de pe sacul tău, nu presupune.`,
          `Coeficientul ales. Între 95 și 130, la același câine de 20 kg, diferența este de la ${int(g20low)} g la ${int(g20site)} g pe zi. Dacă pe sac nu scrie ce nivel de activitate s-a presupus, nu ai cum să știi ce coeficient stă în spatele tabelului.`,
          "Treptele de greutate. Un tabel tipărit care grupează greutățile în trepte dă un interval de grame pentru fiecare treaptă; formula dă o singură cifră pentru o greutate exactă.",
        ],
      },
      {
        h: "Cât de mult poate greși formula",
        p: "Ghidul avertizează că recomandările de energie pentru întreținere pot supraestima nevoia reală cu 10 până la 60%, fiindcă includ o activitate pe care mulți câini de casă nu o au, și sugerează să pornești de la o valoare mai mică și să adaugi dacă este nevoie.",
      },
      {
        h: "Cum corectezi porția după câine",
        p: "FEDIAF numește aceste cifre puncte de plecare: stăpânul adaptează cantitatea când câinele tinde să slăbească sau să se îngrașe. Ținta dată de ghid este un scor al condiției corporale de 4–5 pe scara cu 9 trepte. Treapta 5, cea ideală, este descrisă cam așa: coastele nu se văd, dar se simt ușor sub un strat subțire de grăsime, iar privit de sus câinele are talie.",
        more: [
          "Cântărește porția cu un cântar de bucătărie, nu cu cana: gramele din calcul sunt grame, iar volumul diferă de la o hrană la alta. Cântărește și câinele o dată la câteva săptămâni și schimbă porția în pași mici.",
          "Recompensele și resturile de la masă au și ele calorii, pe care calculul nu le vede. Dacă le dai zilnic, scade porția de bază.",
          "Un câine care slăbește sau se îngrașă deși porția este corectă, ori unul cu o boală cunoscută, are nevoie de consult veterinar, nu de alt coeficient.",
        ],
      },
      {
        h: "Zile pe sac și cost pe zi",
        p: `Un sac de 20 kg are 20 000 g. La ${int(g20mod)} g pe zi ține ${daysPerSack(g20mod)} zile; la ${int(g10mod)} g, cât primește un câine de 10 kg cu același coeficient, ține ${daysPerSack(g10mod)} zile. Calculatorul rotunjește în jos la zile întregi.`,
        more: [
          "Costul pe zi este prețul sacului împărțit la numărul de grame din sac și înmulțit cu porția. Pagina nu afișează prețuri de hrană pentru câini: introduci prețul pe care l-ai plătit sau pe care îl afli întrebând pe WhatsApp, iar calculatorul îl transformă în lei pe zi.",
          "Comparația corectă între două hrane se face pe costul pe zi, nu pe prețul sacului: o hrană cu mai multe calorii pe kilogram se dă în porție mai mică.",
        ],
      },
    ],
    faqs: [
      {
        q: "Câte grame de hrană uscată mănâncă un câine de 10 kg?",
        a: `La coeficientul 110 (adult moderat activ) și o hrană cu 3600 kcal/kg, aproximativ ${int(g10mod)} g pe zi, adică ${int(dailyKcal(10, 110))} kcal. Pentru un câine puțin activ, cu coeficientul 95, ies în jur de ${int(gramsPerDay(10, 95, SITE_KCAL_PER_KG))} g.`,
      },
      {
        q: "Cât ține un sac de 20 kg la un câine de 20 kg?",
        a: `La ${int(g20mod)} g pe zi (coeficient 110, 3600 kcal/kg), ${daysPerSack(g20mod)} zile. Cu formula calculatorului de furaje (coeficient 130), porția este de ${int(g20site)} g și sacul ține ${daysPerSack(g20site)} zile.`,
      },
      {
        q: "Unde găsesc kcal/kg pe sac?",
        a: "Caută pe ambalaj „energie metabolizabilă”, exprimată în kcal/kg sau în kcal/100 g (pe a doua o înmulțești cu 10). Dacă producătorul nu a trecut-o, o poți estima din procentele de pe etichetă, cu metoda din ghidul despre calorii și carbohidrați.",
      },
      {
        q: "De ce îmi dă calculatorul mai puțin decât scrie pe sac?",
        a: "Cel mai des pentru că ai ales un coeficient mai mic decât cel presupus de producător sau pentru că intervalul de pe sac acoperă mai multe greutăți. Ghidul FEDIAF notează că recomandările pot supraestima nevoia cu 10–60%; urmărește greutatea câinelui și corectează.",
      },
      {
        q: "Pot folosi calculatorul pentru un pui?",
        a: "Nu. Coeficienții sunt pentru câini adulți; pentru creștere, gestație și lactație ghidul FEDIAF are tabele separate, iar porția unui pui se stabilește cu tabelul producătorului și cu medicul veterinar.",
      },
    ],
    sources: [
      {
        label:
          "FEDIAF, Nutritional Guidelines for Complete and Complementary Pet Food for Cats and Dogs, ediția septembrie 2025: secțiunea 3.1.6 și anexa 7.2 (7.2.3 și 7.2.4.1, tabelele VII-6 și VII-7)",
        href: "https://europeanpetfood.org/wp-content/uploads/2025/09/FEDIAF-Nutritional-Guidelines_2025-ONLINE.pdf",
        note: "document în limba engleză",
      },
      {
        label: "Formula 130 × kg^0,75 și densitatea de 3,6 kcal/g",
        note: "constantele calculatorului de furaje al site-ului, pagina /calculator-furaje",
      },
      {
        label: "Calcul propriu",
        note: "gramele, zilele pe sac și costul pe zi, verificate prin test",
      },
    ],
    related: [
      { to: "/hrana-caini", label: "Hrană pentru câini" },
      { to: "/cum-alegi-hrana-caini", label: "Cum alegi hrana pentru câini" },
      {
        to: "/calorii-carbohidrati-hrana-uscata",
        label: "Calorii și carbohidrați în hrana uscată",
      },
      { to: "/alimente-toxice-caini-doze", label: "Alimente toxice pentru câini: doze" },
      { to: "/calculator-furaje", label: "Calculator de furaje" },
      { to: "/ghiduri", label: "Toate ghidurile" },
    ],
  };
}
