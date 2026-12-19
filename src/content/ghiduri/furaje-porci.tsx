import type { GuideBody, GuideMeta } from "@/lib/guides";

export const meta: GuideMeta = {
  title: "Furaje pentru porci: ce dai pe faze de creștere",
  description:
    "Cât furaj mănâncă un porc pe zi la fiecare greutate, câtă proteină și lizină trebuie să aibă amestecul, câtă apă bea, ce nu se dă și câți saci intră într-un porc.",
  label: "Furaje pentru porci pe faze de creștere",
  blurb:
    "Kilograme pe zi, proteină și lizină de la purcel la finisare, apă, ce nu se dă și socoteala sacilor.",
  cluster: "porci",
  hub: true,
  published: "2026-12-18",
  verified: "2026-12-19",
  linkedFrom: ["/hrana-animale", "/furaj-combinat", "/cat-furaj-pe-luna"],
};

// Site data: src/routes/calculator-furaje.tsx (pigs 2500 g/day; sack 30 kg at 60 lei).
const CALC_KG_PER_DAY = 2.5;
const SACK_KG = 30;
const SACK_LEI = 60;

/**
 * MSD Veterinary Manual, table "Dietary Nutrient Requirements of Growing Pigs Allowed
 * Ad Lib Feed (90% dry matter)", adapted from NRC 2012; re-read on 2026-12-19.
 * intake = estimated feed intake + wastage (g/day), gain = body weight gain (g/day),
 * lys = total lysine (% of diet), cp = approximate crude protein (% of diet).
 */
export const PHASES = [
  { name: "Starter timpuriu", from: 5, to: 7, intake: 280, gain: 210, lys: 1.7, cp: "24–26" },
  { name: "Starter mediu", from: 7, to: 11, intake: 493, gain: 335, lys: 1.53, cp: "22–24" },
  { name: "Starter final", from: 11, to: 25, intake: 953, gain: 585, lys: 1.4, cp: "21–23" },
  { name: "Creștere", from: 25, to: 50, intake: 1582, gain: 758, lys: 1.12, cp: "19,3" },
  { name: "Creștere", from: 50, to: 75, intake: 2229, gain: 900, lys: 0.97, cp: "17,1" },
  { name: "Finisare", from: 75, to: 100, intake: 2636, gain: 917, lys: 0.84, cp: "15,2" },
  { name: "Finisare", from: 100, to: 135, intake: 2933, gain: 867, lys: 0.71, cp: "13,4" },
] as const;

/**
 * Feedipedia averages (maize: Europe; soybean meal: type 50) re-read on 2026-12-19: dry matter (% as fed), crude protein (% of dry
 * matter), lysine (% of protein).
 */
export const INGREDIENTS = {
  maize: { name: "Porumb boabe", dm: 86.3, cp: 9.4, lysOfProtein: 3.1 },
  bran: { name: "Tărâțe de grâu", dm: 87.0, cp: 17.3, lysOfProtein: 4.0 },
  soy: { name: "Șrot de soia (tip 50)", dm: 88, cp: 55.2, lysOfProtein: 6.2 },
} as const;
type Ingredient = (typeof INGREDIENTS)[keyof typeof INGREDIENTS];

/** Crude protein, % of the ingredient as fed. */
export const proteinAsFed = (i: Ingredient) => (i.dm * i.cp) / 100;
/** Lysine, % of the ingredient as fed. */
export const lysineAsFed = (i: Ingredient) => (proteinAsFed(i) * i.lysOfProtein) / 100;

/** Share of soybean meal (0–1) in a maize + soybean meal mix that reaches `lysTarget` % lysine. */
export const soyShareFor = (lysTarget: number) => {
  const m = lysineAsFed(INGREDIENTS.maize);
  const s = lysineAsFed(INGREDIENTS.soy);
  return (lysTarget - m) / (s - m);
};

