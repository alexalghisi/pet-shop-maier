import { useState } from "react";
import type { GuideBody, GuideMeta } from "@/lib/guides";

export const meta: GuideMeta = {
  title: "Coteț pentru găini: dimensiuni pe număr de păsări",
  description:
    "Suprafața cotețului, lungimea stinghiei, numărul de cuibare și padocul pentru 5, 10, 20 sau 50 de găini, calculate din Directiva 1999/74/CE și din norma ecologică a UE.",
  label: "Coteț pentru găini: dimensiuni",
  blurb: "Suprafață, stinghie, cuibare și padoc pe număr de găini, din două norme europene.",
  cluster: "gaini",
  published: "2026-12-18",
  verified: "2026-12-19",
  linkedFrom: ["/gaini-brahma", "/hranire-gaini-ouatoare"],
};

/** Directive 1999/74/EC, article 4 (alternative systems). */
export const DIRECTIVE = {
  hensPerM2: 9,
  perchCm: 15,
  hensPerNest: 7,
  feederCm: 10,
  drinkerCm: 2.5,
  hensPerNipple: 10,
  litterCm2: 250,
  litterShare: 1 / 3,
};
/** Implementing Regulation (EU) 2020/464, annex I part IV section 3 (organic laying hens). */
export const ORGANIC = { hensPerM2: 6, perchCm: 18, hensPerNest: 7, outdoorM2: 4 };
/** MSD Veterinary Manual, Management of Backyard Poultry: m² per hen, low and high end. */
export const BACKYARD: { indoorM2: [number, number]; outdoorM2: [number, number] } = {
  indoorM2: [0.15, 0.2],
  outdoorM2: [0.75, 1],
};

const COUNTS = [5, 10, 20, 50];

/** Usable indoor floor in m² for `hens` at a maximum density of `hensPerM2`. */
export const floorM2 = (hens: number, hensPerM2: number) => hens / hensPerM2;
/** Perch length in metres at `cmPerHen`. */
export const perchM = (hens: number, cmPerHen: number) => (hens * cmPerHen) / 100;
/** Individual nests, one for every `hensPerNest` hens or part thereof. */
export const nests = (hens: number, hensPerNest: number) => Math.ceil(hens / hensPerNest);
/** Length in metres of a linear feeder or drinker at `cmPerHen`. */
export const troughM = (hens: number, cmPerHen: number) => (hens * cmPerHen) / 100;
/** Littered floor in m²: 250 cm² per hen and at least a third of the floor (directive, art. 4). */
export const litterM2 = (hens: number, floor: number) =>
  Math.max((hens * DIRECTIVE.litterCm2) / 10000, floor * DIRECTIVE.litterShare);
/** Area in m² at `m2PerHen`. */
export const areaM2 = (hens: number, m2PerHen: number) => hens * m2PerHen;
/** Side in metres of a square with the given area. */
export const squareSide = (m2: number) => Math.sqrt(m2);

const f1 = (n: number) => n.toFixed(1).replace(".", ",");
const f2 = (n: number) => n.toFixed(2).replace(".", ",");
const trim = (n: number) => String(Number(n.toFixed(2))).replace(".", ",");

