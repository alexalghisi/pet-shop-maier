import type { GuideBody, GuideMeta } from "@/lib/guides";

export const meta: GuideMeta = {
  title: "Umiditatea în incubator: metoda cântăririi ouălor",
  description:
    "Cum afli din greutatea ouălor dacă umiditatea din incubator este bună: ținta de aproximativ 12 % până în ziua 18, calculul pentru un ou de 60 g și pentru o tavă.",
  label: "Umiditatea în incubator: cântărirea ouălor",
  blurb:
    "Ținta de pierdere în greutate până în ziua 18, calculată pentru un ou de 60 g și pentru o tavă, și ce schimbi când cifrele nu ies.",
  cluster: "incubatie",
  published: "2026-12-18",
  verified: "2026-12-19",
  linkedFrom: ["/oua-brahma-incubat", "/crestere-pui-de-o-zi"],
};

/** Target loss of the egg's starting weight: "about 12 percent" (Mississippi State University Extension). */
export const TARGET_PERCENT = 12;
/** Hen eggs: last day of turning, after which humidity is raised and the incubator stays shut. */
export const LAST_DAY = 18;
/** Range given by Cobb for the loss up to transfer, by age of the breeder flock. */
export const COBB_RANGE: [number, number] = [10, 12.5];

/** Weight the egg (or tray) should have on `day`, losing weight evenly up to the target on the last day. */
export const targetWeight = (
  startWeight: number,
  day: number,
  targetPercent = TARGET_PERCENT,
  lastDay = LAST_DAY,
) => startWeight * (1 - (targetPercent / 100) * (day / lastDay));

/** Loss so far, as a percentage of the starting weight. */
export const lossPercent = (startWeight: number, weightNow: number) =>
  ((startWeight - weightNow) / startWeight) * 100;

/** Where the loss ends up on the last day if it goes on at the pace measured so far. */
export const projectedLossPercent = (
  startWeight: number,
  weightNow: number,
  day: number,
  lastDay = LAST_DAY,
) => (lossPercent(startWeight, weightNow) * lastDay) / day;

/** Grams per day still to lose, from `day` to the last day, to arrive exactly at the target. */
export const neededDailyLoss = (
  startWeight: number,
  weightNow: number,
  day: number,
  targetPercent = TARGET_PERCENT,
  lastDay = LAST_DAY,
) => (weightNow - targetWeight(startWeight, lastDay, targetPercent, lastDay)) / (lastDay - day);

const dec = (n: number, digits = 1) => n.toFixed(digits).replace(".", ",");
const grams = (n: number) => `${dec(n)} g`;
const whole = (n: number) => `${Math.round(n)} g`;

// Worked example: one 60 g egg, and a tray of 30 such eggs.
const EGG = 60;
const TRAY_EGGS = 30;
const TRAY = EGG * TRAY_EGGS;
// A tray weighed on day 7, heavier than planned.
const CHECK_DAY = 7;
const TRAY_MEASURED = 1745;

