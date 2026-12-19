import type { GuideBody, GuideMeta } from "@/lib/guides";

export const meta: GuideMeta = {
  title: "Ouă cu coaja moale sau subțire: cauze și ce faci",
  description:
    "De ce apar ouă cu coaja moale: bilanțul de calciu calculat pentru 120 g de furaj, vitamina D3, vârsta, căldura și stresul. Semnele care cer medicul veterinar.",
  label: "Ouă cu coaja moale sau subțire",
  blurb: "Bilanț de calciu calculat, D3, vârstă, căldură și semnele de boală.",
  cluster: "gaini",
  published: "2026-12-18",
  verified: "2026-12-19",
  linkedFrom: ["/hranire-gaini-ouatoare", "/furaje-gaini"],
};

/** Site data: daily ration of a laying hen in src/routes/calculator-furaje.tsx. */
export const G_PER_DAY = 120;
/**
 * Calcium requirement in g per hen per day, LOHMANN BROWN-CLASSIC management guide,
 * tables 10–12 (phase 1: week 19 – approx. 50; phase 2: approx. 50–70; phase 3: after 70).
 */
export const LOHMANN_CA_G: [number, number, number] = [4.1, 4.4, 4.5];
/**
 * MSD Veterinary Manual (adapted from NRC 1994), laying hens at 100 g of feed per day:
 * 3.30% calcium for white-egg layers and 4.00% for brown-egg layers.
 */
export const MSD_CA_PCT_AT_100G = { white: 3.3, brown: 4.0 };
const LABEL_PCT = [1, 2, 3, 3.5, 4];
const INTAKES = [100, 110, 120, 130];

/** Grams of calcium eaten per day from `gFeed` grams of feed with `caPct` % calcium. */
export const calciumIntake = (gFeed: number, caPct: number) => (gFeed * caPct) / 100;
/** Calcium concentration (%) the feed needs so that `gFeed` grams supply `needG` grams. */
export const requiredPct = (needG: number, gFeed: number) => (needG / gFeed) * 100;
/** Share of the requirement covered, in percent. */
export const coverage = (intakeG: number, needG: number) => (intakeG / needG) * 100;
/** Grams of calcium still missing (0 when the requirement is covered). */
export const shortfall = (intakeG: number, needG: number) => Math.max(0, needG - intakeG);

const f1 = (n: number) => n.toFixed(1).replace(".", ",");
const f2 = (n: number) => n.toFixed(2).replace(".", ",");
const trim = (n: number) => String(Number(n.toFixed(2))).replace(".", ",");
const pct0 = (n: number) => `${Math.round(n)}%`;

