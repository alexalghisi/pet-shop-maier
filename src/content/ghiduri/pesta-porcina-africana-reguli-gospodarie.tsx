import type { GuideBody, GuideMeta } from "@/lib/guides";

export const meta: GuideMeta = {
  title: "Pesta porcină africană: reguli pentru gospodării",
  description:
    "Ce are de făcut cine crește porci pentru consum propriu: înregistrare, crotalie, acte la cumpărare, biosecuritate, ce faci dacă moare un porc și când pierzi despăgubirea.",
  label: "Pesta porcină africană: reguli pentru gospodării",
  blurb:
    "Înregistrare, crotalie, mișcarea porcilor, biosecuritate și despăgubiri, cu articolele din Legea nr. 122/2023.",
  cluster: "legi",
  published: "2026-12-18",
  verified: "2026-12-19",
  linkedFrom: ["/hrana-animale", "/cat-furaj-pe-luna"],
};

// Regulamentul delegat (UE) 2020/687, anexele V, X și XI, rândul „Pesta porcină africană”.
const ZONE = {
  protectionKm: 3,
  surveillanceKm: 10,
  protectionDays: 15,
  extraDays: 15,
  survDays: 30,
};
// Legea nr. 122/2023, anexa nr. 4, coloana exploatației noncomerciale de subzistență.
const POINTS = { anexa1: 4, anexa2: 8, anexa3: 6, alte: 8, max: 22 };

