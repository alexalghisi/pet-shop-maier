import type { GuideBody, GuideMeta } from "@/lib/guides";

export const meta: GuideMeta = {
  title: "De ce nu ouă găinile: 9 cauze, în ordinea verificării",
  description:
    "Nouă cauze pentru care găinile nu ouă, de la vârstă și lumină până la boală, fiecare cu ce verifici în curte și cu sursa din care vine. Fără doze de medicamente.",
  label: "De ce nu ouă găinile",
  blurb: "Nouă cauze luate pe rând, fiecare cu verificarea ei din curte.",
  cluster: "gaini",
  published: "2026-12-18",
  verified: "2026-12-19",
  linkedFrom: ["/hranire-gaini-ouatoare", "/furaje-gaini", "/furajare-iarna"],
};

/** Site data: daily ration of a laying hen in src/routes/calculator-furaje.tsx. */
export const G_PER_DAY = 120;
/**
 * Mean day length at Gilău in June and December and the hours missing up to 14 h in December,
 * as shown on /lumina-in-cotet-iarna (the test file checks them against that page's formula).
 */
export const DAY_JUNE_H = 15.8;
export const DAY_DECEMBER_H = 8.6;
export const LIGHT_TARGET_H = 14;
/** LOHMANN BROWN-CLASSIC guide: age at 50% production, in days. */
export const AGE_50PCT_DAYS: [number, number] = [140, 145];
/** MSD, Management of Backyard Poultry: parts of water drunk per part of feed eaten. */
export const WATER_PER_FEED: [number, number] = [1.5, 3.5];
/** MSD nutrient table (after NRC 1994), brown-egg layers eating 120 g a day: % protein. */
export const PROTEIN_PCT_AT_120G = 15;

/** Whole weeks and tenths for an age in days. */
export const weeks = (days: number) => days / 7;
/** Millilitres of water per day for `gFeed` grams of feed at `ratio` parts of water per part of feed. */
export const waterMl = (gFeed: number, ratio: number) => gFeed * ratio;
/** Grams of protein per day in `gFeed` grams of feed with `pct` % protein. */
export const proteinG = (gFeed: number, pct: number) => (gFeed * pct) / 100;
/** Grams of feed eaten per hen per day, from the kilograms that left the feeder in `days` days. */
export const feedPerHen = (kgUsed: number, hens: number, days: number) =>
  (kgUsed * 1000) / hens / days;

const f1 = (n: number) => n.toFixed(1).replace(".", ",");
const int = (n: number) => String(Math.round(n));

