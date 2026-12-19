import type { GuideBody, GuideMeta } from "@/lib/guides";

export const meta: GuideMeta = {
  title: "De ce nu eclozează ouăle: tabel de diagnostic",
  description:
    "Ou limpede, inel de sânge, pui mort în coajă, ou ciocnit din care nu iese nimic, pui lipicioși: ce cauze probabile are fiecare semn și ce verifici la incubator.",
  label: "De ce nu eclozează ouăle",
  blurb:
    "Tabel de la semn la cauză: ce arată ouăle neeclozate și puii slabi despre temperatură, umiditate, aerisire, întoarcere și ouăle puse.",
  cluster: "incubatie",
  published: "2026-12-18",
  verified: "2026-12-19",
  linkedFrom: ["/oua-brahma-incubat", "/pui-brahma"],
};

/** The sources print °F; the page shows °C computed from them. */
export const fToC = (f: number) => ((f - 32) * 5) / 9;

const dec1 = (n: number) => n.toFixed(1).replace(".", ",");
const whole = (n: number) => String(Math.round(n));

export default function page(): GuideBody {
  const storage = `${whole(fToC(50))}–${whole(fToC(65))} °C`;

  return {
    intro:
      "Momentul în care s-a oprit dezvoltarea spune de obicei unde este greșeala: un ou limpede trimite spre cocoș și spre păstrarea ouălor, un embrion mort devreme spre temperatură, iar un pui format care nu a ieșit spre aerisire și umiditate. Tabelul de mai jos leagă fiecare semn de cauzele pe care le dau pentru el ghidurile Universității de Stat din Mississippi și manualul veterinar MSD.",
    sections: [
      {
        h: "Întâi află în ce stadiu s-au oprit ouăle",
        p: "Manualul MSD notează că examinarea embrionilor morți dă indicii despre cauză. După ce eclozarea s-a încheiat, ouăle rămase se sparg pe rând și se împart în grupe; numărul din fiecare grupă arată unde s-a pierdut cel mai mult.",
        list: [
          "Ou limpede, fără nicio urmă de dezvoltare.",
          "Inel de sânge sau embrion foarte mic.",
          "Embrion mort devreme: încă fără pene. Potrivit descrierii universității, penele încep să se formeze în ziua a opta, iar după ziua a zecea se văd.",
          "Pui complet format, mort fără să fi ciocnit coaja. În ziua 19 sacul vitelin abia începe să intre în corp; în ziua 20 este tras complet înăuntru.",
          "Ou ciocnit, cu puiul mort sau încă viu înăuntru.",
        ],
        more: [
          "Ouăle limpezi și cele cu inel de sânge se pot găsi mai devreme, la miraj, și se scot din incubator. Manualul MSD amintește că ouăle moarte lăsate înăuntru pot exploda.",
        ],
      },
      {
        h: "Tabel: ce vezi la ouă și ce înseamnă",
        p: "Cauzele sunt trecute în ordinea din tabelele de depanare ale surselor. Pentru același semn pot fi mai multe, așa că se verifică pe rând.",
        table: {
          caption: "Ouă neeclozate: de la semn la cauză",
          head: ["Ce vezi", "Cauze probabile", "Ce verifici"],
          rows: [
            [
              "Ou limpede la miraj și la spargere",
              "Ou nefecundat: prea puțini cocoși, cocoși bătrâni, slabi sau sterili, păsări bolnave ori înghesuite. Ouă păstrate prea mult sau prea la rece.",
              `Cocoșul și numărul de găini pe cocoș. Ouă strânse zilnic, ținute la ${storage} și puse la incubat în cel mult 7–10 zile.`,
            ],
            [
              "Inel de sânge",
              "Păstrare greșită a ouălor sau temperatură greșită în incubator. Hrană dezechilibrată la păsările de la care vin ouăle.",
              "Exactitatea termometrului, termostatul și alimentarea cu curent a incubatorului.",
            ],
            [
              "Mulți embrioni morți devreme",
              "Temperatură greșită, de cele mai multe ori prea mare. Întoarcere prea rară. Aerisire slabă. Părinți înrudiți îndeaproape. Boli transmise prin ou, cum sunt salmonelozele.",
              "Temperatura de două ori pe zi; întoarcere de cel puțin trei ori pe zi; ouă din efective sănătoase.",
            ],
            [
              "Pui format, mort fără să ciocnească (zilele 19–21)",
              "Aerisire redusă în ultimele zile: embrionii se sufocă. Manualul MSD adaugă oscilațiile mari de temperatură și umiditatea nepotrivită.",
              "Dacă orificiile au fost închise ca să crească umiditatea. Potrivit ghidului universității pentru loturi mici, embrionii sufocați nu sunt deshidratați și nu stau în poziție greșită.",
            ],
            [
              "Ou ciocnit, pui mort în coajă",
              "Umiditate prea mică la eclozare. Aerisire slabă. Embrion așezat greșit, din cauza poziției oului sau a întoarcerii. Umiditate prea mare pe toată durata: puiul se îneacă în lichidul rămas.",
              "Dacă incubatorul a fost deschis în timpul eclozării. Crustă uscată la nări și la cioc arată înec; membrane uscate și strânse în jurul găurii arată aer prea uscat.",
            ],
            [
              "Pui lipicioși, mânjiți cu conținutul oului",
              "Umiditate medie prea mare în timpul incubației. Temperatură prea mică. Aerisire insuficientă.",
              "Mărimea camerei de aer la miraj sau pierderea în greutate a ouălor.",
            ],
            [
              "Pui lipiți de coajă, membrane uscate",
              "Umiditate prea mică, mai ales la eclozare. Aerisire prea puternică. Ouă cu coaja crăpată.",
              "Suprafața de apă din ultimele trei zile și cât de des a fost deschis incubatorul.",
            ],
          ],
          note: "Reformulat după Mississippi State University Extension: Publicația 1182 (tabelul 4), „Trouble Shooting Failures with Egg Incubation”, „Pipped eggs that do not hatch” și „Hatchery Management Guide”; și după MSD Veterinary Manual. Temperaturile de păstrare sunt calculate din 50–65 °F. Unde materialele universității diferă între ele (puii lipicioși sunt puși fie pe seama umidității mari din incubație, fie a celei mici de la eclozare), tabelul trece ambele explicații, pe rânduri separate.",
        },
      },
      {
        h: "Tabel: ce spun momentul eclozării și aspectul puilor",
        p: "Chiar și când puii ies, felul în care ies arată ce reglaj a fost greșit.",
        table: {
          caption: "Eclozare și pui: de la semn la cauză",
          head: ["Ce vezi", "Cauze probabile", "Ce verifici"],
          rows: [
            [
              "Pui ieșiți prea devreme, uneori cu buricul însângerat",
              "Temperatură prea mare în incubator. Ouă păstrate greșit.",
              "Termometrul, camera în care stă incubatorul (soare, căldură), variațiile de curent.",
            ],
            [
              "Eclozare întârziată sau întinsă pe mai multe zile",
              "Temperatură prea mică. Zone calde și reci în incubator. Ouă vechi sau de vârste diferite puse împreună.",
              "Temperatura în mai multe puncte ale tăvii; data fiecărui ou.",
            ],
            [
              "Pui schilozi sau diformi",
              "Temperatură prea mare. Umiditate prea mică. Ouă așezate sau întoarse greșit. Ereditate. Tavă de eclozare alunecoasă.",
              "Poziția ouălor (niciodată cu vârful ascuțit în sus), întoarcerea oprită după ziua 18, o suprafață aspră sub pui.",
            ],
            [
              "Pui mici și slabi",
              "Temperatură prea mare la incubație sau la eclozare. Ouă mici. Umiditate insuficientă. Aerisire slabă la eclozare. Părinți bolnavi sau hrăniți dezechilibrat.",
              "Mărimea ouălor puse; hrana și starea păsărilor de la care vin.",
            ],
            [
              "Pui mari, moi, morți pe tavă, cu miros urât",
              "Temperatură medie prea mică și aerisire slabă. Infecție a buricului. Umiditate prea mare, mai ales la aparatele care pulverizează apă.",
              "Curățenia și dezinfecția incubatorului între serii; tăvi uscate.",
            ],
            [
              "Buric aspru, neînchis",
              "Temperatură greșită. Umiditate prea mare la eclozare. Infecție a buricului.",
              "Temperatura din ultimele zile și curățenia incubatorului.",
            ],
            [
              "Puf scurt",
              "Temperatură prea mare. Umiditate prea mică. Aerisire prea puternică. Pui ținuți prea mult în incubator după eclozare.",
              "Puii se scot când sunt uscați și pufoși, în cel mult 24 de ore.",
            ],
          ],
          note: "Reformulat după aceleași surse ca tabelul anterior.",
        },
      },
      {
        h: "Cele două greșeli care se repetă în tabel",
        p: "Universitatea scrie că rezultatele slabe vin cel mai des din temperatură și umiditate ținute prea sus sau prea jos destul timp cât să tulbure dezvoltarea embrionului. Urmează aerisirea, întoarcerea și curățenia.",
        more: [
          `Dintre abaterile de temperatură, cea în sus este mai gravă: sursa notează că multe embrioane mor după 30 de minute la ${dec1(fToC(105))} °C, pe când câteva ore la ${dec1(fToC(90))} °C doar întârzie dezvoltarea. O temperatură constant prea mare dă eclozare timpurie, una constant prea mică, eclozare târzie, și în ambele cazuri ies mai puțini pui.`,
          "A doua greșeală apare în ultimele zile: orificiile de aerisire închise ca să urce umiditatea. Ghidul universității pentru loturi mici descrie urmarea: embrioni umezi, dezvoltați până în ziua 19, 20 sau 21, morți în coajă prin sufocare, nu din cauza umidității.",
          "Tot acolo se arată că un ou cu coaja crăpată se poate dezvolta, dar puiul rareori reușește să iasă: oul se usucă, iar puiul rămâne lipit.",
        ],
      },
      {
        h: "Când cauza nu este incubatorul",
        p: "Publicația 1182 precizează că motivul unei eclozări slabe poate sta în îngrijirea păsărilor de reproducție, în incubație sau în orice pas dintre ele. Ouăle limpezi și o parte din embrionii morți devreme țin de primele două verigi, pe care incubatorul nu le poate îndrepta.",
        list: [
          "Fecunditatea scade la cocoșii bătrâni și are scăderi sezoniere, la care cocoșii tineri rezistă mai bine.",
          "Hrana păsărilor-părinte apare drept cauză la inelul de sânge, la embrionii morți devreme, la puii diformi și la cei slabi.",
          `Păstrarea: ouăle se țin la ${storage}, cu vârful ascuțit în jos, și se întorc zilnic dacă stau mai mult de trei-patru zile. După 7–10 zile eclozarea scade, iar după trei săptămâni se apropie de zero.`,
          "Incubatorul necurățat între serii aduce infecții ale buricului și pierderi de pui în primele zile de creștere.",
        ],
        more: [
          "Manualul MSD avertizează că, la un efectiv abia format, până la jumătate din ouă pot să nu eclozeze. O primă serie slabă nu înseamnă neapărat un incubator defect.",
        ],
      },
    ],
    faqs: [
      {
        q: "De ce sunt ouăle limpezi la miraj?",
        a: "Fie nu au fost fecundate, fie embrionul a murit înainte să poată fi văzut. Cauzele date de surse țin de cocoș (prea puțini, bătrâni, slabi) și de păstrare: ouă ținute prea mult sau prea la rece înainte de incubație.",
      },
      {
        q: "Ce înseamnă inelul de sânge?",
        a: "Embrionul a început să se dezvolte și a murit devreme; sângele s-a retras și a rămas ca un cerc. Sursele îl leagă de păstrarea greșită a ouălor și de o temperatură greșită în incubator.",
      },
      {
        q: "De ce mor puii formați, fără să iasă din ou?",
        a: "Cel mai des din lipsă de aer sau din cauza umidității. Dacă orificiile de aerisire au fost închise în ultimele zile, puii se sufocă. Dacă umiditatea a fost prea mare tot timpul, se pot îneca; dacă a scăzut la eclozare, membranele se usucă și îi țin lipiți.",
      },
      {
        q: "Pot ajuta un pui care a ciocnit coaja și nu mai iese?",
        a: "Sursele citite nu dau o metodă de ajutor. Ele spun doar că incubatorul nu trebuie deschis în timpul eclozării, pentru că membranele celorlalte ouă ciocnite se pot usca în unu-două minute.",
      },
      {
        q: "De ce au ieșit puii cu o zi mai devreme?",
        a: "Cauza cea mai probabilă este o temperatură prea mare: eclozarea timpurie, uneori cu buricul însângerat, este semnul dat de surse pentru un incubator prea cald. Aceleași tabele mai trec drept cauză păstrarea greșită a ouălor înainte de incubație.",
      },
    ],
    sources: [
      {
        label:
          "Mississippi State University Extension, Publicația 1182, „Hatching Quality Chicks”, tabelul 4 (depanarea incubației)",
        href: "https://extension.msstate.edu/publications/hatching-quality-chicks",
      },
      {
        label:
          "Mississippi State University Extension, „Trouble Shooting Failures with Egg Incubation”",
        href: "https://extension.msstate.edu/agriculture/livestock/poultry/trouble-shooting-failures-egg-incubation",
      },
      {
        label: "Mississippi State University Extension, „Pipped eggs that do not hatch”",
        href: "https://extension.msstate.edu/agriculture/livestock/poultry/pipped-eggs-do-not-hatch",
      },
      {
        label:
          "Mississippi State University Extension, „Hatchery Management Guide for Game Bird and Small Poultry Flock Owners” (temperatură, umiditate, aerisire, întoarcere)",
        href: "https://extension.msstate.edu/agriculture/livestock/poultry/hatchery-management-guide-for-game-bird-and-small-poultry-flock-owners",
      },
      {
        label: "Mississippi State University Extension, „Important incubation factors”",
        href: "https://extension.msstate.edu/agriculture/livestock/poultry/important-incubation-factors",
      },
      {
        label: "Mississippi State University Extension, „Stages in chick embryo development”",
        href: "https://extension.msstate.edu/agriculture/livestock/poultry/stages-chick-embryo-development",
      },
      {
        label: "Mississippi State University Extension, „Hatching egg storage period”",
        href: "https://extension.msstate.edu/agriculture/livestock/poultry/hatching-egg-storage-period",
      },
      {
        label:
          "MSD Veterinary Manual, „Laying and Reproduction in Backyard Poultry”, lista problemelor de incubație",
        href: "https://www.msdvetmanual.com/exotic-and-laboratory-animals/backyard-poultry/laying-and-reproduction-in-backyard-poultry",
      },
      {
        label: "Calcul propriu",
        note: "transformarea temperaturilor din °F în °C, verificată prin test",
      },
    ],
    related: [
      { to: "/tabel-incubatie-specii", label: "Incubația pe specii: tabel" },
      { to: "/incubatie-oua-gaina", label: "Incubația ouălor de găină, zi cu zi" },
      {
        to: "/umiditate-incubator-pierdere-greutate",
        label: "Umiditatea: metoda cântăririi ouălor",
      },
      { to: "/calculator-incubatie", label: "Calculator de incubație" },
      { to: "/oua-brahma-incubat", label: "Ouă Brahma de incubat" },
      { to: "/crestere-pui-de-o-zi", label: "Creșterea puilor de o zi" },
      { to: "/ghiduri", label: "Toate ghidurile" },
    ],
  };
}
