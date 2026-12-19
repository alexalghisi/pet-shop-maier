import type { GuideBody, GuideMeta } from "@/lib/guides";

export const meta: GuideMeta = {
  title: "Incubația ouălor de găină, zi cu zi (21 de zile)",
  description:
    "Cele 21 de zile de incubație a ouălor de găină, pe etape: temperatură și umiditate cu și fără ventilator, întoarcere, miraj, ultimele trei zile și primele 24 de ore.",
  label: "Incubația ouălor de găină, zi cu zi",
  blurb:
    "Temperatură, umiditate, întoarcere și miraj pe etapele celor 21 de zile, după ghidurile unei universități și manualul MSD.",
  cluster: "incubatie",
  published: "2026-12-18",
  verified: "2026-12-19",
  linkedFrom: ["/oua-brahma-incubat", "/gaini-brahma"],
};

/** The sources print °F; the page shows °C computed from them. */
export const fToC = (f: number) => ((f - 32) * 5) / 9;
/** A difference of `f` Fahrenheit degrees, in Celsius degrees. */
export const fDeltaToC = (f: number) => (f * 5) / 9;

const dec1 = (n: number) => n.toFixed(1).replace(".", ",");
const c = (f: number) => `${dec1(fToC(f))} °C`;
const cRange = (lo: number, hi: number) => `${dec1(fToC(lo))}–${dec1(fToC(hi))} °C`;