export function Tool() {
  const [value, setValue] = useState("10");
  const parsed = Math.floor(Number(value));
  const hens = Number.isFinite(parsed) ? Math.min(349, Math.max(1, parsed)) : 1;
  const dirFloor = floorM2(hens, DIRECTIVE.hensPerM2);
  const ecoFloor = floorM2(hens, ORGANIC.hensPerM2);
  const rows: [string, string, string][] = [
    ["Suprafață utilă în coteț", `${f2(dirFloor)} m²`, `${f2(ecoFloor)} m²`],
    [
      "Stinghie",
      `${f2(perchM(hens, DIRECTIVE.perchCm))} m`,
      `${f2(perchM(hens, ORGANIC.perchCm))} m`,
    ],
    [
      "Cuibare individuale",
      String(nests(hens, DIRECTIVE.hensPerNest)),
      String(nests(hens, ORGANIC.hensPerNest)),
    ],
    ["Hrănitoare liniară", `${f2(troughM(hens, DIRECTIVE.feederCm))} m`, "nu dă cifră"],
    ["Padoc", "nu dă cifră", `${trim(areaM2(hens, ORGANIC.outdoorM2))} m²`],
  ];
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <label className="block font-semibold" htmlFor="cotet-gaini">
        Număr de găini (1–349)
      </label>
      <input
        id="cotet-gaini"
        type="number"
        min={1}
        max={349}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="mt-2 w-32 rounded-md border border-border px-3 py-2"
      />
      <table className="mt-4 w-full text-left text-sm" aria-live="polite">
        <caption className="text-left font-semibold">Minime pentru {hens} găini</caption>
        <thead>
          <tr>
            <th scope="col" className="py-1 pr-2">
              Element
            </th>
            <th scope="col" className="py-1 pr-2">
              Directiva 1999/74/CE
            </th>
            <th scope="col" className="py-1">
              Norma ecologică
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, dir, eco]) => (
            <tr key={name} className="border-t border-border">
              <th scope="row" className="py-1 pr-2 font-normal">
                {name}
              </th>
              <td className="py-1 pr-2">{dir}</td>
              <td className="py-1">{eco}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-sm text-muted-foreground">
        Reper MSD pentru gospodării: {f2(areaM2(hens, BACKYARD.indoorM2[0]))}–
        {f2(areaM2(hens, BACKYARD.indoorM2[1]))} m² în coteț și{" "}
        {trim(areaM2(hens, BACKYARD.outdoorM2[0]))}–{trim(areaM2(hens, BACKYARD.outdoorM2[1]))} m²
        de padoc.
      </p>
    </div>
  );
}