export default function page(): GuideBody {
  const need = proteinG(G_PER_DAY, PROTEIN_PCT_AT_120G);
  return {
    intro: `Când găinile nu ouă, cauzele se iau de la cele care nu cer nimic (vârsta, ziua scurtă, năpârlirea) spre cele care cer medicul veterinar. Lista de mai jos are nouă cauze, în ordinea în care merită verificate, fiecare cu ce spun ghidul Lohmann sau MSD Veterinary Manual și cu ce poți controla singur în curte. La Gilău, de exemplu, ziua medie din decembrie are ${f1(DAY_DECEMBER_H)} ore, cu ${f1(LIGHT_TARGET_H - DAY_DECEMBER_H)} mai puțin decât cele ${LIGHT_TARGET_H} ore din programele de lumină pentru ouătoare.`,
    sections: [
      {
        h: "1. Vârsta: prea tinere sau la capătul unui ciclu",
        p: `Hibridul LOHMANN BROWN-CLASSIC ajunge, după ghidul producătorului, la 50% ouat la ${AGE_50PCT_DAYS[0]}–${AGE_50PCT_DAYS[1]} de zile, adică la ${f1(weeks(AGE_50PCT_DAYS[0])).replace(",0", "")}–${int(weeks(AGE_50PCT_DAYS[1]))} săptămâni. Cifra este a unui hibrid de mare producție; pentru alte rase întreabă vânzătorul, sursele citite nu dau valori. La celălalt capăt, MSD arată că, ținute cu lumină suplimentară, cele mai multe găini ouă aproximativ un an și apoi intră în năpârlire.`,
        list: [
          "Află data eclozării. Dacă un hibrid de mare producție ajunge la 50% ouat abia la 20–21 de săptămâni, o puicuță mai tânără poate pur și simplu să nu fi început.",
          "Nu grăbi ouatul. MSD leagă intrarea prea timpurie în ouat de ouă blocate și de prolaps.",
          "La găinile de peste un an, treci la punctele 2 și 3 înainte de a căuta o boală.",
        ],
      },
      {
        h: "2. Lumina: ziua a scăzut sub 14 ore",
        p: `MSD scrie că păsările din gospodărie ținute doar la lumină naturală se opresc din ouat când scade numărul orelor de lumină. Programul Lohmann ține ${LIGHT_TARGET_H} ore de lumină pe zi în perioada de ouat, iar MSD dă 14–16 ore la vârf. La Gilău, ziua medie scade de la ${f1(DAY_JUNE_H)} ore în iunie la ${f1(DAY_DECEMBER_H)} ore în decembrie și coboară sub 14 ore după 20 august.`,
        list: [
          "Uită-te la calendar: dacă ouatul a scăzut treptat din septembrie încolo, la toate găinile, lumina este prima suspectă.",
          "Verifică și câtă lumină intră efectiv în coteț: durata calculată este cea de afară, sub cer liber.",
          "Dacă ai deja bec, verifică temporizatorul. Ghidul Lohmann cere ca orele de lumină să nu scadă niciodată în perioada de ouat; un bec ars sau un ceas dereglat face exact asta.",
          "Orele de adăugat în fiecare lună sunt în ghidul despre lumina în coteț.",
        ],
      },
      {
        h: "3. Năpârlirea: pene pe jos, cuibar gol",
        p: "După MSD, găinile ținute la lumină naturală intră în năpârlire odată cu scurtarea zilei, iar perioada durează de obicei 3–4 luni, uneori mai mult. Același manual spune că toate găinile ar trebui să năpârlească cel puțin o dată pe an. Nu este o boală și nu se tratează.",
        list: [
          "Caută pene căzute în coteț și tuleie noi care cresc în locul lor.",
          "Uită-te la piele. MSD pune căderea penelor pe seama năpârlirii doar când nu vine cu insecte, cu piele roșie sau roasă, cu hrană slabă ori cu răni; dacă vezi vreuna dintre ele, treci la punctele 4 și 7.",
          "Nu te aștepta la ouă până spre primăvară: după MSD, semnalul care repornește ouatul la găinile năpârlite este ziua care se lungește.",
        ],
      },
      {
        h: "4. Hrana: prea puțină proteină, energie sau sare",
        p: `MSD spune că lipsa oricărui aminoacid esențial scade mărimea ouălor sau ouatul, iar o rație prea săracă în energie oprește ovulația. Printre semnele unei hrane prea diluate, manualul trece ouatul rar sau absent și pierderea penelor. Ca reper, tabelul lui pentru ouătoarele cu ou maro cere ${PROTEIN_PCT_AT_120G}% proteină la ${G_PER_DAY} g de furaj pe zi, adică ${int(need)} g de proteină pe zi; ghidul Lohmann socotește un consum de 110–120 g pe zi.`,
        more: [
          "Greșelile pe care MSD le numește obișnuite în gospodării: rația completă diluată cu grăunțe sau resturi, furaj vechi în care vitaminele s-au degradat și furaj nepotrivit cu vârsta. Tot acolo: găinile hrănite mai ales cu grăunțe și resturi de la masă se îngrașă și pot face ficat gras, care se arată printr-o scădere bruscă a ouatului.",
        ],
        list: [
          `Citește proteina de pe etichetă și înmulțește cu gramele mâncate: ${G_PER_DAY} g × ${PROTEIN_PCT_AT_120G}% = ${int(need)} g.`,
          `Cântărește cât furaj pleacă într-o săptămână și împarte la găini și la 7. Exemplu: ${f1(8.4)} kg la 10 găini înseamnă ${int(feedPerHen(8.4, 10, 7))} g pe zi.`,
          "Socotește cât din ce mănâncă este furaj complet și cât grăunțe.",
          "Verifică data de pe sac și mirosul furajului.",
          "La amestecurile făcute în casă, verifică sarea: MSD trece ouatul scăzut printre semnele lipsei de sodiu.",
          "Pentru calciu și ouă cu coaja moale, vezi ghidul separat.",
        ],
      },
      {
        h: "5. Apa: înghețată, murdară sau terminată",
        p: `MSD notează că peste 12 ore fără apă afectează ouatul și că păsările nu mănâncă dacă nu au destulă apă. Tot MSD dă 1,5–3,5 părți de apă la o parte de furaj: la ${G_PER_DAY} g de furaj, între ${int(waterMl(G_PER_DAY, WATER_PER_FEED[0]))} și ${int(waterMl(G_PER_DAY, WATER_PER_FEED[1]))} ml de găină pe zi, mai mult pe căldură.`,
        list: [
          "Iarna, verifică adăpătoarea dimineața: apa înghețată peste noapte înseamnă ore fără apă exact când găinile se trezesc.",
          `Măsoară cât torni și cât rămâne: 10 găini au nevoie de ${f1((waterMl(G_PER_DAY, WATER_PER_FEED[0]) * 10) / 1000)}–${f1((waterMl(G_PER_DAY, WATER_PER_FEED[1]) * 10) / 1000)} litri pe zi.`,
          "Spală vasul; MSD cere apă curată și rece, la dispoziție tot timpul.",
        ],
      },
      {
        h: "6. Stresul și înghesuiala",
        p: "MSD enumeră printre cauzele frecvente ale regresiei ovarului greutatea corporală mică, reducerea hranei, suprapopularea și lipsa locului la hrănitoare, iar stresul sever vine adesea cu năpârlire și slăbire. Căldura intră tot aici: după MSD, găinile resimt căldura peste aproximativ 24 °C și mănâncă mai puțin.",
        list: [
          "Numără găinile pe metru pătrat. Reperele sunt 9 pe m² în Directiva 1999/74/CE și 6 pe m² în Regulamentul (UE) 2020/464, pentru creșterea ecologică; calculul pe număr de păsări este în ghidul despre dimensiunile cotețului.",
          "Măsoară hrănitoarea: directiva cere cel puțin 10 cm de hrănitoare liniară (sau 4 cm de hrănitoare circulară) pentru fiecare găină.",
          "Uită-te la masă dacă sunt găini alungate de la hrănitoare și dacă sunt mai slabe decât restul.",
          "Gândește-te ce s-a schimbat în ultimele săptămâni: păsări noi, mutare, prinderi repetate. MSD leagă condițiile stresante și prinderea brutală de ouăle anormale.",
        ],
      },
      {
        h: "7. Paraziții externi: căpușe roșii și păduchi",
        p: "După MSD, infestările mari cu căpușa roșie a păsărilor sau cu acarianul nordic scad ouatul și pot duce la anemie și moarte. Căpușa roșie se hrănește doar noaptea; ziua stă în cuibare, în crăpături și acolo unde stinghia se sprijină pe suport. Păduchii de corp, în număr mare, scad și ei ouatul.",
        list: [
          "Intră noaptea în coteț cu o lanternă și uită-te pe stinghii și pe păsări.",
          "Ziua, caută în crăpături, sub stinghii și în spatele cuibarelor.",
          "Prinde o găină și desfă penele din jurul cloacei și de sub aripi: acolo indică MSD ouăle de păduchi și paraziții în mișcare.",
          "Pentru tratament, cere medicului veterinar un produs autorizat pentru găini ouătoare; pagina nu dă substanțe și doze.",
        ],
      },
      {
        h: "8. Ouă ascunse, ouă mâncate, cloșcă",
        p: "Uneori găinile ouă, dar ouăle nu ajung în coș. Ghidul Lohmann pentru sisteme alternative avertizează că locurile întunecate aflate departe de cuibare atrag ouatul pe jos și că un singur ou lăsat nestrâns le îndeamnă și pe altele să ouă în locul greșit. MSD descrie și cloșca: o găină care se oprește din ouat ca să stea pe cuib, chiar și pe unul gol, și care poate rămâne așa 3–4 săptămâni.",
        list: [
          "Caută prin colțuri, sub tufe, în șopron, în fân.",
          "Numără cuibarele: directiva și norma ecologică merg pe un cuibar la 7 găini, ghidul Lohmann pe unul la 4.",
          "Strânge ouăle zilnic, inclusiv pe cele de pe jos.",
          "Uită-te după coji și urme de gălbenuș în cuibar. MSD notează că ouăle cu coaja subțire sunt fragile și păsările tind să le mănânce.",
          "Dacă o găină stă toată ziua pe cuib și se apără, e cloșcă. MSD spune că, mutată într-o cușcă de sârmă, de obicei renunță în mare parte la cloceală în 2–3 zile.",
        ],
      },
      {
        h: "9. Boala: când chemi medicul veterinar",
        p: "Mai multe boli virale se văd întâi în cuibar. MSD descrie la bronșita infecțioasă scăderi ale ouatului de până la 70%, cu revenire care poate dura până la 8 săptămâni, iar la boala de Newcastle ouat întrerupt sau oprit complet. Manualul avertizează și că păsările își ascund boala, deci primele semne sunt greu de văzut.",
        list: [
          "Ouatul scade brusc, în câteva zile, la tot efectivul.",
          "Apar strănut, tuse, horcăit, ochi sau față umflate.",
          "Ouăle au coaja moale, palidă, zbârcită sau lipsesc cojile cu totul.",
          "Păsări apatice, care mănâncă sau beau altfel decât de obicei, cu pene murdare în jurul cloacei, cu găinaț schimbat ori cu scurgeri la ochi și la nări: sunt semnele timpurii de boală din lista MSD.",
          "O găină matură pare perfect sănătoasă, dar nu ouă deloc: MSD descrie astfel găinile cu oviductul nefuncțional după infecții.",
        ],
        more: [
          "Semnele de mai jos cer medicul veterinar, nu alt furaj. Până vine, separă păsările bolnave dacă poți. Diagnosticul nu se pune după ureche, iar medicamentele pentru păsări ale căror ouă se mănâncă se dau doar la recomandarea lui.",
        ],
      },
      {
        h: "Ordinea, pe scurt",
        p: "Primele trei puncte se verifică fără să atingi vreo pasăre și explică oprirea de toamnă și iarnă descrisă de MSD la efectivele ținute la lumină naturală. Următoarele cinci se verifică în coteț, cu cântarul, metrul și lanterna. Ultimul se lasă medicului veterinar.",
        table: {
          caption: "Cele nouă cauze și verificarea fiecăreia",
          head: ["Cauza", "Ce verifici", "Sursa"],
          rows: [
            ["1. Vârsta", "data eclozării", "Lohmann, MSD"],
            ["2. Lumina", "luna din an, fereastra, temporizatorul", "Lohmann, MSD, calcul"],
            ["3. Năpârlirea", "pene căzute, tuleie noi, piele curată", "MSD"],
            [
              "4. Hrana",
              "proteina de pe etichetă, grame mâncate, vechimea furajului",
              "MSD, Lohmann",
            ],
            ["5. Apa", "adăpătoare înghețată, goală sau murdară", "MSD"],
            [
              "6. Stresul",
              "găini pe m², loc la hrănitoare, schimbări recente",
              "MSD, Directiva 1999/74/CE",
            ],
            ["7. Paraziții", "stinghii noaptea, crăpături, penele de la cloacă", "MSD"],
            ["8. Ouă ascunse, cloșcă", "colțuri întunecate, cuibare, coji mâncate", "Lohmann, MSD"],
            ["9. Boala", "scădere bruscă, semne respiratorii, ouă deformate", "MSD"],
          ],
          note: "Tabelul rezumă secțiunile de mai sus; sursele complete sunt la sfârșitul paginii.",
        },
      },
    ],
    faqs: [
      {
        q: "De ce nu ouă găinile iarna?",
        a: `În primul rând din cauza zilei scurte: MSD arată că găinile ținute la lumină naturală se opresc din ouat când scad orele de lumină și intră în năpârlire. La Gilău, ziua medie din decembrie are ${f1(DAY_DECEMBER_H)} ore, față de cele ${LIGHT_TARGET_H} din programele de lumină pentru ouătoare.`,
      },
      {
        q: "Cât durează năpârlirea la găini?",
        a: "De obicei 3–4 luni la găinile ținute la lumină naturală, uneori mai mult, după MSD Veterinary Manual.",
      },
      {
        q: "La ce vârstă încep găinile să ouă?",
        a: `Hibridul LOHMANN BROWN-CLASSIC ajunge la 50% ouat la ${AGE_50PCT_DAYS[0]}–${AGE_50PCT_DAYS[1]} de zile, adică în jur de 20–21 de săptămâni. Pentru alte rase, sursele citite nu dau cifre; întreabă crescătorul de la care ai luat păsările.`,
      },
      {
        q: "Găinile mele mănâncă bine, dar nu ouă. De ce?",
        a: "Verifică pe rând vârsta, lumina și năpârlirea, apoi ce mănâncă de fapt: o rație completă diluată cu grăunțe aduce prea puțină proteină. Caută și ouă ascunse sau o cloșcă. Dacă pasărea pare sănătoasă și tot nu ouă, poate avea o problemă de oviduct și se arată medicului veterinar.",
      },
      {
        q: "Pot da ceva găinilor ca să ouă mai repede?",
        a: "Sursele citite nu susțin niciun produs-minune. Ce ajută este o rație completă, apă la discreție, lumină de 14 ore și spațiu destul; pentru boli și paraziți, tratamentul îl stabilește medicul veterinar.",
      },
    ],
    sources: [
      {
        label:
          "LOHMANN BROWN-CLASSIC Layers, Management Guide (cage housing), p. 7 (date de producție), cap. Nutrition și Lighting",
        href: "https://lohmann-breeders.com/files/downloads/MG/Cage/LB_MG_Cage_LB-Classic_EN.pdf",
        note: "vârsta la 50% ouat, consumul de 110–120 g, programul de 14 ore",
      },
      {
        label:
          "LOHMANN Management Guide, Alternative Systems, Nest box & Floor egg management, p. 28",
        href: "https://lohmann-breeders.com/files/downloads/MG/Alternative%20breeds/LB_MG_Alternative%20Haltung_Printversion_EN_06.21_V02-24_high.pdf",
        note: "ouatul pe jos, cuibare",
      },
      {
        label: "MSD Veterinary Manual, Laying and Reproduction in Backyard Poultry",
        href: "https://www.msdvetmanual.com/exotic-and-laboratory-animals/backyard-poultry/laying-and-reproduction-in-backyard-poultry",
        note: "lumina naturală, năpârlirea, cloșca",
      },
      {
        label: "MSD Veterinary Manual, Management of Backyard Poultry",
        href: "https://www.msdvetmanual.com/exotic-and-laboratory-animals/backyard-poultry/management-of-backyard-poultry",
        note: "apă, greșeli de hrănire, căldură",
      },
      {
        label: "MSD Veterinary Manual, Common Management-Related Problems in Backyard Poultry",
        href: "https://www.msdvetmanual.com/exotic-and-laboratory-animals/backyard-poultry/common-management-related-problems-in-backyard-poultry",
        note: "ficat gras, ouă blocate, prolaps, semne timpurii de boală",
      },
      {
        label: "MSD Veterinary Manual, Management of Laying Chickens",
        href: "https://www.msdvetmanual.com/poultry/nutrition-and-management-poultry/management-of-laying-chickens",
        note: "14–16 ore de lumină la vârful de ouat",
      },
      {
        label: "MSD Veterinary Manual, Nutritional Requirements of Poultry",
        href: "https://www.msdvetmanual.com/poultry/nutrition-and-management-poultry/nutritional-requirements-of-poultry",
        note: "tabelul pentru ouătoare (după NRC 1994), apa",
      },
      {
        label: "MSD Veterinary Manual, Protein, Amino Acid, and Energy Deficiencies in Poultry",
        href: "https://www.msdvetmanual.com/poultry/nutrition-and-management-poultry/protein-amino-acid-and-energy-deficiencies-in-poultry",
      },
      {
        label: "MSD Veterinary Manual, Mineral Deficiencies in Poultry",
        href: "https://www.msdvetmanual.com/poultry/nutrition-and-management-poultry/mineral-deficiencies-in-poultry",
        note: "sodiu",
      },
      {
        label: "MSD Veterinary Manual, Oophoritis and Ovarian Regression in Poultry",
        href: "https://www.msdvetmanual.com/poultry/disorders-of-the-reproductive-system-in-poultry/oophoritis-and-ovarian-regression-in-poultry",
        note: "suprapopulare, lipsa locului la hrănitoare, stres",
      },
      {
        label: "MSD Veterinary Manual, False Laying in Poultry",
        href: "https://www.msdvetmanual.com/poultry/disorders-of-the-reproductive-system-in-poultry/false-laying-in-poultry",
        note: "găini care par sănătoase și nu ouă",
      },
      {
        label: "MSD Veterinary Manual, Defective or Abnormal Eggs in Poultry",
        href: "https://www.msdvetmanual.com/poultry/disorders-of-the-reproductive-system-in-poultry/defective-or-abnormal-eggs-in-poultry",
        note: "ouă anormale după stres și prindere brutală",
      },
      {
        label: "MSD Veterinary Manual, Mites of Poultry",
        href: "https://www.msdvetmanual.com/poultry/arthropods-in-poultry/mites-of-poultry",
        note: "căpușa roșie și acarianul nordic: unde se ascund, cum se caută",
      },
      {
        label: "MSD Veterinary Manual, Lice of Poultry",
        href: "https://www.msdvetmanual.com/poultry/arthropods-in-poultry/lice-of-poultry",
        note: "păduchele de corp, examinarea în jurul cloacei și sub aripi",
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
        label: "MSD Veterinary Manual, Egg Drop Syndrome ’76",
        href: "https://www.msdvetmanual.com/poultry/egg-drop-syndrome-76/egg-drop-syndrome-76",
        note: "ouă cu coaja subțire, mâncate de păsări",
      },
      {
        label: "Directiva 1999/74/CE, art. 4 alin. (1)",
        href: "https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:01999L0074-20191214",
        note: "densitate, hrănitoare, cuibare; versiunea consolidată din 14.12.2019",
      },
      {
        label: "Regulamentul de punere în aplicare (UE) 2020/464, anexa I partea IV punctul 3",
        href: "https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:02020R0464-20211125",
        note: "producția ecologică: 6 găini pe m², 7 găini pe cuib; versiunea consolidată din 25.11.2021",
      },
      {
        label: "Durata zilei la Gilău și rația de 120 g",
        note: "calculul din ghidul /lumina-in-cotet-iarna și constanta calculatorului de furaje al site-ului; verificate prin test",
      },
    ],
    related: [
      { to: "/lumina-in-cotet-iarna", label: "Lumina în coteț iarna" },
      { to: "/oua-cu-coaja-moale", label: "Ouă cu coaja moale sau subțire" },
      { to: "/cotet-gaini-dimensiuni", label: "Coteț pentru găini: dimensiuni" },
      { to: "/hranire-gaini-ouatoare", label: "Hrănirea găinilor ouătoare" },
      { to: "/cat-costa-un-ou-de-casa", label: "Cât costă un ou de casă" },
      { to: "/furaje-gaini", label: "Furaje pentru găini" },
      { to: "/calculator-furaje", label: "Calculator de furaje" },
      { to: "/ghiduri", label: "Toate ghidurile" },
    ],
  };
}