export default function page(): GuideBody {
  const need = LOHMANN_CA_G[0];
  const msdBrown = calciumIntake(100, MSD_CA_PCT_AT_100G.brown);
  const msdWhite = calciumIntake(100, MSD_CA_PCT_AT_100G.white);
  return {
    intro: `După MSD Veterinary Manual, cele mai multe ouă cu coaja moale vin din ciocnirea a două ouă în oviduct, mai ales la găinile stresate. Când ouăle moi se țin lanț, primul lucru de verificat este calciul, pentru că se poate socoti de pe eticheta furajului. Din ${G_PER_DAY} g de furaj cu 3,5% calciu intră ${f1(calciumIntake(G_PER_DAY, 3.5))} g pe zi, cât cere o ouătoare în plin ouat; din același furaj amestecat pe jumătate cu grăunțe intră cam jumătate. Când ouăle moi apar deodată la multe găini, cauza poate fi o boală și se cheamă medicul veterinar.`,
    sections: [
      {
        h: "Bilanțul de calciu: cât intră și cât trebuie",
        p: `Ghidul LOHMANN BROWN-CLASSIC dă necesarul de calciu direct în grame pe găină pe zi: ${f2(LOHMANN_CA_G[0])} g până pe la 50 de săptămâni, ${f2(LOHMANN_CA_G[1])} g între 50 și 70 de săptămâni și ${f2(LOHMANN_CA_G[2])} g după aceea. MSD Veterinary Manual, cu valori preluate din tabelele NRC din 1994, ajunge la ${trim(msdBrown)} g pe zi pentru ouătoarele cu ou maro și la ${trim(msdWhite)} g pentru cele cu ou alb.`,
        more: [
          `Aportul se calculează din eticheta furajului: grame de furaj pe zi înmulțite cu procentul de calciu. Tabelul ia rația de ${G_PER_DAY} g din calculatorul de furaje al site-ului și o compară cu necesarul de ${f2(need)} g.`,
          "MSD socotește că formarea unui ou obișnuit cere aproximativ 2 g de calciu din hrană. Bilanțul de aici nu pornește de la ou, ci compară aportul zilnic cu necesarul zilnic din ghidul Lohmann.",
        ],
        table: {
          caption: `Calciu din ${G_PER_DAY} g de furaj pe zi, față de necesarul de ${f2(need)} g`,
          head: ["Calciu pe etichetă", "Calciu pe zi", "Acoperire", "Lipsă pe zi"],
          rows: LABEL_PCT.map((p) => {
            const got = calciumIntake(G_PER_DAY, p);
            return [
              `${trim(p)}%`,
              `${f2(got)} g`,
              pct0(coverage(got, need)),
              `${f2(shortfall(got, need))} g`,
            ];
          }),
          note: `Calciu pe zi = ${G_PER_DAY} g × procent / 100. Necesarul de ${f2(need)} g este cel din tabelul 10 al ghidului Lohmann (faza 1).`,
        },
      },
      {
        h: "De ce același furaj nu mai ajunge când găina mănâncă mai puțin",
        p: `Necesarul este în grame, nu în procente. Dacă găina mănâncă mai puțin, furajul trebuie să fie mai concentrat ca să aducă aceleași grame. Tabelul arată ce procent de calciu ar trebui să aibă furajul la diferite consumuri; valorile pentru 110 și 120 g sunt aceleași cu cele tipărite în ghidul Lohmann.`,
        more: [
          `Două situații din curte se văd direct în calcul. Pe căldură, găinile mănâncă mai puțin: la 100 g în loc de ${G_PER_DAY} g, un furaj cu 3,5% calciu aduce ${f1(calciumIntake(100, 3.5))} g în loc de ${f1(calciumIntake(G_PER_DAY, 3.5))} g. Iar când furajul de ouătoare se amestecă jumătate-jumătate cu grăunțe, cele ${G_PER_DAY / 2} g de furaj aduc ${f1(calciumIntake(G_PER_DAY / 2, 3.5))} g de calciu, adică ${pct0(coverage(calciumIntake(G_PER_DAY / 2, 3.5), need))} din necesar. MSD numește diluarea rației complete cu grăunțe printre greșelile obișnuite din gospodării.`,
        ],
        table: {
          caption: "Procent de calciu necesar în furaj, după consum și vârstă",
          head: [
            "Furaj pe zi",
            `Până la 50 săpt. (${f2(LOHMANN_CA_G[0])} g)`,
            `50–70 săpt. (${f2(LOHMANN_CA_G[1])} g)`,
            `După 70 săpt. (${f2(LOHMANN_CA_G[2])} g)`,
          ],
          rows: INTAKES.map((g) => [
            `${g} g`,
            ...LOHMANN_CA_G.map((n) => `${f2(requiredPct(n, g))}%`),
          ]),
          note: "Procent = necesar în grame / grame de furaj × 100. Limitele de vârstă sunt aproximative în ghid: schimbarea se face după producție, nu după calendar.",
        },
      },
      {
        h: "Calciul potrivit: particule mari, date separat",
        p: "Nu contează doar cantitatea. MSD recomandă ca 65–70% din calciul adăugat să fie calcar grosier, cu particule de 2–4 mm, iar ghidul Lohmann merge de la 70% calcar grosier (1,5–3,5 mm) în prima fază de ouat până la 85% în ultima și notează că acesta poate fi înlocuit în parte cu scoici.",
        more: [
          "Explicația din MSD: particulele mari rămân în pipotă și eliberează calciu treptat, inclusiv noaptea, când găina nu mănâncă, dar coaja se formează. Praful fin trece repede.",
          "Pentru gospodării, MSD recomandă scoici sau altă sursă de calciu cu particule mari, puse la discreție, separat de furaj. Așa păsările își pot acoperi nevoia atunci când o au.",
          "Un avertisment din aceeași sursă: furajul de ouătoare, cu 3,5–6% calciu, nu se dă puilor și puicuțelor care nu ouă încă, pentru că le poate strica rinichii definitiv.",
        ],
      },
      {
        h: "Vitamina D3 și celelalte cauze din hrană",
        p: "Vitamina D3 este necesară pentru absorbția calciului și a fosforului. MSD arată că lipsa ei strică coaja chiar dacă furajul are destul calciu și că efectul apare aproape imediat, înaintea scăderii ouatului, care urmează în 2–3 săptămâni.",
        list: [
          "Furaj vechi sau ținut la căldură: vitaminele se degradează. MSD dă pentru furaje și premixuri un termen obișnuit de 3–6 luni, mai scurt vara, și spune că lipsa de D3 este printre primele care se văd.",
          "Fosfor: calciul lucrează împreună cu fosforul disponibil, iar raportul dintre ele contează. Un amestec făcut în casă îl poate strica.",
          "Sare în exces: MSD notează că prea mult sodiu scade calitatea cojii, iar ghidul Lohmann avertizează că apa de băut prea sărată, de exemplu din fântână, poate strica durabil coaja.",
          "Mangan: lipsa lui apare în MSD printre cauzele ouălor cu coaja subțire.",
        ],
      },
      {
        h: "Vârsta, începutul ouatului, sperietura, căldura",
        p: "Unele ouă moi nu au legătură cu hrana. MSD explică cele mai multe ouă moi, turtite sau cu coajă dublă prin ciocnirea a două ouă în oviduct, atunci când un gălbenuș pornește prea repede după cel dinainte, și spune că astfel de ouă sunt mult mai dese la găinile stresate sau prinse brutal.",
        list: [
          "Găină bătrână: necesarul de calciu crește cu vârsta (vezi tabelul), iar ghidul Lohmann numește calitatea cojii cea mai mare problemă a efectivelor îmbătrânite.",
          "Puicuță la primele ouă: ghidul Lohmann prevede un furaj de tranziție, cu mai mult calciu, cu aproximativ 10 zile înainte de primul ou, tocmai ca păsările timpurii să aibă din ce face primele coji.",
          "Sperietură, prindere, mutare: un ou moale izolat după o zi agitată se potrivește cu explicația din MSD; urmărește doar dacă se repetă.",
          "Căldură: după MSD, găinile încep să resimtă căldura peste aproximativ 24 °C, beau mai mult și mănâncă mai puțin, deci primesc mai puțin calciu din același furaj. Gâfâitul scade în plus calciul liber din sânge.",
        ],
      },
      {
        h: "Când e semn de boală și chemi medicul veterinar",
        p: "MSD leagă o creștere vizibilă a numărului de ouă moi de câteva boli virale: bronșita infecțioasă, sindromul căderii ouatului (EDS ’76), boala de Newcastle, pneumovirusul aviar și gripa aviară. Diagnosticul și tratamentul sunt treaba medicului veterinar; pagina nu dă medicamente și doze.",
        list: [
          "Ouă moi, palide sau fără coajă la multe găini deodată, deși păsările par sănătoase: este tabloul descris de MSD pentru EDS ’76.",
          "Ouă moi sau deformate împreună cu strănut, tuse, horcăit ori o scădere mare a ouatului: MSD descrie la bronșita infecțioasă scăderi de până la 70% și coji subțiri, moi, zbârcite.",
          "Ouat oprit brusc, ouă cu formă sau culoare schimbată și albuș apos, cu sau fără semne nervoase: MSD le descrie la boala de Newcastle.",
          "Găini găsite căzute, care nu se pot ridica, sau moarte cu oul în ele: MSD le descrie la lipsa acută de calciu și la osteoporoza ouătoarelor.",
          "Ouăle moi continuă deși furajul este proaspăt, are calciul din tabel, iar scoicile stau la discreție.",
        ],
      },
      {
        h: "Ce faci, în ordine",
        p: "Pornește de la ce se verifică în cinci minute și lasă la urmă ce cere ajutor din afară.",
        list: [
          "Numără: un ou moale izolat sau mai multe, de la o găină sau de la mai multe, de câte zile.",
          "Citește pe eticheta furajului procentul de calciu și înmulțește-l cu gramele mâncate pe zi, ca în primul tabel.",
          "Dacă dai grăunțe pe lângă, socotește cât furaj complet mai mănâncă găina de fapt.",
          "Pune scoici sau calcar grosier într-un vas separat, la discreție.",
          "Verifică data fabricației și locul în care ții sacul; un furaj vechi sau încins și-a pierdut din vitamine.",
          "Vara, dă-le umbră, aer și apă rece; uită-te dacă mănâncă mai puțin.",
          "Dacă sunt multe ouă moi deodată, dacă scade ouatul sau apar semne de boală, sună medicul veterinar înainte de orice altceva.",
        ],
      },
    ],
    faqs: [
      {
        q: "De ce fac găinile ouă cu coaja moale?",
        a: `După MSD, cele mai multe ouă cu coaja moale apar când două ouă se ciocnesc în oviduct, mai ales după stres. Când se repetă, se verifică întâi calciul (${f1(LOHMANN_CA_G[0])}–${f1(LOHMANN_CA_G[2])} g pe zi după ghidul Lohmann) și vitamina D3, apoi vârsta, căldura și semnele de boală.`,
      },
      {
        q: "Cât calciu trebuie să aibă furajul de ouătoare?",
        a: `La ${G_PER_DAY} g de furaj pe zi, ${f2(requiredPct(LOHMANN_CA_G[0], G_PER_DAY))}% acoperă necesarul de ${f2(LOHMANN_CA_G[0])} g, iar după 70 de săptămâni e nevoie de ${f2(requiredPct(LOHMANN_CA_G[2], G_PER_DAY))}%. Dacă găina mănâncă doar 100 g, procentele urcă la ${f2(requiredPct(LOHMANN_CA_G[0], 100))}% și ${f2(requiredPct(LOHMANN_CA_G[2], 100))}%.`,
      },
      {
        q: "Ajung scoicile sau trebuie și furaj de ouătoare?",
        a: "Scoicile completează, nu înlocuiesc. MSD le recomandă la discreție, ca supliment la o rație completă, iar vitamina D3 și fosforul vin din furaj.",
      },
      {
        q: "Un singur ou moale e motiv de îngrijorare?",
        a: "MSD explică cele mai multe ouă cu coaja moale prin ciocnirea a două ouă în oviduct, mai des la găinile stresate sau prinse brutal. Se cercetează cauza când ouăle moi se repetă sau apar la mai multe găini.",
      },
      {
        q: "Când chem medicul veterinar pentru ouă cu coaja moale?",
        a: "Când apar deodată la multe găini, când vin împreună cu scăderea ouatului, cu strănut, tuse sau semne nervoase, ori când găsești găini căzute care nu se pot ridica.",
      },
    ],
    sources: [
      {
        label:
          "LOHMANN BROWN-CLASSIC Layers, Management Guide (cage housing), cap. Nutrition, tabelele 8 și 10–12",
        href: "https://lohmann-breeders.com/files/downloads/MG/Cage/LB_MG_Cage_LB-Classic_EN.pdf",
        note: "necesarul de calciu în g pe găină pe zi, calcar grosier, furajul dinaintea ouatului, apa sărată",
      },
      {
        label: "MSD Veterinary Manual, Nutritional Requirements of Poultry",
        href: "https://www.msdvetmanual.com/poultry/nutrition-and-management-poultry/nutritional-requirements-of-poultry",
        note: "tabelul pentru ouătoare la diferite consumuri (adaptat după NRC 1994), sodiul, vitamina D3",
      },
      {
        label: "MSD Veterinary Manual, Mineral Deficiencies in Poultry",
        href: "https://www.msdvetmanual.com/poultry/nutrition-and-management-poultry/mineral-deficiencies-in-poultry",
        note: "calciu, calcar grosier 2–4 mm, mangan",
      },
      {
        label: "MSD Veterinary Manual, Vitamin Deficiencies in Poultry",
        href: "https://www.msdvetmanual.com/poultry/nutrition-and-management-poultry/vitamin-deficiencies-in-poultry",
        note: "vitamina D3 și calitatea cojii",
      },
      {
        label: "MSD Veterinary Manual, Defective or Abnormal Eggs in Poultry",
        href: "https://www.msdvetmanual.com/poultry/disorders-of-the-reproductive-system-in-poultry/defective-or-abnormal-eggs-in-poultry",
        note: "ciocnirea ouălor în oviduct, stresul, bolile virale",
      },
      {
        label: "MSD Veterinary Manual, Calcium Metabolism Problems in Hens",
        href: "https://www.msdvetmanual.com/poultry/disorders-of-the-reproductive-system-in-poultry/calcium-metabolism-problems-in-hens",
        note: "lipsa acută de calciu, osteoporoza, efectul gâfâitului",
      },
      {
        label: "MSD Veterinary Manual, Management of Backyard Poultry",
        href: "https://www.msdvetmanual.com/exotic-and-laboratory-animals/backyard-poultry/management-of-backyard-poultry",
        note: "furaj vechi, diluarea rației, furajul de ouătoare la puicuțe, căldura",
      },
      {
        label: "MSD Veterinary Manual, Common Management-Related Problems in Backyard Poultry",
        href: "https://www.msdvetmanual.com/exotic-and-laboratory-animals/backyard-poultry/common-management-related-problems-in-backyard-poultry",
        note: "scoici și calciu cu particule mari, la discreție",
      },
      {
        label: "MSD Veterinary Manual, Egg Drop Syndrome ’76",
        href: "https://www.msdvetmanual.com/poultry/egg-drop-syndrome-76/egg-drop-syndrome-76",
      },
      {
        label: "MSD Veterinary Manual, Infectious Bronchitis in Chickens",
        href: "https://www.msdvetmanual.com/poultry/infectious-bronchitis/infectious-bronchitis-in-chickens",
      },
      {
        label: "MSD Veterinary Manual, Newcastle Disease in Poultry",
        href: "https://www.msdvetmanual.com/poultry/newcastle-disease-and-other-avian-paramyxovirus-infections/newcastle-disease-in-poultry",
      },
      {
        label: `Rația de ${G_PER_DAY} g pe zi`,
        note: "constanta calculatorului de furaje al site-ului",
      },
      { label: "Calcul propriu", note: "formulele din notele tabelelor, verificate prin test" },
    ],
    related: [
      { to: "/hranire-gaini-ouatoare", label: "Hrănirea găinilor ouătoare" },
      { to: "/de-ce-nu-oua-gainile", label: "De ce nu ouă găinile" },
      { to: "/furaje-gaini", label: "Furaje pentru găini" },
      { to: "/depozitare-furaje", label: "Depozitarea furajelor" },
      { to: "/calculator-furaje", label: "Calculator de furaje" },
      { to: "/ghiduri", label: "Toate ghidurile" },
    ],
  };
}