export default function page(): GuideBody {
  const eco10 = floorM2(10, ORGANIC.hensPerM2);
  const dir10 = floorM2(10, DIRECTIVE.hensPerM2);
  return {
    intro: `Pentru 10 găini, norma ecologică a Uniunii Europene cere cel puțin ${f2(eco10)} m² de podea utilă, ${f1(perchM(10, ORGANIC.perchCm))} m de stinghie, ${nests(10, ORGANIC.hensPerNest)} cuibare și ${trim(areaM2(10, ORGANIC.outdoorM2))} m² de padoc. Directiva pentru fermele de ouătoare se mulțumește cu ${f2(dir10)} m² și ${f1(perchM(10, DIRECTIVE.perchCm))} m de stinghie. Niciuna nu obligă o gospodărie obișnuită, dar împreună dau un minim și o țintă mai largă.`,
    sections: [
      {
        h: "Două norme, niciuna obligatorie într-o curte obișnuită",
        p: "Directiva 1999/74/CE stabilește standardele minime pentru găinile ouătoare din ferme. La articolul 1 alineatul (2) spune că nu se aplică unităților cu mai puțin de 350 de găini ouătoare și nici celor care cresc găini de prăsilă; acestea rămân sub regulile generale de protecție a animalelor de fermă din Directiva 98/58/CE. Cifrele folosite aici sunt cele de la articolul 4, pentru sistemele fără cuști.",
        more: [
          "Regulamentul de punere în aplicare (UE) 2020/464 dă, în anexa I partea IV secțiunea 3, densitățile pentru găinile ouătoare din producția ecologică, inclusiv pentru tulpinile cu dublu scop, de carne și ouă. El contează doar pentru cine vrea certificare ecologică.",
          "Pentru o curte cu câteva zeci de păsări, cele două texte sunt repere: directiva arată sub ce nu coboară nici o fermă, iar norma ecologică arată un spațiu mai generos, gândit pentru păsări care ies afară.",
        ],
      },
      {
        h: "Suprafața cotețului pe număr de găini",
        p: `Directiva admite cel mult ${DIRECTIVE.hensPerM2} găini pe metru pătrat de suprafață utilizabilă, iar norma ecologică cel mult ${ORGANIC.hensPerM2}. Suprafața se obține împărțind numărul de găini la densitate. MSD Veterinary Manual, în capitolul despre păsările din gospodărie, dă un al treilea reper: aproximativ ${trim(BACKYARD.indoorM2[0])}–${trim(BACKYARD.indoorM2[1])} m² de coteț pentru o găină ouătoare sau o găină mai mare.`,
        more: [
          `Ca formă, ${f2(eco10)} m² pentru 10 găini înseamnă un pătrat cu latura de ${f2(squareSide(eco10))} m; pentru 20 de găini, ${f2(floorM2(20, ORGANIC.hensPerM2))} m², adică o latură de ${f2(squareSide(floorM2(20, ORGANIC.hensPerM2)))} m.`,
          "Directiva numără ca suprafață utilizabilă doar porțiunile late de cel puțin 30 cm, cu pantă de cel mult 14% și cu cel puțin 45 cm liberi deasupra. Cuibarele nu intră la socoteală, deci se adaugă peste cifrele din tabel.",
        ],
        table: {
          caption: "Suprafață utilă minimă în coteț",
          head: [
            "Găini",
            `Directivă (${DIRECTIVE.hensPerM2}/m²)`,
            `Ecologic (${ORGANIC.hensPerM2}/m²)`,
            "Reper MSD pentru gospodării",
          ],
          rows: COUNTS.map((n) => [
            String(n),
            `${f2(floorM2(n, DIRECTIVE.hensPerM2))} m²`,
            `${f2(floorM2(n, ORGANIC.hensPerM2))} m²`,
            `${f2(areaM2(n, BACKYARD.indoorM2[0]))}–${f2(areaM2(n, BACKYARD.indoorM2[1]))} m²`,
          ]),
          note: "Suprafață = număr de găini / densitatea maximă; la MSD, număr de găini × 0,15–0,2 m².",
        },
      },
      {
        h: "Stinghii, cuibare, hrănitoare și adăpători",
        p: `Directiva cere cel puțin ${DIRECTIVE.perchCm} cm de stinghie pentru fiecare găină, iar norma ecologică ${ORGANIC.perchCm} cm. La cuibare, ambele merg pe un cuibar la ${DIRECTIVE.hensPerNest} găini; pentru cuibarele comune, norma ecologică cere 120 cm² de găină, iar directiva 1 m² la cel mult 120 de găini.`,
        list: [
          "Stinghiile nu au muchii ascuțite și nu se montează deasupra așternutului.",
          "Între două stinghii se lasă cel puțin 30 cm pe orizontală, iar între stinghie și perete cel puțin 20 cm.",
          `Hrănitoare: ${DIRECTIVE.feederCm} cm de jgheab pentru fiecare găină sau 4 cm la hrănitoarele rotunde.`,
          `Adăpători: ${trim(DIRECTIVE.drinkerCm)} cm de jgheab pentru fiecare găină, 1 cm la cele rotunde sau o picurătoare ori o cupă la ${DIRECTIVE.hensPerNipple} găini.`,
          `Așternut: cel puțin ${DIRECTIVE.litterCm2} cm² pentru fiecare găină și cel puțin o treime din podea.`,
        ],
        table: {
          caption: "Dotări minime pe număr de găini",
          head: [
            "Găini",
            `Stinghie ${DIRECTIVE.perchCm} cm`,
            `Stinghie ${ORGANIC.perchCm} cm`,
            "Cuibare",
            "Jgheab de hrană",
            "Așternut",
          ],
          rows: COUNTS.map((n) => [
            String(n),
            `${f2(perchM(n, DIRECTIVE.perchCm))} m`,
            `${f2(perchM(n, ORGANIC.perchCm))} m`,
            String(nests(n, DIRECTIVE.hensPerNest)),
            `${f2(troughM(n, DIRECTIVE.feederCm))} m`,
            `${f2(litterM2(n, floorM2(n, DIRECTIVE.hensPerM2)))} m²`,
          ]),
          note: "Stinghie și jgheab = număr de găini × cm pe găină; cuibare = număr de găini / 7, rotunjit în sus; așternut = cea mai mare dintre 250 cm² × număr de găini și o treime din suprafața de la 9 găini/m².",
        },
        more: [
          "Ghidul Lohmann pentru sisteme alternative este mai larg la cuibare: un cuibar individual de 26 × 30 cm la 4 găini. Același ghid cere ca în coteț să nu rămână colțuri întunecate departe de cuibare, pentru că acolo găinile încep să ouă pe jos.",
        ],
      },
      {
        h: "Padocul: cât loc afară",
        p: `Norma ecologică cere cel puțin ${ORGANIC.outdoorM2} m² de suprafață exterioară pentru fiecare găină ouătoare. Directiva nu dă o cifră: cere doar ca spațiul de afară să fie potrivit cu numărul de păsări și cu solul și să aibă adăpost de vreme rea și de prădători. MSD dă pentru gospodării un minim mult mai mic, de aproximativ ${trim(BACKYARD.outdoorM2[0])}–${trim(BACKYARD.outdoorM2[1])} m² de padoc pe găină.`,
        table: {
          caption: "Suprafață de padoc pe număr de găini",
          head: [
            "Găini",
            `Ecologic (${ORGANIC.outdoorM2} m²/găină)`,
            "Reper MSD pentru gospodării",
          ],
          rows: COUNTS.map((n) => [
            String(n),
            `${trim(areaM2(n, ORGANIC.outdoorM2))} m²`,
            `${trim(areaM2(n, BACKYARD.outdoorM2[0]))}–${trim(areaM2(n, BACKYARD.outdoorM2[1]))} m²`,
          ]),
          note: "Suprafață = număr de găini × m² pe găină.",
        },
        more: [
          "Trapele prin care ies găinile au, în directivă, cel puțin 35 cm înălțime și 40 cm lățime. Regulamentul ecologic adaugă că trapele ridicate de la sol au nevoie de rampă, că padocul trebuie acoperit în principal cu vegetație și că are nevoie de adăposturi, arbuști sau copaci răspândiți pe toată suprafața, ca păsările să o folosească întreagă.",
          "Pentru gard, MSD recomandă îngroparea lui la cel puțin 30 cm, împotriva animalelor care sapă, și acoperirea padocului pe deasupra, atât pentru prădătorii care zboară sau se cațără, cât și pentru a ține la distanță păsările sălbatice, care pot aduce boli.",
        ],
      },
      {
        h: "Rase grele și alte lucruri pe care cifrele nu le spun",
        p: "Niciuna dintre cele două norme nu are valori separate pentru rasele grele, cum este Brahma. Regulamentul ecologic folosește aceeași cifră pentru ouătoare și pentru tulpinile cu dublu scop, iar MSD spune doar că spațiul minim se stabilește după mărimea păsării și după cât de activă este. Pagina nu are o cifră cu sursă pentru rasele grele, așa că nu propune una: pentru ele, ia capătul generos al fiecărui interval.",
        more: [
          "Din același capitol MSD: spațiul din coteț trebuie să ajungă pentru toate păsările pe vreme rea, când nu ies; ferestrele se pun pe latura de sud sau de est; podeaua de beton se curăță cel mai ușor și oprește rozătoarele și prădătorii, dar costă cel mai mult; așternutul trebuie să fie uscat și fără mucegai.",
          "Înghesuiala are efecte care se văd în cuibar. MSD trece suprapopularea și lipsa locului la hrănitoare printre cauzele frecvente ale regresiei ovarului, adică ale opririi ouatului.",
        ],
      },
    ],
    faqs: [
      {
        q: "Câte găini intră pe un metru pătrat de coteț?",
        a: `Cel mult ${DIRECTIVE.hensPerM2} după Directiva 1999/74/CE, care se aplică fermelor de la 350 de găini, și cel mult ${ORGANIC.hensPerM2} după norma ecologică a UE. Reperul MSD pentru gospodării, ${trim(BACKYARD.indoorM2[0])}–${trim(BACKYARD.indoorM2[1])} m² pe găină, înseamnă între ${trim(1 / BACKYARD.indoorM2[1])} și ${f1(1 / BACKYARD.indoorM2[0])} găini pe metru pătrat.`,
      },
      {
        q: "Ce dimensiuni are un coteț pentru 10 găini?",
        a: `Între ${f2(dir10)} m² (directivă) și ${f2(eco10)} m² (ecologic) de podea utilă, fără cuibare, cu ${f1(perchM(10, DIRECTIVE.perchCm))}–${f1(perchM(10, ORGANIC.perchCm))} m de stinghie și ${nests(10, DIRECTIVE.hensPerNest)} cuibare. Padocul ecologic ar avea ${trim(areaM2(10, ORGANIC.outdoorM2))} m².`,
      },
      {
        q: "Câte cuibare trebuie la 20 de găini?",
        a: `${nests(20, DIRECTIVE.hensPerNest)}, la regula de un cuibar la ${DIRECTIVE.hensPerNest} găini din ambele norme. După ghidul Lohmann, cu un cuibar la 4 găini, ar fi ${nests(20, 4)}.`,
      },
      {
        q: "Sunt obligat să respect directiva dacă am 30 de găini?",
        a: "Nu. Articolul 1 alineatul (2) din Directiva 1999/74/CE o scoate din aplicare pentru unitățile cu mai puțin de 350 de găini ouătoare. Rămân valabile regulile generale de protecție a animalelor de fermă.",
      },
      {
        q: "Cât loc pe stinghie are nevoie o găină Brahma?",
        a: `Normele citite dau ${DIRECTIVE.perchCm} cm (directivă) și ${ORGANIC.perchCm} cm (ecologic) pentru orice găină ouătoare și nu au o valoare separată pentru rasele grele. Pagina nu inventează una.`,
      },
    ],
    sources: [
      {
        label:
          "Directiva 1999/74/CE, art. 1 alin. (2), art. 2 alin. (2) lit. (d) și art. 4 alin. (1)",
        href: "https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:01999L0074-20191214",
        note: "versiunea consolidată din 14.12.2019, citită din depozitul Oficiului pentru Publicații al UE",
      },
      {
        label:
          "Regulamentul de punere în aplicare (UE) 2020/464, art. 14–16 și anexa I partea IV secțiunea 3",
        href: "https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:02020R0464-20211125",
        note: "versiunea consolidată din 25.11.2021, citită din depozitul Oficiului pentru Publicații al UE",
      },
      {
        label: "MSD Veterinary Manual, Management of Backyard Poultry",
        href: "https://www.msdvetmanual.com/exotic-and-laboratory-animals/backyard-poultry/management-of-backyard-poultry",
        note: "spațiu pe găină în coteț și în padoc, gard, podea, ferestre",
      },
      {
        label: "MSD Veterinary Manual, Oophoritis and Ovarian Regression in Poultry",
        href: "https://www.msdvetmanual.com/poultry/disorders-of-the-reproductive-system-in-poultry/oophoritis-and-ovarian-regression-in-poultry",
        note: "suprapopularea și lipsa locului la hrănitoare",
      },
      {
        label:
          "LOHMANN Management Guide, Alternative Systems, Nest box & Floor egg management, p. 28",
        href: "https://lohmann-breeders.com/files/downloads/MG/Alternative%20breeds/LB_MG_Alternative%20Haltung_Printversion_EN_06.21_V02-24_high.pdf",
        note: "cuibar de 26 × 30 cm la 4 găini",
      },
      { label: "Calcul propriu", note: "formulele din notele tabelelor, verificate prin test" },
    ],
    related: [
      { to: "/gaini-brahma", label: "Găini Brahma" },
      { to: "/de-ce-nu-oua-gainile", label: "De ce nu ouă găinile" },
      { to: "/lumina-in-cotet-iarna", label: "Lumina în coteț iarna" },
      { to: "/hranire-gaini-ouatoare", label: "Hrănirea găinilor ouătoare" },
      { to: "/calculator-furaje", label: "Calculator de furaje" },
      { to: "/furaje-gaini", label: "Furaje pentru găini" },
      { to: "/ghiduri", label: "Toate ghidurile" },
    ],
  };
}