export default function page(): GuideBody {
  return {
    intro:
      "Ai voie să crești porci pentru familie, dar numai într-o exploatație înregistrată, cu porci crotaliați, ținuți închis și cumpărați cu acte. Regulile sunt în Legea nr. 122/2023 și în ordinele ANSVSA care o aplică; cine nu le respectă riscă amendă și, dacă boala ajunge în curte, pierde despăgubirea.",
    sections: [
      {
        h: "Ce fel de exploatație este o gospodărie cu porci",
        p: "Legea nr. 122/2023 numește gospodăria care îngrașă porci pentru masa proprie „exploatație noncomercială”: exploatație de subzistență, deținută de o persoană fizică, înregistrată în Sistemul național de identificare și înregistrare a animalelor (SNIIA), în care porcii sunt crescuți pentru îngrășare și sacrificare pentru consumul familiei (art. 3 alin. (1) lit. m).",
        more: [
          "În forma consolidată citită, legea și anexele ei nu fixează un număr maxim de porci pentru acest tip de exploatație. Cine vrea să și vândă porci intră în altă categorie, exploatația comercială de tip familial, care se înregistrează sanitar-veterinar și are cerințe în plus.",
          "Regulile românești se sprijină pe cele europene: Regulamentul (UE) 2016/429 îl face pe orice deținător răspunzător de sănătatea animalelor sale și de reducerea riscului de răspândire a bolilor (art. 10) și îi cere să își declare unitatea autorității înainte de a începe să țină animale (art. 84).",
        ],
      },
      {
        h: "Înregistrare și crotalie",
        p: "Prima obligație este înregistrarea. Potrivit art. 10 alin. (1) din lege, deținătorul îi cere medicului veterinar de liberă practică împuternicit înregistrarea exploatației în SNIIA, apoi identificarea porcilor și înscrierea lor în Baza națională de date, împreună cu toate mișcările și evenimentele din exploatație.",
        list: [
          "Fiecare porc se identifică individual; normele aprobate prin Ordinul ANSVSA nr. 130/2023 prevăd crotalia auriculară cu cod individual (art. 4 alin. (3)).",
          "Identificarea se face în cel mult 7 zile de la momentul în care deținătorul îl anunță pe medicul veterinar (anexa nr. 1 la lege).",
          "Porcii se înscriu și în registrul agricol de la primărie (Ordinul nr. 132/418/2023, anexa, art. 1 lit. a).",
          "Exploatația este supusă controlului sanitar-veterinar.",
        ],
        more: [
          "Identificarea individuală este și o cerință europeană: Regulamentul (UE) 2016/429 îi obligă pe deținătorii de porci să se asigure că fiecare animal poartă un mijloc fizic de identificare și că este însoțit de un document de circulație când pleacă din unitate (art. 115).",
          "Înregistrarea nu este o formalitate fără urmări: despăgubirea pentru porcii uciși din dispoziția autorității depinde de ea, cum se vede mai jos.",
        ],
      },
      {
        h: "Cumpărarea și mutarea porcilor",
        p: "Un porc viu se cumpără și se vinde numai identificat și însoțit de documente (art. 10 alin. (1) lit. c) din lege). Normele din Ordinul nr. 130/2023 spun care sunt acestea și cine le eliberează.",
        list: [
          "Porcii circulă numai identificați și însoțiți de documentul de circulație și de certificatul sanitar-veterinar (art. 4 alin. (1)); certificatul îl emite medicul veterinar de liberă practică împuternicit (art. 9 alin. (7)).",
          "Înainte de plecare, porcii din lot sunt examinați clinic de medicul veterinar, care completează o fișă de examinare (art. 7).",
          "Dacă exploatația de destinație este în alt județ, medicul cere mai întâi avizul interjudețean al direcției sanitar-veterinare (art. 9 alin. (2)).",
          "Porcii vânduți către gospodării trebuie să fie crotaliați și înregistrați înainte să părăsească exploatația de origine (art. 4 alin. (5)).",
          "Cumpărătorul are asupra lui cardul sau documentul de înregistrare al exploatației sale (art. 4 alin. (7)).",
          "Transportul se face cu mijloace înregistrate sau autorizate sanitar-veterinar (art. 8 alin. (1)); o notă din anexa nr. 6 la norme admite ca proprietarul să își transporte porcii cu mijloacele proprii, neînregistrate, pe o distanță mai mică de 50 km.",
          "Porcii nou-aduși stau cel puțin 30 de zile fără să mai fie mutați, într-un adăpost separat; dacă nu pot fi izolați, interdicția de mișcare se aplică tuturor porcilor din curte (art. 10).",
        ],
        more: [
          "Purceii luați din târg sau de la poartă, fără crotalie și fără certificat, sunt situația pentru care legea are o sancțiune separată: la transportul de porci neidentificați sau fără documente sanitar-veterinare se confiscă atât animalele, cât și mijlocul de transport, iar deținătorul primește amendă de la 10.000 la 15.000 de lei (art. 33 alin. (4)).",
        ],
      },
      {
        h: "Biosecuritatea minimă în curte",
        p: "Cerințele pentru gospodării sunt în anexa nr. 2 la lege și, pe larg, în anexa Ordinului nr. 132/418/2023, la articolul 1. Lista de mai jos le redă pe cele din ordin.",
        list: [
          "Porcii stau în adăposturi împrejmuite, fără niciun contact cu porci din alte curți sau cu animale sălbatice.",
          "Adăpostul este construit astfel încât să poată fi curățat și dezinfectat ușor.",
          "La intrarea și la ieșirea din adăpost se spală și se dezinfectează mâinile și încălțămintea; încălțămintea se schimbă, iar la intrare stă o tăviță cu dezinfectant.",
          "Accesul vizitatorilor în spațiile cu porci este limitat.",
          "Cine a fost în pădure sau a avut contact cu mediul silvatic nu intră la porci cel puțin 48 de ore.",
          "Furajele și așternutul se țin în spații împrejmuite și protejate.",
          "Nutrețurile vegetale se dau după cel puțin 30 de zile de la recoltare, iar paiele de așternut se folosesc după cel puțin 90 de zile.",
          "Resturile menajere cu urme de carne sau produse din carne de porc ori de mistreț și apa în care s-a spălat carne de porc nu se dau porcilor.",
        ],
        more: [
          "Ultimul punct este varianta românească, țintită pe pesta porcină, a unei interdicții europene mai largi: Regulamentul (CE) nr. 1069/2009 interzice la articolul 11 hrănirea animalelor de fermă cu orice resturi de bucătărie.",
        ],
      },
      {
        h: "Zonele de restricții și județul Cluj",
        p: "Regulamentul de punere în aplicare (UE) 2023/594 împarte teritoriile afectate în zone de restricții I, II și III, listate în anexa I. Zona III înseamnă că boala a fost confirmată la porci deținuți; zona II, la mistreți; zona I este o fâșie vecină cu acestea (art. 2). Regulamentul se aplică până la 20 aprilie 2028 (art. 61).",
        more: [
          "În versiunea consolidată din 26 august 2026 a regulamentului, județul Cluj figurează în partea III a anexei I, alături de alte județe din România. Anexa se modifică des, așa că încadrarea la zi se verifică la direcția sanitar-veterinară județeană.",
          "Ce înseamnă asta pentru o gospodărie: autoritatea interzice circulația transporturilor de porci în, din și între zonele de restricții, cu derogări acordate caz cu caz (art. 9), și interzice scoaterea din zonele II și III a cărnii proaspete și a produselor din carne de la porcii ținuți acolo (art. 12). Normele românești trimit direct la aceste reguli pentru teritoriile listate (Ordinul nr. 130/2023, art. 6).",
          `Separat de aceste zone mari, în jurul fiecărui focar se instituie o zonă de protecție și una de supraveghere. Pentru pesta porcină africană, Regulamentul delegat (UE) 2020/687 dă raze minime de ${ZONE.protectionKm} km și ${ZONE.surveillanceKm} km (anexa V). Măsurile durează cel puțin ${ZONE.protectionDays} zile în zona de protecție, plus încă ${ZONE.extraDays} zile de supraveghere, și cel puțin ${ZONE.survDays} de zile în zona de supraveghere (anexele X și XI), socotite de la curățarea și dezinfecția preliminară a exploatației afectate.`,
        ],
      },
      {
        h: "Ce faci dacă un porc se îmbolnăvește sau moare",
        p: "Anunți imediat medicul veterinar. Legea cere notificarea medicului veterinar oficial sau a celui de liberă practică pentru orice modificare a stării de sănătate, orice moarte și orice avort la porcii deținuți (art. 10 alin. (1) lit. d), iar Regulamentul (UE) 2016/429 cere anunțarea de îndată a suspiciunii unei boli din categoria A, cum este pesta porcină africană (art. 18).",
        list: [
          "Nu tăia porcul bolnav și nu îl da la alții.",
          "Ține porcii suspecți separat și nu scoate niciun porc din curte.",
          "Păstrează pe loc gunoiul, așternutul și orice ar putea fi contaminat, ferite de alte animale.",
          "Limitează la strictul necesar intrările și ieșirile de oameni și vehicule.",
          "Urmează instrucțiunile primite de la autoritatea veterinară.",
        ],
        more: [
          "Primul punct vine din recomandările ANSVSA pentru gospodării: dacă medicul veterinar constată că porcul este bolnav, nu risca tăierea și consumul cărnii. Ceilalți pași sunt cei pe care Regulamentul delegat (UE) 2020/687 îi cere deținătorului la suspiciunea unei boli de categoria A, până când autoritatea infirmă boala (art. 5).",
          "Porcul mort nu se aruncă și nu se îngroapă după propria socoteală. Legea prevede că, la suspiciune sau confirmare de pestă porcină într-o gospodărie, ecarisarea se face după planul de măsuri aprobat de centrul local de combatere a bolilor, iar în celelalte cazuri după legislația în vigoare (art. 15). Medicul veterinar îți spune care este calea în localitatea ta.",
          "Dacă boala se confirmă, toți porcii din exploatația afectată sunt uciși cât mai repede, sub supravegherea medicilor veterinari oficiali (Regulamentul delegat (UE) 2020/687, art. 12).",
        ],
      },
      {
        h: "Despăgubirile: cine le acordă și când le pierzi",
        p: "Despăgubirile sunt reglementate chiar în Legea nr. 122/2023: art. 7 alin. (4) trimite la anexa nr. 5, iar banii vin de la ANSVSA, din bugetul național și din cel european (art. 7 alin. (5)). Dosarul se depune la direcția sanitar-veterinară și pentru siguranța alimentelor a județului (anexa nr. 5, art. 4).",
        more: [
          "Pentru porcii aflați în exploatație la data deciziei de ucidere se plătește prețul de piață. Se despăgubesc și furajele, produsele și materialele distruse din dispoziția autorității, la valoarea de achiziție, precum și dezinfectantele și celelalte produse folosite pentru măsurile impuse (anexa nr. 5, art. 1).",
        ],
        list: [
          "Nu primești despăgubire dacă exploatația nu respectă cerințele din anexa nr. 1 la lege, între care înregistrarea în SNIIA.",
          "Nu se despăgubesc, în gospodării, porcii de până la 60 de zile care nu sunt înregistrați în SNIIA.",
          "Nu primești despăgubire dacă la data deciziei de ucidere se constată nereguli de biosecuritate care ți-au fost aduse la cunoștință înainte și nu au fost remediate.",
          "Nu primești despăgubire dacă nu ai respectat dispozițiile sau restricțiile impuse de autoritate pentru prevenirea și combaterea bolii.",
        ],
        table: {
          caption: "Puncte de amendă pentru exploatația noncomercială de subzistență",
          head: ["Ce nu s-a respectat", "Puncte de amendă"],
          rows: [
            ["Anexa nr. 1 (cerințe pe tipuri de exploatație)", String(POINTS.anexa1)],
            ["Anexa nr. 2 (biosecuritate)", String(POINTS.anexa2)],
            ["Anexa nr. 3 (mișcarea porcilor)", String(POINTS.anexa3)],
            ["Alte prevederi ale legii", String(POINTS.alte)],
            ["Sancțiunea maximă", String(POINTS.max)],
          ],
          note: "Legea nr. 122/2023, anexa nr. 4; un punct de amendă înseamnă 10 % din salariul minim brut pe economie (art. 33 alin. (3)).",
        },
      },
    ],
    faqs: [
      {
        q: "Am voie să cresc porci în gospodărie?",
        a: "Da. Legea nr. 122/2023 prevede exploatația noncomercială, pentru consumul familiei, cu condiția să fie înregistrată în SNIIA, porcii să fie identificați individual și să fie respectate cerințele de biosecuritate.",
      },
      {
        q: "Cine pune crotalia și în cât timp?",
        a: "Medicul veterinar de liberă practică împuternicit, la cererea deținătorului; anexa nr. 1 la lege dă un termen de cel mult 7 zile de la notificare.",
      },
      {
        q: "Pot cumpăra purcei fără acte?",
        a: "Nu. Porcii vii se cumpără numai identificați și însoțiți de documentul de circulație și de certificatul sanitar-veterinar. Pentru transportul de porci neidentificați sau fără documente, legea prevede confiscarea animalelor și a mijlocului de transport și amendă de la 10.000 la 15.000 de lei.",
      },
      {
        q: "Primesc despăgubire dacă porcii sunt uciși din cauza pestei?",
        a: "Da, la prețul de piață, dacă exploatația este înregistrată, porcii sunt identificați și ai respectat regulile de biosecuritate și restricțiile impuse. Anexa nr. 5 la Legea nr. 122/2023 enumeră situațiile în care despăgubirea nu se acordă.",
      },
      {
        q: "Ce fac cu un porc găsit mort?",
        a: "Anunți imediat medicul veterinar, nu scoți niciun porc din curte și nu arunci sau îngropi animalul din proprie inițiativă: ecarisarea se face după regulile stabilite de autoritatea veterinară.",
      },
    ],
    sources: [
      {
        label:
          "Legea nr. 122/2023 privind exploatațiile de creștere a porcinelor și combaterea pestei porcine africane: art. 3, 7, 10, 15, 33 și anexele nr. 1, 2, 4 și 5",
        href: "https://legislatie.just.ro/Public/DetaliiDocument/310654",
        note: "forma consolidată la 31 mai 2026, cu modificarea anexei nr. 5 prin Legea nr. 228/2025",
      },
      {
        label: "Normele specifice aprobate prin Ordinul ANSVSA nr. 130/2023: art. 4 și 6–10",
        href: "https://legislatie.just.ro/Public/DetaliiDocument/310718",
        note: "forma consolidată la 8 iunie 2026",
      },
      {
        label:
          "Ordinul ANSVSA și MADR nr. 132/418/2023 privind condițiile și cerințele de biosecuritate, anexa, art. 1",
        href: "https://legislatie.just.ro/Public/DetaliiDocument/276415",
        note: "forma consolidată",
      },
      {
        label:
          "Regulamentul (UE) 2016/429 („Legea privind sănătatea animală”), art. 10, 18, 84 și 115",
        href: "https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:02016R0429-20210421",
        note: "versiunea consolidată",
      },
      {
        label: "Regulamentul de punere în aplicare (UE) 2023/594, art. 2, 9, 12 și 61 și anexa I",
        href: "https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:02023R0594-20260826",
        note: "versiunea consolidată din 26 august 2026; anexa I se modifică des",
      },
      {
        label: "Regulamentul delegat (UE) 2020/687, art. 5 și 12 și anexele V, X și XI",
        href: "https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:02020R0687-20261101",
        note: "versiunea consolidată",
      },
      {
        label:
          "ANSVSA, recomandări pentru perioada sărbătorilor de iarnă, comunicat din 8 decembrie 2021",
        href: "https://www.ansvsa.ro/blog/recomandarile-autoritatii-nationale-sanitare-veterinare-si-pentru-siguranta-alimentelor-adresate-consumatorilor-pentru-perioada-sarbatorilor-de-iarna/",
        note: "porcul bolnav nu se sacrifică; despăgubire numai pentru animalul identificat și înregistrat",
      },
      {
        label: "Regulamentul (CE) nr. 1069/2009, art. 11",
        href: "https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:02009R1069-20191214",
        note: "versiunea consolidată",
      },
    ],
    related: [
      { to: "/furaje-porci", label: "Furaje pentru porci pe faze de creștere" },
      { to: "/resturi-de-bucatarie-animale-lege", label: "Lături și resturi: ce e interzis" },
      { to: "/taierea-porcului-reguli-trichineloza", label: "Tăierea porcului: ce e obligatoriu" },
      { to: "/hrana-animale", label: "Hrană pentru animale" },
      { to: "/ghiduri", label: "Toate ghidurile" },
    ],
  };
}
