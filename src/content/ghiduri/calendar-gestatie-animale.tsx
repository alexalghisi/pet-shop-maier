import { useState } from "react";
import type { GuideBody, GuideMeta } from "@/lib/guides";

export const meta: GuideMeta = {
  title: "Calendar de gestație: iepuri, scroafe, capre, oi, vaci",
  description:
    "Alegi specia și data montei și afli data probabilă a fătării, intervalul în care poate cădea și datele de pregătire, după duratele din MSD Veterinary Manual și FAO.",
  label: "Calendar de gestație pentru animale",
  blurb: "Specie și data montei: data probabilă a fătării, intervalul și datele de pregătire.",
  cluster: "calculatoare",
  published: "2026-12-18",
  verified: "2026-12-19",
  linkedFrom: ["/hrana-iepuri", "/hrana-animale"],
};

export type SpeciesId = "iepure" | "scroafa" | "capra" | "oaie" | "vaca";
export type StepId =
  | "palpare"
  | "cuibar"
  | "calduri"
  | "ecografie"
  | "test"
  | "numarare"
  | "vaccinare"
  | "furajare"
  | "intarcare";

/** A preparation step, in days after mating: [first day, last day]. */
export type Step = { id: StepId; days: [number, number] };
export type Gestation = {
  id: SpeciesId;
  /** Days from mating to the expected birth. */
  days: number;
  /** Earliest and latest day given by the sources. */
  range: [number, number];
  steps: Step[];
};

/**
 * Durations and checkpoints, each read from the source named in the page's "Surse":
 * - rabbit: 31 d (MSD table "Approximate Gestation Periods"); kindling 30–32 d after mating
 *   and pregnancy check at 10 d (FAO, Farm structures, ch. 10); palpation between day 10 and 14,
 *   kindling preparations from day 27–28 (FAO, The Rabbit, 1997);
 * - sow: 114 d (MSD table); 115–116 ± 1 d from first service, return to oestrus watched at
 *   18–24 d, ultrasound at 26–30 d (MSD, Breeding Management of Pigs);
 * - goat: 150 d (MSD table and MSD, Breeding and Parturition of Goats); test from day 30,
 *   counting fetuses at 40–70 d, vaccination 4–6 weeks before kidding;
 * - ewe: 147 d on average (MSD, Breeding, Parturition ... of Sheep), 150 d in the MSD table;
 *   test from day 30, counting at 40–70 d, feeding raised in the last third of pregnancy;
 * - cow: 279 d mean for Holstein-Friesian, 260–300 d as mean ± 3 SD (MSD, Prolonged
 *   Gestation in Cattle and Sheep); dry period of 6–8 weeks (MSD, Animal and Herd
 *   Productivity in Dairy Cattle).
 */
export const gestations = (): Gestation[] => [
  {
    id: "iepure",
    days: 31,
    range: [30, 32],
    steps: [
      { id: "palpare", days: [10, 14] },
      { id: "cuibar", days: [27, 28] },
    ],
  },
  {
    id: "scroafa",
    days: 114,
    range: [114, 117],
    steps: [
      { id: "calduri", days: [18, 24] },
      { id: "ecografie", days: [26, 30] },
    ],
  },
  {
    id: "capra",
    days: 150,
    range: [150, 150],
    steps: [
      { id: "test", days: [30, 30] },
      { id: "numarare", days: [40, 70] },
      { id: "vaccinare", days: [150 - 6 * 7, 150 - 4 * 7] },
    ],
  },
  {
    id: "oaie",
    days: 147,
    range: [147, 150],
    steps: [
      { id: "test", days: [30, 30] },
      { id: "numarare", days: [40, 70] },
      { id: "furajare", days: [(147 * 2) / 3, 147] },
    ],
  },
  {
    id: "vaca",
    days: 279,
    range: [260, 300],
    steps: [{ id: "intarcare", days: [279 - 8 * 7, 279 - 6 * 7] }],
  },
];

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** True for a real calendar date written YYYY-MM-DD. */
export function isIsoDate(iso: string): boolean {
  const m = ISO_DATE.exec(iso);
  if (!m) return false;
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  return d.toISOString().slice(0, 10) === iso;
}

/** Calendar date `n` days after `iso` (YYYY-MM-DD), computed in UTC so no time zone moves it. */
export function addDays(iso: string, n: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y!, m! - 1, d! + n)).toISOString().slice(0, 10);
}

export type Plan = {
  due: string;
  earliest: string;
  latest: string;
  steps: { id: StepId; from: string; to: string }[];
};