export default function page(): GuideBody {
  const eggLoss = EGG - targetWeight(EGG, LAST_DAY);
  const trayLoss = TRAY - targetWeight(TRAY, LAST_DAY);
  const measuredLoss = lossPercent(TRAY, TRAY_MEASURED);
  const plannedLoss = lossPercent(TRAY, targetWeight(TRAY, CHECK_DAY));
  const projected = projectedLossPercent(TRAY, TRAY_MEASURED, CHECK_DAY);
  const needed = neededDailyLoss(TRAY, TRAY_MEASURED, CHECK_DAY);

  return {
    intro: `Un ou de găină trebuie să piardă în incubator aproximativ ${TARGET_PERCENT} % din greutatea de la pornire, prin evaporarea apei prin coajă. Dacă îl cântărești la pornire și din nou pe parcurs, afli dacă umiditatea este prea mare sau prea mică fără să te bizui pe higrometru: un ou de ${EGG} g ar trebui să ajungă la ${grams(targetWeight(EGG, LAST_DAY))} în ziua ${LAST_DAY}.`,
    sections: [
      {
        h: "De unde vine ținta de 12 %",
        p: `Universitatea de Stat din Mississippi scrie, în două materiale diferite, că greutatea oului trebuie să scadă cu aproximativ ${TARGET_PERCENT} % în timpul incubației pentru o eclozare bună. Nu precizează ziua până la care se măsoară.`,
        more: [
          `Ziua o precizează ghidul tehnic al firmei de genetică avicolă Cobb, scris pentru stațiile de incubație: pierderea se măsoară până la transferul în eclozionator, la 18,5 zile, iar ținta generală este între ${dec(COBB_RANGE[0], 0)} și ${dec(COBB_RANGE[1])} %. Tabelul ghidului o detaliază după vârsta găinilor de reproducție și tipul incubatorului: ouăle de la găini tinere trebuie să piardă mai puțin, cele de la găini bătrâne mai mult, 13 % și peste. Cifra de ${TARGET_PERCENT} % până în ziua ${LAST_DAY}, folosită în calculele de mai jos, se află în acest interval.`,
          "Apa care pleacă din ou lasă loc camerei de aer din capătul rotunjit. Potrivit ghidului Cobb, dacă oul pierde prea puțină apă, camera de aer rămâne prea mică, iar puii ies lipicioși și eclozează greu; dacă pierde prea multă, puii se deshidratează, ies prea devreme și sunt mai ușori.",
          "Universitatea descrie aceleași două capete. La umiditate prea mare pe toată durata, puiul se poate îneca în apa rămasă în coajă; semnul este o crustă uscată în jurul nărilor și al ciocului. La umiditate prea mică în timpul eclozării, membranele se usucă și se lipesc de pui, care nu se mai poate roti în coajă.",
        ],
      },
      {
        h: "Calculul pentru un ou de 60 g",
        p: `${TARGET_PERCENT} % din ${EGG} g înseamnă ${grams(eggLoss)}. Oul trebuie deci să cântărească ${grams(targetWeight(EGG, LAST_DAY))} în ziua ${LAST_DAY}. Împărțit la ${LAST_DAY} zile, asta face ${grams(eggLoss / LAST_DAY)} pe zi.`,
        more: [
          "Calculul presupune o pierdere egală în fiecare zi. Ghidul Cobb arată că așa se comportă ouăle într-un incubator cu reglaje fixe: pierderea urmează o linie dreaptă de la pornire până la transfer.",
          `Formula pentru orice ou și orice zi: greutatea-țintă = greutatea de la pornire × (1 − 0,12 × ziua ÷ ${LAST_DAY}).`,
        ],
        table: {
          caption: `Greutatea-țintă la o pierdere de ${TARGET_PERCENT} % până în ziua ${LAST_DAY}`,
          head: [
            "Ziua",
            `Un ou de ${EGG} g`,
            `Tavă de ${TRAY_EGGS} de ouă (${TRAY} g)`,
            "Pierdere față de pornire",
          ],
          rows: [0, 4, 7, 10, 14, 18].map((day) => [
            String(day),
            grams(targetWeight(EGG, day)),
            whole(targetWeight(TRAY, day)),
            `${dec(lossPercent(EGG, targetWeight(EGG, day)))} %`,
          ]),
          note: "Calculat cu formula de mai sus; ziua 0 este ziua în care ouăle intră în incubator.",
        },
      },
      {
        h: "De ce se cântărește tava, nu oul",
        p: `Un singur ou pierde ${grams(eggLoss / LAST_DAY)} pe zi, mai puțin de un gram, deci nimic vizibil pe un cântar care arată din gram în gram. O tavă cu ${TRAY_EGGS} de ouă pierde ${whole(trayLoss / LAST_DAY)} pe zi și ${whole(trayLoss)} până în ziua ${LAST_DAY}, diferențe pe care orice cântar le arată.`,
        list: [
          "Cântărește tava goală și notează greutatea.",
          "Cântărește tava cu ouăle chiar înainte de a le pune în incubator și scade greutatea tăvii: aceasta este greutatea de la pornire.",
          "Repetă cântărirea la zile fixe, de exemplu în zilele de miraj, cu aceeași tavă și același cântar.",
          "Dacă scoți ouă la miraj, refă socoteala pentru cele rămase: din greutatea de la pornire scade greutatea medie a unui ou înmulțită cu numărul ouălor scoase, apoi cântărește tava fără ele. Altfel pierderea pare mai mare decât este. Rezultatul rămâne aproximativ, pentru că ouăle nu sunt egale.",
          `Ultima cântărire se face în ziua ${LAST_DAY}, înainte de a ridica umiditatea pentru eclozare.`,
        ],
        more: [
          "Cu un cântar de precizie, de 0,1 g, se pot urmări și câteva ouă numerotate, cântărite unul câte unul. Ouăle din aceeași tavă nu pierd toate la fel: ghidul Cobb notează că, la aceeași umiditate, pierderea diferă de la un ou la altul după porii cojii.",
        ],
      },
      {
        h: "Exemplu: tava este prea grea în ziua 7",
        p: `Tava de ${TRAY_EGGS} de ouă a pornit de la ${TRAY} g. În ziua ${CHECK_DAY} ar trebui să aibă ${whole(targetWeight(TRAY, CHECK_DAY))}, adică o pierdere de ${dec(plannedLoss)} %. Cântarul arată ${TRAY_MEASURED} g: pierderea reală este de ${dec(measuredLoss)} %.`,
        more: [
          `În ritmul acesta, pierderea din ziua ${LAST_DAY} ar fi ${dec(measuredLoss)} % × ${LAST_DAY} ÷ ${CHECK_DAY} = ${dec(projected)} %, sub capătul de jos al intervalului Cobb. Umiditatea a fost prea mare și trebuie coborâtă.`,
          `Ca tava să ajungă totuși la ${whole(targetWeight(TRAY, LAST_DAY))} în ziua ${LAST_DAY}, în cele ${LAST_DAY - CHECK_DAY} zile rămase ar trebui să piardă ${dec(needed)} g pe zi, față de ${whole(trayLoss / LAST_DAY)} cât era planul. Corecția se face treptat și se verifică la următoarea cântărire.`,
        ],
      },
      {
        h: "Cum corectezi umiditatea",
        p: "Universitatea citată explică mecanismul: umiditatea din incubator urcă atunci când crește suprafața de apă expusă și coboară când aceasta scade.",
        list: [
          "Ouăle pierd prea puțin (umiditate prea mare): micșorează suprafața de apă expusă, de exemplu cu o tavă mai mică.",
          "Ouăle pierd prea mult (umiditate prea mică): adaugă o a doua tavă cu apă sau un burete ud. Nu închide orificiile de aerisire ca să ții umezeala înăuntru: embrionii au nevoie de aer.",
          "Fă o singură schimbare o dată și cântărește din nou după câteva zile.",
        ],
        more: [
          "Într-un incubator fără ventilator, bine aerisit, sursa spune că umiditatea este rareori prea mare și că tava de apă ar trebui să acopere cel puțin jumătate din suprafața podelei în primele 18 zile.",
          "Manualul veterinar MSD notează că incubatoarele de uz casnic țin bine temperatura, dar slab umiditatea, și că tava de apă trebuie ținută plină ca umiditatea să rămână constantă. Cântărirea ouălor arată direct efectul umidității asupra lor, oricât de bine sau de prost o ține aparatul.",
        ],
      },
      {
        h: "Ce nu poate spune cântarul",
        p: `După ziua ${LAST_DAY} metoda se oprește: umiditatea se ridică oricum la cel puțin 65 % pentru eclozare, iar incubatorul nu se mai deschide.`,
        more: [
          "Cântărirea nu vede nici apa pierdută înainte de incubație. Ghidul Cobb estimează pierderea din timpul păstrării, în condiții bune, la aproximativ 0,5 % pe săptămână și cere să fie luată în calcul. Universitatea avertizează că ouăle uscate prea mult în timpul păstrării dau aceleași semne ca o umiditate prea mică în incubator.",
          "Ținta de 12 % este dată de surse pentru ouă de găină. Pentru alte specii, sursele citite pentru această pagină nu dau un procent.",
          "Fără cântar, rămâne metoda universității: la fiecare miraj se urmărește cum crește camera de aer și se corectează umiditatea după ea.",
        ],
      },
    ],
    faqs: [
      {
        q: "Cât trebuie să piardă în greutate un ou în incubator?",
        a: `Aproximativ ${TARGET_PERCENT} % din greutatea de la pornire, potrivit Universității de Stat din Mississippi. Ghidul Cobb dă ${dec(COBB_RANGE[0], 0)}–${dec(COBB_RANGE[1])} % până la transfer, la 18,5 zile. Pentru un ou de ${EGG} g, ${TARGET_PERCENT} % înseamnă ${grams(eggLoss)}.`,
      },
      {
        q: "De ce rămân puii lipiți de coajă?",
        a: "Sursele dau două cauze opuse. Dacă ouăle au pierdut prea puțină apă, puii ies lipicioși, cu resturi de membrană prinse de ei. Dacă umiditatea scade în timpul eclozării, de exemplu la deschiderea incubatorului, membranele se usucă și se lipesc de pui. Cântărirea până în ziua 18 o verifică pe prima; pe a doua o previi ținând incubatorul închis.",
      },
      {
        q: "Ce fac dacă ouăle au pierdut prea puțin în greutate?",
        a: "Cobori umiditatea micșorând suprafața de apă din incubator. Apoi cântărești din nou după câteva zile, ca să vezi dacă pierderea zilnică a crescut.",
      },
      {
        q: "Pot cântări ouăle cu un cântar de bucătărie?",
        a: `Da, dacă le cântărești împreună. Un ou de ${EGG} g pierde doar ${grams(eggLoss / LAST_DAY)} pe zi, dar o tavă de ${TRAY_EGGS} de ouă pierde ${whole(trayLoss / LAST_DAY)} pe zi.`,
      },
    ],
    sources: [
      {
        label:
          "Mississippi State University Extension, „Pipped eggs that do not hatch” (pierderea de aproximativ 12 %)",
        href: "https://extension.msstate.edu/agriculture/livestock/poultry/pipped-eggs-do-not-hatch",
      },
      {
        label:
          "T. W. Smith, „Care and Incubation of Hatching Eggs”, Mississippi State University (scăderea de 12 % și camera de aer)",
        href: "https://www.poultry.msstate.edu/pdf/extension/incubation.pdf",
      },
      {
        label:
          "Cobb, „Understanding Hatching Egg Moisture Loss” (10–12,5 % până la transfer, la 18,5 zile)",
        href: "https://www.cobbgenetics.com/assets/Cobb-Files/Egg-Moisture-Loss-Digital-4-2026.pdf",
        note: "ghid tehnic al unei firme de genetică avicolă, pentru stații de incubație",
      },
      {
        label:
          "Mississippi State University Extension, Publicația 1182, „Hatching Quality Chicks” (umiditatea și suprafața de apă)",
        href: "https://extension.msstate.edu/publications/hatching-quality-chicks",
      },
      {
        label:
          "Mississippi State University Extension, „Hatchery Management Guide for Game Bird and Small Poultry Flock Owners”",
        href: "https://extension.msstate.edu/agriculture/livestock/poultry/hatchery-management-guide-for-game-bird-and-small-poultry-flock-owners",
      },
      {
        label:
          "MSD Veterinary Manual, „Laying and Reproduction in Backyard Poultry”, secțiunea despre incubație",
        href: "https://www.msdvetmanual.com/exotic-and-laboratory-animals/backyard-poultry/laying-and-reproduction-in-backyard-poultry",
      },
      {
        label: "Calcul propriu",
        note: "greutățile-țintă, pierderea pe zi și exemplul din ziua 7, cu formulele din pagină, verificate prin test",
      },
    ],
    related: [
      { to: "/tabel-incubatie-specii", label: "Incubația pe specii: tabel" },
      { to: "/incubatie-oua-gaina", label: "Incubația ouălor de găină, zi cu zi" },
      { to: "/de-ce-nu-eclozeaza-ouale", label: "De ce nu eclozează ouăle" },
      { to: "/calculator-incubatie", label: "Calculator de incubație" },
      { to: "/oua-brahma-incubat", label: "Ouă Brahma de incubat" },
      { to: "/ghiduri", label: "Toate ghidurile" },
    ],
  };
}
