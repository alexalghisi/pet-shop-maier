import type { GuideBody, GuideMeta } from "@/lib/guides";

export const meta: GuideMeta = {
  title: "Lături la porci și resturi la găini: ce e interzis",
  description:
    "Hrănirea porcilor și a găinilor cu resturi de bucătărie este interzisă în UE, inclusiv în curtea proprie. Ce înseamnă deșeuri de catering, ce rămâne permis și de ce.",
  label: "Lături la porci și resturi la găini: ce e interzis",
  blurb:
    "Interdicția din Regulamentul (CE) nr. 1069/2009, ce intră la „deșeuri de catering” și ce poți da în schimb.",
  cluster: "legi",
  published: "2026-12-18",
  verified: "2026-12-19",
  linkedFrom: ["/hranire-gaini-ouatoare", "/hrana-animale"],
};

export default function page(): GuideBody {
  return {
    intro:
      "Resturile de mâncare de la bucătărie sau de la masă nu au voie să ajungă în hrana porcilor, a găinilor sau a altor animale crescute pentru carne, ouă ori lapte. Interdicția este europeană, se aplică și în gospodărie și nu depinde de faptul că resturile conțin sau nu carne.",
    sections: [
      {
        h: "Ce spune regulamentul",
        p: "Regulamentul (CE) nr. 1069/2009 interzice, la articolul 11 alineatul (1) litera (b), hrănirea animalelor de fermă, altele decât cele pentru blană, cu deșeuri de catering sau cu materii prime pentru furaje care conțin ori provin din astfel de deșeuri.",
        more: [
          "Regulamentul este direct aplicabil în România, fără o lege care să îl preia. El nu face deosebire între fermă și curte: se referă la animal, nu la mărimea exploatației.",
          "„Animal de fermă” este definit larg la articolul 3: orice animal ținut, îngrășat sau crescut de om și folosit pentru producția de alimente, lână, blană, pene, piei sau alte produse, la care se adaugă caii și celelalte ecvidee. Porcul îngrășat pentru familie și găina ținută pentru ouă intră în definiție, la fel iepurii, rațele, caprele sau oile.",
        ],
      },
      {
        h: "Ce înseamnă „deșeuri de catering”",
        p: "Termenul sună a restaurant, dar definiția din Regulamentul (UE) nr. 142/2011 (anexa I, punctul 22) este mult mai largă: orice deșeuri alimentare, inclusiv uleiurile de gătit uzate, provenite din restaurante, unități de catering și bucătării, inclusiv bucătăriile centrale și bucătăriile casnice.",
        list: [
          "Lăturile: zeama și resturile adunate de la masă și de la spălatul vaselor.",
          "Mâncarea gătită rămasă, ciorbele, sosurile, oasele, șoriciul, mezelurile.",
          "Pâinea, mămăliga sau pastele care au stat în bucătărie ori pe masă.",
          "Cojile și cotoarele rezultate la bucătărie, cojile de ouă sparte la gătit.",
          "Uleiul în care s-a prăjit.",
        ],
        more: [
          "Lista este o aplicare a definiției, care vorbește despre orice deșeu alimentar provenit dintr-o bucătărie, nu doar despre cel cu carne. Ghidul oficial britanic pentru hrănirea animalelor de fermă, care descrie aceeași interdicție, o spune explicit: nu se folosesc resturi din nicio bucătărie, nici din cele vegetariene sau vegane, nici din gospodării.",
          "Explicația dată acolo este că și o bucătărie vegetariană poate lucra cu lapte, ouă sau alte produse de origine animală.",
        ],
      },
      {
        h: "De ce: pesta porcină africană și febra aftoasă",
        p: "Interdicția există ca boli grave ale animalelor să nu ajungă în curte odată cu mâncarea oamenilor; ghidul britanic citat mai sus dă ca exemplu chiar febra aftoasă. Regulamentul amintește în expunerea de motive crizele legate de epidemiile de febră aftoasă printre exemplele de urmări ale folosirii improprii a subproduselor de origine animală.",
        more: [
          "Despre febra aftoasă, ANSVSA arată că virusul se răspândește prin animalul aflat în incubație sau bolnav și prin produsele sale și că boala nu este periculoasă pentru oameni, dar poate provoca pierderi economice severe. În 2025 au fost notificate focare în Germania, Ungaria și Slovacia, iar în jurul lor s-au instituit zone de protecție de cel puțin 3 km și de supraveghere de cel puțin 10 km.",
          "Pentru pesta porcină africană, regulile românești de biosecuritate numesc riscul pe nume. Ordinul ANSVSA și MADR nr. 132/418/2023 cere, pentru gospodăriile care cresc porci pentru consum propriu, ca resturile menajere cu urme de carne sau de produse din carne de porc ori de mistreț și, în special, apa în care s-a spălat carne de porc să nu fie date în hrana porcilor (anexa, art. 1 lit. b) pct. 11).",
          "Ordinul românesc este mai îngust decât regulamentul european și nu îl înlocuiește: faptul că el pomenește doar carnea de porc nu face permise celelalte resturi de bucătărie.",
        ],
      },
      {
        h: "Ce rămâne permis",
        p: "Interdicția privește ce a trecut prin bucătărie. Hrana care nu a fost niciodată aliment în bucătăria cuiva nu este „deșeu de catering” în sensul definiției.",
        list: [
          "Cereale, tărâțe, șroturi și furaje combinate.",
          "Legume, fructe, frunze și buruieni duse animalelor direct din grădină, din livadă sau de pe câmp, fără să treacă prin bucătărie.",
          "Fân, lucernă, iarbă cosită.",
          "Pentru găini, calciul dat ca furaj mineral, în locul cojilor de ouă adunate de la bucătărie.",
        ],
        more: [
          "La porci, nutrețul verde are o condiție în plus cât timp evoluează pesta porcină africană: același ordin cere ca nutrețurile vegetale să fie date după cel puțin 30 de zile de la recoltare.",
          "Încadrarea legumelor din grădină ca furaj permis este o citire a definiției, nu un text expres al regulamentului. Pentru un caz anume, de pildă legume primite de la o piață sau de la un magazin, întreabă direcția sanitar-veterinară județeană.",
        ],
      },
      {
        h: "Câinele și pisica",
        p: "Interdicția de la articolul 11 se referă la animalele de fermă. Regulamentul definește separat animalul de companie, ca animal din specii hrănite și ținute de om, dar neconsumate, astfel că hrănirea câinelui sau a pisicii din curte nu intră sub această interdicție.",
        more: [
          "Rămâne grija ca resturile puse câinelui să nu ajungă la porci sau la găini: un castron lăsat în curte, la care au acces păsările, anulează toată precauția. În gospodăriile cu porci, nici apa de la spălatul cărnii de porc nu trebuie să ajungă la ei.",
        ],
      },
      {
        h: "Ce faci cu resturile",
        p: "Resturile de bucătărie rămân deșeuri și se tratează ca atare. Regulamentul prevede pentru ele transformarea în compost sau în biogaz (art. 14 lit. (k)) și cere ca deșeurile de catering să fie colectate și eliminate potrivit măsurilor naționale privind deșeurile (art. 21 alin. (4)).",
        list: [
          "Pune-le la colectarea separată a deșeurilor biodegradabile, acolo unde primăria o are.",
          "Dacă le compostezi acasă, ține grămada sau lada închisă, astfel încât porcii și păsările să nu ajungă la ea.",
          "Nu le arunca la marginea satului sau în pădure: regulile europene pentru pesta porcină africană tratează mistreții ca porcine sălbatice, iar un caz la mistreț aduce zonă de restricții (Regulamentul (UE) 2023/594, art. 2).",
        ],
        more: [
          "Ce nu a putut fi confirmat din textele citite: amenda aplicată în România unei gospodării care hrănește animalele cu lături și articolul care o prevede. De aceea nu apare aici nicio sumă.",
        ],
      },
    ],
    faqs: [
      {
        q: "Am voie să dau lături la porci dacă sunt doar din casa mea?",
        a: "Nu. Definiția deșeurilor de catering include expres bucătăriile casnice, iar Regulamentul (CE) nr. 1069/2009 interzice la articolul 11 hrănirea animalelor de fermă cu ele.",
      },
      {
        q: "Pot da găinilor resturi de mâncare fără carne?",
        a: "Nu, dacă resturile vin din bucătărie sau de la masă. Definiția acoperă orice deșeu alimentar din bucătărie, nu doar pe cel cu carne. Verdețurile și legumele duse direct din grădină nu sunt resturi de bucătărie.",
      },
      {
        q: "Dacă fierb lăturile, le pot da?",
        a: "Nu. Articolul 11 interzice hrănirea cu deșeuri de catering și cu materii prime care provin din ele, fără excepție pentru fierbere în gospodărie.",
      },
      {
        q: "Pâinea veche e interzisă?",
        a: "Pâinea rămasă în bucătărie sau de la masă este deșeu alimentar din bucătărie și intră în interdicție. Pâinea venită direct de la o brutărie, fără să fi trecut printr-o bucătărie, nu este deșeu de bucătărie în sensul definiției, dar poate avea alte reguli; întreabă direcția sanitar-veterinară înainte să o folosești.",
      },
      {
        q: "Interdicția se aplică și câinelui?",
        a: "Nu. Articolul 11 se referă la animalele de fermă; câinele și pisica sunt animale de companie în sensul regulamentului.",
      },
    ],
    sources: [
      {
        label:
          "Regulamentul (CE) nr. 1069/2009, art. 2 alin. (2) lit. (g), art. 3 pct. 6 și 8, art. 11 alin. (1) lit. (b), art. 14 lit. (k), art. 21 alin. (4)",
        href: "https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:02009R1069-20191214",
        note: "versiunea consolidată; considerentele sunt în textul publicat inițial în Jurnalul Oficial",
      },
      {
        label: "Regulamentul (UE) nr. 142/2011, anexa I pct. 22: definiția deșeurilor de catering",
        href: "https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:02011R0142-20251029",
        note: "versiunea consolidată din 29 octombrie 2025",
      },
      {
        label: "Ordinul ANSVSA și MADR nr. 132/418/2023, anexa, art. 1 lit. b) pct. 9 și 11",
        href: "https://legislatie.just.ro/Public/DetaliiDocument/276415",
        note: "forma consolidată",
      },
      {
        label: "Regulamentul de punere în aplicare (UE) 2023/594, art. 2",
        href: "https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:02023R0594-20260826",
        note: "versiunea consolidată din 26 august 2026",
      },
      {
        label: "ANSVSA, pagina „Febra aftoasă”",
        href: "https://www.ansvsa.ro/sanatate-bunastare-si-nutritie-animala/sanatatea-animalelor/febra-aftoasa/",
      },
      {
        label: "GOV.UK (Defra, APHA), „Supplying and using animal by-products as farm animal feed”",
        href: "https://www.gov.uk/guidance/supplying-and-using-animal-by-products-as-farm-animal-feed",
        note: "ghid britanic, citat doar ca explicație a aceleiași interdicții; nu este act aplicabil în România",
      },
    ],
    related: [
      {
        to: "/pesta-porcina-africana-reguli-gospodarie",
        label: "Pesta porcină africană: reguli pentru gospodării",
      },
      { to: "/furaje-porci", label: "Furaje pentru porci pe faze de creștere" },
      { to: "/hranire-gaini-ouatoare", label: "Hrănirea găinilor ouătoare" },
      { to: "/furaje-gaini", label: "Furaje pentru găini" },
      {
        to: "/gripa-aviara-reguli-gospodarie",
        label: "Gripa aviară: ce are de făcut o gospodărie",
      },
      { to: "/ghiduri", label: "Toate ghidurile" },
    ],
  };
}