/** Expected birth, its interval and the preparation dates for a mating on `mating`. */
export function plan(species: SpeciesId, mating: string): Plan | undefined {
  const g = gestations().find((x) => x.id === species);
  if (!g || !isIsoDate(mating)) return undefined;
  return {
    due: addDays(mating, g.days),
    earliest: addDays(mating, g.range[0]),
    latest: addDays(mating, g.range[1]),
    steps: g.steps.map((s) => ({
      id: s.id,
      from: addDays(mating, s.days[0]),
      to: addDays(mating, s.days[1]),
    })),
  };
}

const MONTHS = [
  "ianuarie",
  "februarie",
  "martie",
  "aprilie",
  "mai",
  "iunie",
  "iulie",
  "august",
  "septembrie",
  "octombrie",
  "noiembrie",
  "decembrie",
];

/** "2027-02-01" → "1 februarie 2027". */
export function formatDay(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m! - 1]} ${y}`;
}

const formatSpan = (from: string, to: string) =>
  from === to ? formatDay(from) : `${formatDay(from)} – ${formatDay(to)}`;

function speciesName(id: SpeciesId): string {
  switch (id) {
    case "iepure":
      return "Iepuroaică";
    case "scroafa":
      return "Scroafă";
    case "capra":
      return "Capră";
    case "oaie":
      return "Oaie";
    case "vaca":
      return "Vacă";
  }
}

function stepName(id: StepId): string {
  switch (id) {
    case "palpare":
      return "Palparea pentru gestație (ziua 10–14)";
    case "cuibar":
      return "Cuibar, așternut curat, supraveghere (din ziua 27–28)";
    case "calduri":
      return "Urmărești dacă revine în călduri (ziua 18–24)";
    case "ecografie":
      return "Ecografie de gestație (ziua 26–30)";
    case "test":
      return "Test de gestație sau ecografie (din ziua 30)";
    case "numarare":
      return "Numărarea fetușilor la ecografie (ziua 40–70)";
    case "vaccinare":
      return "Vaccinarea dinaintea fătării, cu medicul veterinar (cu 6–4 săptămâni înainte)";
    case "furajare":
      return "Ultima treime a gestației: rație îmbunătățită treptat";
    case "intarcare":
      return "Înțărcarea vacii de lapte (cu 8–6 săptămâni înainte de fătare)";
  }
}

const daysLabel = (g: Gestation) =>
  g.range[0] === g.range[1] ? `${g.days}` : `${g.days} (${g.range[0]}–${g.range[1]})`;

export function Tool() {
  const [species, setSpecies] = useState<SpeciesId>("iepure");
  const [mating, setMating] = useState("");
  const p = plan(species, mating);
  const field = "mt-2 w-full rounded-md border border-border bg-card px-3 py-2";

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block font-semibold" htmlFor="gestatie-specie">
            Specia
          </label>
          <select
            id="gestatie-specie"
            value={species}
            onChange={(e) => setSpecies(e.target.value as SpeciesId)}
            className={field}
          >
            {gestations().map((g) => (
              <option key={g.id} value={g.id}>
                {speciesName(g.id)} – {daysLabel(g)} zile
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block font-semibold" htmlFor="gestatie-data">
            Data montei
          </label>
          <input
            id="gestatie-data"
            type="date"
            value={mating}
            onChange={(e) => setMating(e.target.value)}
            className={field}
          />
        </div>
      </div>
      {p ? (
        <dl className="mt-6 space-y-3" aria-live="polite">
          {p.steps.map((s) => (
            <div key={s.id}>
              <dt className="text-sm text-muted-foreground">{stepName(s.id)}</dt>
              <dd className="font-semibold">{formatSpan(s.from, s.to)}</dd>
            </div>
          ))}
          <div>
            <dt className="text-sm text-muted-foreground">Data probabilă a fătării</dt>
            <dd className="text-lg font-semibold text-primary">{formatDay(p.due)}</dd>
          </div>
          {p.earliest !== p.latest && (
            <div>
              <dt className="text-sm text-muted-foreground">Interval în care poate cădea</dt>
              <dd className="font-semibold">{formatSpan(p.earliest, p.latest)}</dd>
            </div>
          )}
        </dl>
      ) : (
        <p className="mt-6 text-muted-foreground">Alege data montei sau a însămânțării.</p>
      )}
    </div>
  );
}

const EXAMPLE_MATING = "2027-01-01";

export default function page(): GuideBody {
  const all = gestations();
  const by = (id: SpeciesId) => all.find((g) => g.id === id)!;
  const ex = (id: SpeciesId) => plan(id, EXAMPLE_MATING)!;
  const rabbit = ex("iepure");
  const sow = ex("scroafa");
  const cow = ex("vaca");
  const goat = ex("capra");
  const ewe = ex("oaie");
  const step = (p: Plan, id: StepId) => {
    const s = p.steps.find((x) => x.id === id)!;
    return formatSpan(s.from, s.to);
  };

  return {
    intro: `Gestația durează în jur de 31 de zile la iepuroaică, 114 la scroafă, 150 la capră, 147 la oaie și 279 la vacă. Pentru o montă la ${formatDay(EXAMPLE_MATING)}, asta înseamnă fătare în jurul datei de ${formatDay(rabbit.due)} la iepuri și de ${formatDay(sow.due)} la scroafă; calculatorul face socoteala pentru data ta.`,
    sections: [
      {
        h: "Durata gestației pe specii",
        p: "Cifrele sunt medii: data calculată este mijlocul unei perioade, nu o programare. Tabelul arată durata folosită de calculator, intervalul dat de surse și de unde provine fiecare.",
        table: {
          caption: "Zile de la montă la fătare",
          head: ["Specie", "Durata folosită", "Interval", "Sursa valorilor"],
          rows: [
            [
              "Iepuroaică",
              `${by("iepure").days} zile`,
              `${by("iepure").range[0]}–${by("iepure").range[1]} zile`,
              "MSD Veterinary Manual (31); FAO, fătare la 30–32 de zile de la montă",
            ],
            [
              "Scroafă",
              `${by("scroafa").days} zile`,
              `${by("scroafa").range[0]}–${by("scroafa").range[1]} zile`,
              "MSD Veterinary Manual: 114 în tabelul general; 115–116 ± 1 zi de la prima montă în capitolul despre reproducția porcilor",
            ],
            [
              "Capră",
              `${by("capra").days} zile`,
              "medie",
              "MSD Veterinary Manual: 150 de zile în medie",
            ],
            [
              "Oaie",
              `${by("oaie").days} zile`,
              `${by("oaie").range[0]}–${by("oaie").range[1]} zile`,
              "MSD Veterinary Manual: 147 de zile în medie în capitolul despre oi; 150 în tabelul general",
            ],
            [
              "Vacă",
              `${by("vaca").days} zile`,
              `${by("vaca").range[0]}–${by("vaca").range[1]} zile`,
              "MSD Veterinary Manual: media rasei Holstein-Friesian și intervalul medie ± 3 abateri standard; „9 luni” în tabelul general",
            ],
          ],
          note: "Valorile au fost citite din paginile indicate la „Surse”. Unde manualul dă două cifre, calculatorul folosește una ca dată probabilă și le arată pe amândouă ca interval.",
        },
        more: [
          "La vaci durata depinde mult de rasă: sursa dă 279 de zile în medie pentru Holstein-Friesian și 287 pentru Charolais și notează că rasele de lapte au gestații mai scurte decât cele de carne. Dacă vaca ta este dintr-o rasă de carne, ia în calcul câteva zile în plus față de data calculată.",
          "La scroafe, aceeași sursă observă că gestația este ceva mai scurtă la scroafele cu mulți purcei.",
        ],
      },
      {
        h: "Cum se calculează data fătării",
        p: "Ziua montei este ziua 0. Data probabilă a fătării este data montei plus numărul de zile din tabel; calculatorul adună zile calendaristice, deci ține cont singur de lunile de 30 și 31 de zile și de anii bisecți.",
        more: [
          "Dacă femela a fost montată în mai multe zile, pornește de la prima și privește intervalul, nu doar data din mijloc. La însămânțarea artificială, ziua 0 este ziua însămânțării.",
        ],
        table: {
          caption: `Exemplu: montă la ${formatDay(EXAMPLE_MATING)}`,
          head: ["Specie", "Data probabilă a fătării", "Interval"],
          rows: all.map((g) => {
            const p = plan(g.id, EXAMPLE_MATING)!;
            return [
              speciesName(g.id),
              formatDay(p.due),
              p.earliest === p.latest ? "–" : formatSpan(p.earliest, p.latest),
            ];
          }),
          note: "Calculat prin adunarea zilelor din primul tabel la data montei; funcția de calcul este verificată prin test.",
        },
      },
      {
        h: "Iepuri: palpare și cuibar",
        p: `Manualul FAO despre creșterea iepurilor numește palparea abdomenului singura metodă sigură de a afla dacă iepuroaica este gestantă și o plasează între zilele 10 și 14 de la montă: mai devreme de ziua a noua nu dă rezultat, iar după ziua 14 manevra cere mai multă grijă, pentru că poate provoca avortul. O femelă găsită negestantă poate fi dusă din nou la mascul. Pentru exemplul de mai sus, palparea cade în intervalul ${step(rabbit, "palpare")}.`,
        more: [
          `Pregătirile de fătare (cuibar, așternut schimbat, supraveghere) se fac, după aceeași lucrare, din ziua 27–28 de la montă pentru toate femelele montate, dacă nu au fost palpate, și doar pentru cele gestante, dacă au fost. În exemplu: ${step(rabbit, "cuibar")}. Un alt material FAO, despre adăposturi, dă regula cu 5–7 zile înainte de fătare, adică ceva mai devreme.`,
          "Spre sfârșitul gestației iepuroaica își face cuib din propriul păr și din ce are la îndemână, de exemplu paie. Fătarea durează 15–30 de minute. Sursa notează că unele femele nu fac cuib sau fată în afara cuibarului, de aceea merită să te uiți la ele în zilele din interval.",
        ],
      },
      {
        h: "Scroafe: confirmarea gestației",
        p: `În fermele mici, spune MSD Veterinary Manual, gestația se constată de obicei prin faptul că scroafa nu mai revine în călduri la 18–24 de zile de la montă; în exemplu, perioada de urmărit este ${step(sow, "calduri")}. Manualul adaugă că metoda are o acuratețe de doar 75–85%, pentru că nu toate scroafele negestante revin regulat în călduri.`,
        more: [
          `Ecografia se face de regulă la 26–30 de zile de la montă (în exemplu, ${step(sow, "ecografie")}). Pentru fătare, sursa subliniază că trebuie cunoscute data montei fiecărei scroafe și durata medie a gestației din efectiv: notează data montei în ziua în care are loc.`,
          "Pregătește boxa de fătare înainte de primul capăt al intervalului, nu pentru data din mijloc.",
        ],
      },
      {
        h: "Capre și oi: test, ecografie, ultima treime",
        p: `La capre și la oi, MSD Veterinary Manual arată că gestația poate fi confirmată prin test de sânge sau ecografie transabdominală începând cu ziua 30 de la montă, iar fetușii se numără cel mai bine între zilele 40 și 70. Pentru exemplu, fereastra de numărare este ${step(goat, "numarare")}.`,
        more: [
          `Numărul de fetuși contează pentru rație: femelele cu doi sau mai mulți au nevoie de mai multă energie. La oi, sursa cere ca nivelul de hrănire să crească în ultima treime a gestației (în exemplu, ${step(ewe, "furajare")}), iar concentratele să fie introduse treptat. Atât îngrășarea, cât și slăbirea excesivă trebuie evitate.`,
          `La capre, manualul plasează vaccinarea dinaintea fătării cu 4–6 săptămâni înainte de termen (în exemplu, ${step(goat, "vaccinare")}), pentru anticorpii din colostru. Ce vaccin și dacă este cazul hotărăște medicul veterinar.`,
          "Semnele apropierii fătării sunt, la ambele specii, dezvoltarea ugerului, izolarea de turmă și scurgerile vulvare. Femela se mută într-un loc curat, uscat, cald și fără curent. După începerea contracțiilor puternice, primul ied sau miel ar trebui să apară în cel mult o oră; dacă nu, cheamă medicul veterinar.",
        ],
      },
      {
        h: "Vaci: înțărcarea înainte de fătare",
        p: `Pentru vacile de lapte, MSD Veterinary Manual dă ca recomandare generală o perioadă de repaus mamar de 6–8 săptămâni înainte de fătare. Calculatorul o transformă în date: pentru exemplu, înțărcarea ar cădea în intervalul ${step(cow, "intarcare")}, cu fătarea probabilă la ${formatDay(cow.due)}.`,
        more: [
          "Sursa leagă repausul prea scurt de o producție mai mică în lactația următoare, iar pe cel prea lung de îngrășare. Ambele apar mai ales când data montei nu este sigură, de exemplu la monta naturală cu taurul în cireadă sau când evidențele lipsesc.",
          `Intervalul de ${by("vaca").range[0]}–${by("vaca").range[1]} de zile este cel pe care manualul îl folosește, în exemplul lui pentru Holstein-Friesian, ca limite ale unei gestații normale. O gestație care trece de capătul de sus este un motiv să chemi medicul veterinar.`,
        ],
      },
      {
        h: "Limitele calculului",
        p: "Calendarul pornește de la o singură dată și de la medii. Nu știe rasa, numărul de fetuși sau vârsta femelei și nu poate confirma gestația.",
        list: [
          "Data montei greșită sau necunoscută mută tot calendarul; notează monta în ziua ei.",
          "La vaci, rasa mută media cu câteva zile: 279 la Holstein-Friesian, 287 la Charolais, după sursă.",
          "Durata la capre este dată de sursă doar ca medie; calculatorul nu arată interval pentru ele.",
          "Pregătește locul de fătare pentru primul capăt al intervalului, nu pentru data din mijloc.",
        ],
      },
    ],
    faqs: [
      {
        q: "Cât durează gestația la iepuri?",
        a: `În jur de 31 de zile, după MSD Veterinary Manual; FAO dă fătarea la 30–32 de zile de la montă. O iepuroaică montată la ${formatDay(EXAMPLE_MATING)} ar făta în intervalul ${formatSpan(rabbit.earliest, rabbit.latest)}.`,
      },
      {
        q: "Când pun cuibarul la iepuroaică?",
        a: "Manualul FAO despre creșterea iepurilor recomandă pregătirile de fătare, inclusiv cuibarul, din ziua 27–28 de la montă. Un alt material FAO spune cu 5–7 zile înainte de fătare, adică în jurul zilei 24–26.",
      },
      {
        q: "Cât durează gestația la scroafă?",
        a: `MSD Veterinary Manual dă 114 zile în tabelul general și 115–116 zile, plus sau minus una, de la prima montă în capitolul despre reproducția porcilor. Pentru o montă la ${formatDay(EXAMPLE_MATING)}, fătarea cade în intervalul ${formatSpan(sow.earliest, sow.latest)}.`,
      },
      {
        q: "Cât durează gestația la capră și la oaie?",
        a: "În medie 150 de zile la capră și 147 la oaie, după capitolele de specialitate din MSD Veterinary Manual; tabelul general al manualului rotunjește ambele la 150.",
      },
      {
        q: "Cât durează gestația la vacă?",
        a: "Aproximativ nouă luni. MSD Veterinary Manual dă 279 de zile în medie pentru Holstein-Friesian și 287 pentru Charolais, cu 260–300 de zile ca limite ale unei gestații normale în exemplul pentru Holstein-Friesian.",
      },
    ],
    sources: [
      {
        label: "MSD Veterinary Manual, tabelul „Approximate Gestation Periods”",
        href: "https://www.msdvetmanual.com/multimedia/table/approximate-gestation-periods",
      },
      {
        label: "MSD Veterinary Manual, „Breeding Management of Pigs”",
        href: "https://www.msdvetmanual.com/management-and-nutrition/management-of-reproduction-pigs/breeding-management-of-pigs",
      },
      {
        label: "MSD Veterinary Manual, „Breeding and Parturition of Goats”",
        href: "https://www.msdvetmanual.com/management-and-nutrition/preventative-health-care-and-husbandry-of-goats/breeding-and-parturition-of-goats",
      },
      {
        label: "MSD Veterinary Manual, „Breeding, Parturition, and Common Lamb Diseases of Sheep”",
        href: "https://www.msdvetmanual.com/management-and-nutrition/preventative-health-care-and-husbandry-of-sheep/breeding-parturition-and-common-lamb-diseases-of-sheep",
      },
      {
        label: "MSD Veterinary Manual, „Overview of Prolonged Gestation in Cattle and Sheep”",
        href: "https://www.msdvetmanual.com/reproductive-system/prolonged-gestation-in-cattle-and-sheep/overview-of-prolonged-gestation-in-cattle-and-sheep",
      },
      {
        label: "MSD Veterinary Manual, „Animal and Herd Productivity in Dairy Cattle”",
        href: "https://www.msdvetmanual.com/management-and-nutrition/preventive-health-care-and-husbandry-of-dairy-cattle/animal-and-herd-productivity-in-dairy-cattle",
      },
      {
        label:
          "FAO, The Rabbit: Husbandry, Health and Production (FAO Animal Production and Health Series nr. 21), capitolele despre reproducție și conducerea crescătoriei",
        href: "https://www.fao.org/4/t1690e/t1690e.pdf",
      },
      {
        label: "FAO, „Farm structures…”, capitolul 10 „Animal housing”, secțiunea „Rabbit housing”",
        href: "https://www.fao.org/4/s1250e/s1250e17.htm",
      },
      {
        label: "Calcul propriu",
        note: "adunarea zilelor la data montei, verificată prin test",
      },
    ],
    related: [
      { to: "/hrana-iepuri", label: "Hrană pentru iepuri" },
      { to: "/hrana-animale", label: "Hrană pentru animale" },
      { to: "/furaje-vaci-de-lapte", label: "Furaje pentru vaci de lapte" },
      { to: "/calculator-furaje", label: "Calculator de furaje" },
      { to: "/ghiduri", label: "Toate ghidurile" },
    ],
  };
}