export default function page(): GuideBody {
  return {
    intro: `Ouăle de găină se incubează 21 de zile la ${c(100)} într-un incubator cu ventilator sau la ${c(102)} într-unul fără ventilator, cu umiditate de 58–60 % în primele 18 zile și de cel puțin 65 % în ultimele trei. Se întorc zilnic până în ziua 18, apoi incubatorul rămâne închis până ies puii.`,
    sections: [
      {
        h: "Parametrii, cu și fără ventilator",
        p: "Valorile sunt cele din publicația „Hatching Quality Chicks” a Universității de Stat din Mississippi, transformate din grade Fahrenheit. Dacă incubatorul are instrucțiuni proprii, publicația spune să le urmezi pe acelea.",
        table: {
          caption: "Ouă de găină: reglajele incubatorului",
          head: ["Reglaj", "Incubator cu ventilator", "Incubator fără ventilator"],
          rows: [
            ["Temperatură, zilele 1–18", c(100), c(102)],
            [
              "Unde stă termometrul",
              "poziția contează mai puțin: aerul care circulă încălzește oul la fel din toate părțile",
              "la nivelul părții de sus a ouălor, fără să atingă ouăle sau pereții",
            ],
            ["Umiditate relativă, zilele 1–18", "58–60 %", "58–60 %"],
            ["Umiditate relativă, zilele 19–21", "cel puțin 65 %", "cel puțin 65 %"],
            ["Întoarcere", "până în ziua 18", "până în ziua 18"],
          ],
          note: "Mississippi State University Extension, Publicația 1182, secțiunile despre temperatură, umiditate și întoarcere; poziția termometrului: paginile „Important incubation factors” și „Incubation temperature requirements” ale aceleiași universități. Gradele Celsius sunt calculate din valorile în °F ale sursei.",
        },
        more: [
          `Sursa exprimă umiditatea și ca temperatură a termometrului umed: într-un incubator cu ventilator, ${cRange(85, 87)} în primele 18 zile și ${cRange(89, 90)} în ultimele trei.`,
          `Diferența dintre cele două tipuri vine din felul în care se așază aerul cald. Fără ventilator, aerul este mai cald sus decât jos, așa că ${c(102)} la vârful oului dă aceeași temperatură medie a oului ca ${c(100)} într-un incubator în care aerul circulă.`,
          `Oscilațiile de până la un grad Fahrenheit, adică aproximativ ${dec1(fDeltaToC(1))} °C, sunt tolerate. Manualul veterinar MSD consideră acceptabil pentru ouăle de găină intervalul 36,7–38,3 °C și cere verificarea temperaturii de două ori pe zi.`,
          `Căldura este mai periculoasă decât răcirea. Potrivit universității, multe embrioane mor dacă stau 30 de minute la ${c(105)}, în timp ce 3–4 ore la ${c(90)} doar încetinesc dezvoltarea. În ultimele trei zile temperatura poate fi cu un grad Fahrenheit mai mică decât în rest.`,
        ],
      },
      {
        h: "Înainte de ziua 1",
        p: "Incubatorul curat se pornește cu una-două zile înainte de a pune ouăle, ca să ai timp să reglezi temperatura, umiditatea și aerisirea; manualul MSD cere chiar două-trei zile de funcționare stabilă.",
        list: [
          "Lasă ouăle să se încălzească încet înainte de a le pune: încălzite brusc, fac condens pe coajă, iar condensul favorizează bolile.",
          "În tăvile care întorc singure, ouăle stau cu vârful ascuțit în jos. Culcate, într-un incubator fără ventilator, stau pe o parte, cu vârful ascuțit ușor în jos.",
          "Nu așeza niciodată oul cu vârful ascuțit în sus.",
          "Ține incubatorul într-o cameră aerisită, ferită de soare direct: aparatele lovite de soare se supraîncălzesc ușor.",
          "Notează pe ouă data pornirii dacă pui serii diferite în același incubator.",
        ],
      },
      {
        h: "Zilele 1–7: se formează embrionul",
        p: "În prima zi apar primele semne ale coloanei, ale sistemului nervos și ale ochiului. Inima începe să bată în a doua zi, în jurul orei 42–44 de incubație. În ziua a treia apar mugurii picioarelor și ai aripilor, iar la sfârșitul zilei a patra embrionul are deja toate organele de care va avea nevoie după eclozare.",
        more: [
          "Întoarcerea începe din prima zi. Sursele dau cifre diferite pentru numărul minim: cel puțin de 2–3 ori pe zi în publicația 1182, de 4–6 ori pe zi într-o altă pagină a aceleiași universități și aproximativ la fiecare 6 ore în manualul MSD. La întoarcerea cu mâna, ghidul universității pentru loturi mici recomandă un număr impar de întoarceri pe zi, ca oul să nu petreacă noaptea mereu pe aceeași parte; întoarcerea automată ar trebui să lucreze cel puțin o dată la două ore.",
          "Un „X” desenat cu creionul pe o parte a oului și un „O” pe cealaltă arată dintr-o privire care ouă au fost întoarse. Mâinile trebuie să fie curate și fără grăsime, iar mișcările blânde: în prima săptămână vasele de sânge ale embrionului se rup ușor la zdruncinături.",
          "Oul neîntors pierde embrionul pentru că gălbenușul, mai ușor decât albușul, urcă spre coajă și îl strivește de ea; întoarcerea îl readuce spre mijloc.",
        ],
      },
      {
        h: "Primul miraj: zilele 4–7",
        p: "Universitatea plasează primul test după 4–7 zile de incubație: ouăle cu coajă albă se pot verifica mai devreme, cele cu coajă închisă mai târziu. Manualul MSD recomandă cel puțin un miraj, de obicei la 7–10 zile. Ziua 7 se află în ambele intervale.",
        list: [
          "Ou cu embrion viu: o pată întunecată din care pornesc vase de sânge în toate direcțiile, ca picioarele unui păianjen.",
          "Ou limpede: se vede doar umbra slabă a gălbenușului. Este un ou nefecundat sau unul în care embrionul a murit înainte să poată fi văzut.",
          "Inel de sânge: un cerc roșu în jurul embrionului, lăsat de sângele care se retrage după moartea lui.",
        ],
        more: [
          "Ouăle limpezi și cele cu inel de sânge se scot. Dacă nu ești sigur, oul se pune la loc și se verifică din nou mai târziu; testul nu dăunează embrionului.",
        ],
      },
      {
        h: "Zilele 8–14: cresc penele, se întărește ciocul",
        p: "Penele încep să se formeze în ziua a opta, ciocul se întărește din ziua a zecea, iar solzii și ghearele apar în ziua a treisprezecea. În ziua a paisprezecea embrionul se întoarce în poziția din care va sparge coaja.",
        more: [
          "Embrionul consumă tot mai mult oxigen, așa că orificiile de aerisire se deschid treptat. Tabelul sursei indică ziua 10 ca moment din care se deschid mai mult la ouăle de găină, cu grijă ca umiditatea să nu scadă.",
          "Al doilea miraj se poate face după 14–16 zile. La un ou cu embrion viu se mai văd doar una sau două zone luminoase mici, străbătute de vase de sânge, și uneori se vede puiul mișcându-se.",
          "La fiecare miraj se vede și camera de aer din capătul rotunjit, care crește pe măsură ce oul pierde apă. Universitatea folosește mărimea ei, în zilele 7, 14 și 18, ca semn că umiditatea este potrivită și recomandă corectarea umidității după fiecare miraj.",
        ],
      },
      {
        h: "Zilele 15–18: ultima întoarcere",
        p: "În ziua a șaisprezecea ciocul, ghearele și solzii sunt tari, iar în ziua a șaptesprezecea ciocul se îndreaptă spre camera de aer. Ziua 18 este ultima în care ouăle se întorc: embrionul își ia poziția de eclozare și nu mai trebuie deranjat.",
        more: [
          "Ziua 18 este și ultima ocazie de miraj și de verificare a camerei de aer. În crescătoriile care au aparat separat de eclozare, ouăle se mută în el tot în ziua 18.",
          "Dacă urmărești umiditatea prin cântărire, tot acum se face ultima cântărire, înainte de a ridica umiditatea.",
        ],
      },
      {
        h: "Zilele 19–21: incubatorul rămâne închis",
        p: "Umiditatea se ridică la cel puțin 65 %, prin mărirea suprafeței de apă: o a doua tavă cu apă sau un burete ud. Puiul are nevoie de aer umed ca membranele de sub coajă să nu se usuce și să nu se lipească de el.",
        more: [
          "În ziua a nouăsprezecea sacul vitelin începe să intre în corp, iar în ziua a douăzecea este tras complet înăuntru. Puiul străpunge cu ciocul camera de aer și începe să respire cu plămânii. În ziua 21 taie coaja cu dintele de pe cioc, cu pauze de odihnă, până când capul iese, apoi se împinge afară cu picioarele.",
          "Incubatorul nu se deschide în aceste trei zile. Universitatea notează că membranele unui ou ciocnit se pot usca în unu-două minute de la deschidere, iar puiul rămâne lipit și nu se mai poate roti în coajă.",
          "Orificiile de aerisire nu se închid ca să urce umiditatea. Nevoia de aer este cea mai mare tocmai în ultima zi, iar puii din ouăle ciocnite se sufocă dacă aerisirea este redusă; dacă se schimbă ceva la orificii, se deschid mai mult.",
        ],
      },
      {
        h: "Primele 24 de ore după eclozare",
        p: "Puiul rămâne în incubator până este uscat și pufos și merge bine, ceea ce durează de la o oră până la 24 de ore. Un pui scos ud se răcește repede și adesea moare.",
        more: [
          "Dacă nu au ieșit toți puii în 24 de ore de la primul, incubatorul se deschide scurt, se scot puii uscați și se închide la loc înainte să scadă umiditatea. Puii uzi rămân înăuntru.",
          "Puii nu se țin în incubator mai mult de atât. Au rezerve de hrană pentru trei zile, dar nu și rezerve de apă, și se deshidratează. Semnul este la picioare: fluierele netede și rotunde arată un pui normal, cele colțuroase, cu muchii în față și în spate, un pui deshidratat. În locul de creștere trebuie să-i aștepte apă proaspătă.",
          "Toți puii ar trebui să fie ieșiți până la sfârșitul zilei 21. Cei eclozați după ziua 22 sunt de obicei slabi. După eclozare, cojile și ouăle rămase se scot, iar incubatorul se spală cu apă caldă și detergent și se dezinfectează înainte de seria următoare.",
        ],
      },
      {
        h: "Dacă se ia curentul",
        p: `Un incubator cu ventilator se deschide imediat, ca să intre aer proaspăt: închis, rămâne fără oxigen și embrionii se sufocă. Un incubator fără ventilator se ține, dimpotrivă, închis, ca să păstreze căldura și umiditatea. Publicația universității cere, pentru cazul unei pene de curent, o cameră ținută la cel puțin ${c(75)}.`,
      },
    ],
    faqs: [
      {
        q: "La ce temperatură se incubează ouăle de găină?",
        a: `La ${c(100)} într-un incubator cu ventilator și la ${c(102)} într-unul fără ventilator, măsurat la nivelul părții de sus a ouălor. Valorile sunt cele ale Universității de Stat din Mississippi (100 °F și 102 °F).`,
      },
      {
        q: "Ce umiditate trebuie în incubator pentru ouă de găină?",
        a: "58–60 % umiditate relativă în primele 18 zile și cel puțin 65 % în ultimele trei zile, potrivit aceleiași surse.",
      },
      {
        q: "De câte ori pe zi se întorc ouăle?",
        a: "Sursele citite dau minime diferite: de 2–3 ori pe zi, de 4–6 ori pe zi sau la fiecare 6 ore. Toate sunt de acord că întoarcerea se oprește după ziua 18.",
      },
      {
        q: "Când se face mirajul la ouăle de găină?",
        a: "Primul după 4–7 zile (manualul MSD spune 7–10 zile), al doilea după 14–16 zile. Ziua 18, înainte de închiderea incubatorului, este ultima ocazie de a verifica ouăle și camera de aer.",
      },
      {
        q: "Pot deschide incubatorul când încep să iasă puii?",
        a: "Nu, până nu au ieșit și s-au uscat. La deschidere umiditatea cade, iar membranele ouălor deja ciocnite se pot usca în unu-două minute. Excepția este scoaterea rapidă a puilor uscați, dacă eclozarea s-a întins peste 24 de ore.",
      },
      {
        q: "Cât timp pot sta puii în incubator după ce ies?",
        a: "Până sunt uscați și pufoși, cel mult în jur de 24 de ore. Mai mult de atât se deshidratează, pentru că în incubator nu au apă.",
      },
    ],
    sources: [
      {
        label:
          "Mississippi State University Extension, Publicația 1182, „Hatching Quality Chicks” (temperatură, umiditate, aerisire, întoarcere, testarea fertilității, tabelul 3)",
        href: "https://extension.msstate.edu/publications/hatching-quality-chicks",
      },
      {
        label: "Mississippi State University Extension, „Important incubation factors”",
        href: "https://extension.msstate.edu/agriculture/livestock/poultry/important-incubation-factors",
      },
      {
        label: "Mississippi State University Extension, „Incubation temperature requirements”",
        href: "https://extension.msstate.edu/agriculture/livestock/poultry/incubation-temperature-requirements",
      },
      {
        label: "Mississippi State University Extension, „Stages in chick embryo development”",
        href: "https://extension.msstate.edu/agriculture/livestock/poultry/stages-chick-embryo-development",
      },
      {
        label:
          "Mississippi State University Extension, „Testing incubated eggs for embryo development”",
        href: "https://extension.msstate.edu/agriculture/livestock/poultry/testing-incubated-eggs-for-embryo-development",
      },
      {
        label: "Mississippi State University Extension, „Pipped eggs that do not hatch”",
        href: "https://extension.msstate.edu/agriculture/livestock/poultry/pipped-eggs-do-not-hatch",
      },
      {
        label: "Mississippi State University Extension, „Chick removal from hatchery”",
        href: "https://extension.msstate.edu/agriculture/livestock/poultry/chick-removal-hatchery",
      },
      {
        label:
          "Mississippi State University Extension, „Hatchery Management Guide for Game Bird and Small Poultry Flock Owners” (întoarcerea ouălor)",
        href: "https://extension.msstate.edu/agriculture/livestock/poultry/hatchery-management-guide-for-game-bird-and-small-poultry-flock-owners",
      },
      {
        label:
          "T. W. Smith, „Care and Incubation of Hatching Eggs”, Mississippi State University (camera de aer la 7, 14 și 18 zile)",
        href: "https://www.poultry.msstate.edu/pdf/extension/incubation.pdf",
      },
      {
        label:
          "MSD Veterinary Manual, „Laying and Reproduction in Backyard Poultry”, secțiunea despre incubație",
        href: "https://www.msdvetmanual.com/exotic-and-laboratory-animals/backyard-poultry/laying-and-reproduction-in-backyard-poultry",
      },
      {
        label: "Calcul propriu",
        note: "transformarea temperaturilor din °F în °C, verificată prin test",
      },
    ],
    related: [
      { to: "/tabel-incubatie-specii", label: "Incubația pe specii: tabel" },
      { to: "/calculator-incubatie", label: "Calculator de incubație" },
      {
        to: "/umiditate-incubator-pierdere-greutate",
        label: "Umiditatea: metoda cântăririi ouălor",
      },
      { to: "/de-ce-nu-eclozeaza-ouale", label: "De ce nu eclozează ouăle" },
      { to: "/crestere-pui-de-o-zi", label: "Creșterea puilor de o zi" },
      { to: "/oua-brahma-incubat", label: "Ouă Brahma de incubat" },
      { to: "/ghiduri", label: "Toate ghidurile" },
    ],
  };
}