/** Days and kilograms of feed to cross one weight class at the table's gain and intake. */
export const phaseFeed = (p: { from: number; to: number; intake: number; gain: number }) => {
  const days = ((p.to - p.from) * 1000) / p.gain;
  return { days, kg: (days * p.intake) / 1000 };
};

/** Total days and feed from `fromKg` up, over whole weight classes of the table. */
export const fatteningTotal = (fromKg: number) =>
  PHASES.filter((p) => p.from >= fromKg)
    .map(phaseFeed)
    .reduce((a, b) => ({ days: a.days + b.days, kg: a.kg + b.kg }), { days: 0, kg: 0 });

/** Feed, sacks and cost for `days` days at the calculator's constant. */
export const sacksFor = (days: number, kgPerDay = CALC_KG_PER_DAY) => {
  const kg = days * kgPerDay;
  return { kg, sacks: kg / SACK_KG, lei: (kg / SACK_KG) * SACK_LEI };
};

const dec = (n: number, d = 1) => n.toFixed(d).replace(".", ",");
const int = (n: number) => String(Math.round(n));

export default function page(): GuideBody {
  const total = fatteningTotal(25);
  const totalSacks = total.kg / SACK_KG;
  const perSackDays = SACK_KG / CALC_KG_PER_DAY;
  const month = sacksFor(30);
  const maizeLys = lysineAsFed(INGREDIENTS.maize);
  const waterLow = CALC_KG_PER_DAY * 2;
  const waterHigh = CALC_KG_PER_DAY * 3;

  return {
    intro: `Un porc la îngrășat mănâncă de la circa 1,6 kg de furaj pe zi la 25–50 kg până la aproape 3 kg pe zi peste 100 kg, iar amestecul trebuie să fie tot mai sărac în proteină pe măsură ce crește: de la aproximativ 19 % la 13 %. Calculatorul de furaje al site-ului lucrează cu o medie de ${dec(CALC_KG_PER_DAY)} kg pe zi, adică un sac de 30 kg la ${int(perSackDays)} zile pentru un porc.`,
    sections: [
      {
        h: "Cât mănâncă și ce proteină îi trebuie, pe greutăți",
        p: "Cifrele de mai jos sunt cele din tabelul publicat de MSD Veterinary Manual, adaptat după normele NRC din 2012 pentru porci hrăniți la discreție cu amestec de porumb și șrot de soia. Sunt valori pentru mijlocul fiecărui interval de greutate și includ 5 % furaj risipit.",
        more: [
          "Tabelul este calculat pentru porci cu ritm mediu spre ridicat de depunere a cărnii. Manualul avertizează că genetica, temperatura, bolile și calitatea furajului schimbă cifrele, așa că într-o gospodărie ele sunt un reper, nu o promisiune.",
          "Proteina din tabel nu este o țintă în sine. Manualul precizează că cifra rezultă din cantitatea de porumb și soia necesară pentru a acoperi lizina, iar amestecuri care diferă cu 2–4 puncte procentuale de proteină pot da aceeași creștere dacă aminoacizii esențiali sunt acoperiți.",
        ],
        table: {
          caption: "Consum zilnic și concentrații în furaj, pe intervale de greutate",
          head: ["Greutate", "Faza", "Furaj pe zi", "Spor pe zi", "Proteină brută", "Lizină"],
          rows: PHASES.map((p) => [
            `${p.from}–${p.to} kg`,
            p.name,
            `${dec(p.intake / 1000, 2)} kg`,
            `${p.gain} g`,
            `${p.cp} %`,
            `${dec(p.lys, 2)} %`,
          ]),
          note: "Sursa: MSD Veterinary Manual, tabelul «Dietary Nutrient Requirements of Growing Pigs Allowed Ad Lib Feed», adaptat după NRC 2012; furaj cu 90 % substanță uscată, lizină totală.",
        },
      },
      {
        h: "De ce lizina contează mai mult decât procentul de proteină",
        p: "Lizina este primul aminoacid care lipsește într-un amestec pe bază de porumb: dacă ea nu ajunge, restul proteinei nu poate fi folosită pentru creștere, oricât de mare ar fi procentul de pe etichetă. MSD Veterinary Manual o numește primul aminoacid limitant în amestecul porumb–soia, iar Feedipedia notează că proteina principală din porumb este deficitară în lizină și triptofan.",
        more: [
          `Socoteala arată cât de mare este golul. După mediile Feedipedia, porumbul are ${dec(proteinAsFed(INGREDIENTS.maize))} % proteină în starea în care se dă, din care lizina este ${dec(INGREDIENTS.maize.lysOfProtein)} %: rezultă ${dec(maizeLys, 2)} % lizină în bob. Un porc de 25–50 kg are nevoie de ${dec(PHASES[3].lys, 2)} % în furaj, deci porumbul singur acoperă cam ${int((maizeLys / PHASES[3].lys) * 100)} % din necesar; la finisare, peste 100 kg, acoperă ${int((maizeLys / PHASES[6].lys) * 100)} %.`,
          "Tărâțele au mai multă lizină decât porumbul, dar tot sub necesar, și au multă fibră. De aceea golul se închide cu o sursă concentrată de proteină: șrot de soia sau un concentrat proteic. Tabelul următor arată, strict ca aritmetică, cât șrot ar trebui într-un amestec doar din porumb și șrot ca să se atingă lizina din fiecare fază.",
          "Calculul nu este o rețetă completă: lipsesc mineralele și vitaminele, pe care manualul le cere adăugate alături de cereale și de sursa de proteină, printr-un premix sau un supliment gata făcut. La un furaj combinat cumpărat, eticheta arată ce proteină și ce adaosuri are.",
        ],
        table: {
          caption: "Lizina din materii prime și ponderea de șrot care acoperă necesarul",
          head: ["Materie primă sau fază", "Proteină brută", "Lizină", "Șrot de soia în amestec"],
          rows: [
            ...Object.values(INGREDIENTS).map((i) => [
              i.name,
              `${dec(proteinAsFed(i))} %`,
              `${dec(lysineAsFed(i), 2)} %`,
              "—",
            ]),
            ...PHASES.filter((p) => p.from >= 25).map((p) => {
              const share = soyShareFor(p.lys);
              const cp =
                share * proteinAsFed(INGREDIENTS.soy) +
                (1 - share) * proteinAsFed(INGREDIENTS.maize);
              return [
                `Porc de ${p.from}–${p.to} kg`,
                `${dec(cp)} % (amestec)`,
                `${dec(p.lys, 2)} % (necesar)`,
                `${int(share * 100)} %`,
              ];
            }),
          ],
          note: "Calcul propriu din mediile Feedipedia (substanță uscată × proteină × lizină din proteină), exprimat la furajul ca atare; ponderea de șrot rezultă din ecuația amestecului cu două componente. Proteina amestecului iese mai mare decât în tabelul MSD, care pornește de la un amestec cu 0,1 % lizină sintetică adăugată. Valori orientative: loturile reale variază.",
        },
      },
      {
        h: "Câți saci intră într-un porc",
        p: `Cu media calculatorului, ${dec(CALC_KG_PER_DAY)} kg pe zi, un porc consumă ${int(month.kg)} kg de furaj în 30 de zile, adică ${dec(month.sacks)} saci de 30 kg. La prețul furajului combinat măcinat universal, 60 de lei sacul, asta înseamnă ${int(month.lei)} de lei pe lună și ${int(CALC_KG_PER_DAY * (SACK_LEI / SACK_KG))} lei pe zi.`,
        more: [
          `Pe toată îngrășarea, socoteala după tabelul de mai sus dă cifre apropiate. De la 25 la 135 kg, cu sporurile și consumurile din tabel, rezultă ${int(total.days)} de zile și ${int(total.kg)} kg de furaj, adică aproximativ ${dec(totalSacks)} saci de 30 kg, cam ${int(totalSacks * SACK_LEI)} lei la 2 lei kilogramul. Media pe zi iese ${dec(total.kg / total.days, 2)} kg, aproape de constanta calculatorului.`,
          "Două rezerve la acest total. Sporurile din tabel sunt ale unor porci hrăniți la discreție cu amestec de porumb și soia; dacă porcul tău crește mai încet, durata se lungește și consumul total crește. Și prețul de 60 de lei este al furajului universal: dacă adaugi șrot sau concentrat proteic pentru primele faze, costul pe kilogram se schimbă, iar pentru prețul acelor produse întreabă pe WhatsApp.",
        ],
        table: {
          caption: `Furaj, saci și cost pentru un porc la ${dec(CALC_KG_PER_DAY)} kg pe zi`,
          head: ["Perioadă", "Furaj", "Saci de 30 kg", "Cost la 60 lei sacul"],
          rows: [30, 60, 90, 120, 150].map((d) => {
            const s = sacksFor(d);
            return [`${d} de zile`, `${int(s.kg)} kg`, dec(s.sacks), `${int(s.lei)} lei`];
          }),
          note: "Calculat din constanta calculatorului de furaje (2,5 kg pe zi) și prețul sacului de 30 kg de furaj combinat măcinat universal.",
        },
      },
      {
        h: "Cum se schimbă hrana de la purcel la finisare",
        p: "Purcelul înțărcat are cele mai mari cerințe: peste 20 % proteină și 1,4–1,7 % lizină, într-un furaj foarte digestibil. MSD Veterinary Manual descrie pentru această vârstă un furaj starter complex în primele zile după înțărcare, apoi 2–3 furaje de creșă cu produse din lapte și surse de proteină ușor de digerat, pe parcursul a 4–5 săptămâni, cu trecere treptată la amestecul obișnuit de cereale și soia.",
        list: [
          "Sub 25 kg: furaj starter sau de creșă gata făcut. Cerealele simple sunt cel mai departe de necesar tocmai aici, unde lizina cerută este cea mai mare; la un furaj combinat, verifică pe etichetă proteina și lizina.",
          "25–75 kg: proteina scade de la circa 19 % la 17 %, iar lizina de la 1,12 % la 0,97 %. Cerealele singure sunt departe de aceste valori, deci aici sursa de proteină adăugată contează cel mai mult.",
          "Peste 75 kg: porcul mănâncă mult (2,6–2,9 kg pe zi), dar are nevoie de un furaj mai sărac, cu 13–15 % proteină. Proteina peste necesar nu adaugă creștere: manualul arată că aminoacizii în exces sunt folosiți ca sursă de energie, iar azotul lor se elimină.",
          "Trecerea de la un furaj la altul se face treptat, așa cum descrie manualul pentru purcei, nu de la o zi la alta.",
        ],
        more: [
          "Cerealele se dau măcinate sau zdrobite, pentru că așa sunt folosite mai bine. Manualul indică o măcinare medie spre fină pentru porumb și una mai grosieră pentru grâu și avertizează că făina prea fină poate favoriza ulcerul gastric.",
        ],
      },
      {
        h: "Porumb, tărâțe, orz: cât din fiecare",
        p: "Porumbul are multă energie și este foarte gustos pentru porci, dar are puțină proteină și un profil slab de aminoacizi. Celelalte cereale îl pot înlocui parțial sau total, cu câteva limite date de aceleași surse.",
        list: [
          "Grâul are aproximativ aceeași energie ca porumbul și ceva mai multă lizină; poate înlocui porumbul kilogram la kilogram.",
          "Orzul are 85–90 % din valoarea nutritivă a porumbului, deși conține cu 2–3 puncte procentuale mai multă proteină.",
          "Ovăzul are energie puțină: manualul recomandă să nu treacă de 20–25 % din cerealele amestecului.",
          "Tărâțele de grâu sunt gustoase și pot fi date tuturor categoriilor, dar fibra le scade energia: Feedipedia dă pentru ele circa 60 % din energia netă a grâului la porcii în creștere. Aceeași sursă citează un studiu în care până la 20 % tărâțe nu au redus sporul între 20 și 90 kg, dar au crescut consumul de furaj pe kilogram de spor.",
        ],
        more: [
          "Tărâțele sunt așadar un adaos, nu baza rației. Feedipedia arată că volumul lor le limitează folosirea tocmai acolo unde furajul trebuie să fie cât mai bogat în energie: la purcei, la porcii în creștere și la scroafele care alăptează. La scroafele gestante, în schimb, pot fi folosite pentru a le potoli foamea.",
        ],
      },
      {
        h: "Apa: de două-trei ori cantitatea de furaj",
        p: `Porcii trebuie să aibă apă la discreție, ușor de ajuns. Ca ordin de mărime, MSD Veterinary Manual dă 2–3 kg de apă pentru fiecare kilogram de furaj uscat la porcii în creștere: la ${dec(CALC_KG_PER_DAY)} kg de furaj, între ${int(waterLow)} și ${dec(waterHigh)} litri pe zi.`,
        more: [
          "Necesarul se schimbă cu vârsta, cu felul furajului și cu temperatura; crește la furaj sărat sau bogat în proteină, la febră și la diaree, iar scroafele care alăptează beau mai mult. Apa trebuie să fie curată: manualul cere să fie cât mai lipsită de contaminare microbiană.",
        ],
      },
      {
        h: "Ce nu se dă la porci",
        p: "Câteva lucruri sunt interzise prin lege, altele strică porcul sau furajul. Cele din prima categorie nu țin de alegerea crescătorului.",
        list: [
          "Lături și resturi de la bucătărie sau de la masă: Regulamentul (CE) nr. 1069/2009, la articolul 11, interzice hrănirea animalelor de fermă cu deșeuri de catering, iar definiția din Regulamentul (UE) nr. 142/2011 include bucătăriile casnice.",
          "Resturi cu urme de carne de porc sau de mistreț și apa în care s-a spălat carne de porc: sunt numite expres în Ordinul nr. 132/418/2023 pentru gospodăriile care cresc porci pentru consum propriu.",
          "Nutreț verde abia cosit: același ordin cere ca nutrețurile vegetale să fie date după cel puțin 30 de zile de la recoltare, iar paiele de așternut după cel puțin 90 de zile.",
          "Cereale mucegăite: micotoxinele din ele scad sporul și, după cantitate, dau probleme de reproducție; manualul numește aflatoxinele, vomitoxina, zearalenona și fumonizinele.",
          "Boabe de soia crude: pot fi date numai tratate termic (extrudate sau prăjite), pentru că soia crudă conține factori care împiedică digestia proteinei.",
        ],
        more: [
          "Regulile despre lături și despre pesta porcină africană sunt explicate pe larg în ghidurile din lista de mai jos.",
        ],
      },
    ],
    faqs: [
      {
        q: "Cât mănâncă un porc la îngrășat pe zi?",
        a: `Între circa 1,6 kg la 25–50 kg și 2,9 kg peste 100 kg, după tabelul MSD Veterinary Manual. Calculatorul de furaje al site-ului folosește o medie de ${dec(CALC_KG_PER_DAY)} kg pe zi.`,
      },
      {
        q: "Câți saci de furaj îi trebuie unui porc?",
        a: `La ${dec(CALC_KG_PER_DAY)} kg pe zi, un sac de 30 kg ajunge ${int(perSackDays)} zile, deci ${dec(month.sacks)} saci pe lună. De la 25 la 135 kg, cu sporurile din tabel, rezultă aproximativ ${dec(totalSacks)} saci în ${int(total.days)} de zile; un porc care crește mai încet consumă mai mult în total.`,
      },
      {
        q: "Câtă proteină trebuie să aibă furajul pentru porci?",
        a: "Aproximativ 19 % la 25–50 kg, 17 % la 50–75 kg, 15 % la 75–100 kg și 13 % peste 100 kg, în amestec de porumb și soia. Purceii sub 25 kg au nevoie de peste 20 %. Mai important decât procentul este ca lizina să fie acoperită.",
      },
      {
        q: "Pot îngrășa porcul doar cu porumb?",
        a: `Nu cu rezultate bune: porumbul are în jur de ${dec(maizeLys, 2)} % lizină, adică între circa o cincime și o treime din cât cere porcul de la 25 kg în sus. Fără o sursă de proteină, lizina limitează creșterea.`,
      },
      {
        q: "Am voie să dau porcului resturi de mâncare?",
        a: "Nu. Hrănirea animalelor de fermă cu resturi de bucătărie este interzisă de Regulamentul (CE) nr. 1069/2009, articolul 11, inclusiv în gospodărie, iar regulile românești de biosecuritate interzic expres resturile cu urme de carne de porc.",
      },
    ],
    sources: [
      {
        label:
          "MSD Veterinary Manual, „Nutritional Requirements of Pigs”: tabelul necesarului pe greutăți, lizina, apa",
        href: "https://www.msdvetmanual.com/management-and-nutrition/nutrition-pigs/nutritional-requirements-of-pigs",
        note: "tabel adaptat după NRC, Nutrient Requirements of Swine, 2012",
      },
      {
        label:
          "MSD Veterinary Manual, „Feeding Levels and Practices in Pigs”: cereale, măcinare, soia, micotoxine",
        href: "https://www.msdvetmanual.com/management-and-nutrition/nutrition-pigs/feeding-levels-and-practices-in-pigs",
      },
      {
        label: "Feedipedia (INRAE, CIRAD, AFZ, FAO): porumb boabe, compoziție medie",
        href: "https://www.feedipedia.org/node/556",
      },
      {
        label: "Feedipedia: șrot de soia, compoziție medie",
        href: "https://www.feedipedia.org/node/674",
      },
      {
        label: "Feedipedia: tărâțe de grâu, compoziție și folosire la porci",
        href: "https://www.feedipedia.org/node/726",
      },
      {
        label: "Regulamentul (CE) nr. 1069/2009, art. 11 alin. (1) lit. (b)",
        href: "https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:02009R1069-20191214",
        note: "versiunea consolidată",
      },
      {
        label: "Regulamentul (UE) nr. 142/2011, anexa I pct. 22: definiția deșeurilor de catering",
        href: "https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:02011R0142-20251029",
        note: "versiunea consolidată",
      },
      {
        label: "Ordinul ANSVSA și MADR nr. 132/418/2023, anexa, art. 1 lit. b) pct. 9–11",
        href: "https://legislatie.just.ro/Public/DetaliiDocument/276415",
        note: "forma consolidată",
      },
      {
        label: "Consumul de 2,5 kg pe zi și prețul de 60 lei pentru sacul de 30 kg",
        note: "datele site-ului: constanta calculatorului de furaje și pagina /furaj-combinat",
      },
      {
        label: "Calcul propriu",
        note: "lizina din materii prime, ponderea de șrot, zilele și sacii; formulele sunt verificate prin test",
      },
    ],
    related: [
      { to: "/calculator-furaje", label: "Calculator de furaje" },
      { to: "/furaj-combinat", label: "Furaj combinat la sac de 30 kg" },
      { to: "/tarate", label: "Tărâțe la sac de 20 kg" },
      { to: "/porumb-boabe", label: "Porumb boabe" },
      { to: "/resturi-de-bucatarie-animale-lege", label: "Lături și resturi: ce e interzis" },
      {
        to: "/pesta-porcina-africana-reguli-gospodarie",
        label: "Pesta porcină africană: reguli pentru gospodării",
      },
      { to: "/taierea-porcului-reguli-trichineloza", label: "Tăierea porcului: ce e obligatoriu" },
      { to: "/ghiduri", label: "Toate ghidurile" },
    ],
  };
}
