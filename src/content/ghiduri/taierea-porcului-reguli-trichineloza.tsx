import type { GuideBody, GuideMeta } from "@/lib/guides";

export const meta: GuideMeta = {
  title: "Tăierea porcului în gospodărie: ce e obligatoriu",
  description:
    "Ce cere legea la tăierea porcului acasă: asomare înainte de sângerare, medic veterinar, examen pentru Trichinella înainte de a mânca și interdicția de a vinde carnea.",
  label: "Tăierea porcului în gospodărie: ce e obligatoriu",
  blurb:
    "Asomarea, examenul pentru Trichinella, crotalia predată medicului veterinar și ce nu ai voie să vinzi.",
  cluster: "legi",
  published: "2026-12-18",
  verified: "2026-12-19",
  linkedFrom: ["/hrana-animale", "/furajare-iarna"],
};

// Regulamentul de punere în aplicare (UE) 2015/1375, anexa I capitolul I pct. 2 (grame).
const SAMPLE = { pillar: 1, pillarBreeding: 2, other: 2, otherBreeding: 4, pieces: 5 };
// Anexa II, metoda de congelare 1.
const FREEZE = { tempC: -25, hoursTo25cm: 240, hoursTo50cm: 480 };

export default function page(): GuideBody {
  return {
    intro:
      "Porcul crescut pentru familie poate fi tăiat acasă, dar trei lucruri nu sunt la alegere: animalul se asomează înainte de sângerare, carnea nu se mănâncă până nu ai rezultat negativ la examenul pentru Trichinella, iar carnea și preparatele nu se vând.",
    sections: [
      {
        h: "Ce reguli se aplică la consumul propriu",
        p: "Regulamentul (CE) nr. 1099/2009 privind protecția animalelor în momentul uciderii are un articol special pentru „consumul personal intern”. Când porcul este sacrificat în afara unui abator de proprietar sau de o persoană aflată sub răspunderea și supravegherea lui, pentru consumul gospodăriei, din tot regulamentul se aplică doar trei dispoziții (art. 10).",
        list: [
          "Animalul este ferit de orice durere, chin sau suferință care pot fi evitate, în timpul uciderii și al operațiunilor legate de ea (art. 3 alin. (1)).",
          "Animalul este ucis numai după asomare, printr-o metodă din anexa I, iar pierderea cunoștinței se menține până la moarte (art. 4 alin. (1)).",
          "Uciderea o face numai o persoană cu un nivel de competență adecvat (art. 7 alin. (1)).",
        ],
        more: [
          "Certificatul de competență, cerut personalului din abatoare, nu este printre dispozițiile aplicabile gospodăriei. Regulamentul lasă însă statelor dreptul de a adopta norme naționale mai stricte pentru uciderea în afara abatorului (art. 26 alin. (2) lit. a) și tot lor stabilirea sancțiunilor (art. 23).",
        ],
      },
      {
        h: "Asomarea: ce înseamnă și ce metode sunt admise",
        p: "Asomarea este, în definiția regulamentului, orice procedeu aplicat intenționat care duce la pierderea cunoștinței și a sensibilității fără durere. Înjunghierea unui porc conștient nu îndeplinește această condiție: sângerarea vine după asomare, nu în locul ei.",
        more: [
          "Anexa I enumeră metodele. Pentru toate speciile, deci și pentru porci, sunt admise dispozitivul cu bolț captiv penetrant, arma de foc cu proiectil liber și asomarea electrică. Lovitura puternică în cap este prevăzută doar pentru animale de cel mult 5 kg, între care porcinele tinere, deci nu pentru un porc de tăiat.",
          "Bolțul captiv și asomarea electrică aplicată numai la cap sunt „asomare simplă”: nu omoară animalul pe loc. De aceea art. 4 cere ca ele să fie urmate cât de repede posibil de procedeul care asigură moartea, de regulă sângerarea.",
          "În recomandările sale pentru sărbători, ANSVSA le spune proprietarilor să cheme medicul veterinar înainte de tăiere, între altele pentru asomarea porcului. Este calea cea mai simplă de a avea și metoda potrivită, și persoana competentă.",
        ],
      },
      {
        h: "Medicul veterinar: înainte și după tăiere",
        p: "ANSVSA cere ca sacrificarea porcilor în gospodărie să se facă sub control sanitar-veterinar, pentru verificarea sănătății animalului și a siguranței cărnii (comunicatul din 3 decembrie 2026). Legea nr. 122/2023 pune aceeași obligație în sarcina deținătorului: la sacrificările din exploatație îi cere medicului veterinar de liberă practică examinarea carcasei și a organelor și respectă recomandările primite (art. 10 alin. (1) lit. e).",
        list: [
          "Înainte de tăiere, medicul verifică starea de sănătate a porcului și îți spune ce probe se iau.",
          "Dacă medicul constată că porcul este bolnav, nu îl tăia și nu consuma carnea; ANSVSA arată că statul despăgubește la valoarea de piață numai animalul identificat și înregistrat.",
          "După tăiere, crotalia porcului se predă medicului veterinar de liberă practică împuternicit în cel mult 7 zile, pentru actualizarea bazei naționale de date.",
        ],
        more: [
          "În perioada sărbătorilor, medicii veterinari din direcțiile județene și din circumscripțiile sanitare veterinare oficiale au program prelungit, inclusiv în weekend; programul și numerele de contact se afișează pe site-urile direcțiilor și la punctele de lucru.",
        ],
      },
      {
        h: "Examenul pentru Trichinella: de ce și când",
        p: "Trichinella este un vierme parazit care se poate găsi în carnea de porc, de mistreț și de cal; consumul de carne infestată poate provoca boli grave la om, cum notează Regulamentul de punere în aplicare (UE) 2015/1375 în expunerea de motive. ANSVSA cere ca orice carne de porc domestic sau de mistreț să treacă prin examen înainte de a fi consumată.",
        more: [
          "Regula practică este cea din recomandările ANSVSA: nu mânca și nu prepara carnea până nu ai de la medicul veterinar rezultatul negativ. Asta include carnea friptă în ziua tăierii și carnea pusă la cârnați: proba se duce întâi, pomana porcului se face după.",
          "Examenul se face și pentru porcii neidentificați, care nu figurează în baza națională de date: ANSVSA precizează că examinarea este obligatorie pentru toți porcii sacrificați.",
          "Regulamentul european citat reglementează controalele oficiale din abatoare, unde toate carcasele din exploatații fără statut de adăpost controlat sunt examinate sistematic și nu pot părăsi abatorul înainte de rezultatul negativ (art. 2 și 4). Pentru tăierea din gospodărie, obligația este formulată de ANSVSA; actul românesc și articolul care o prevăd nu au fost identificate la data verificării, așa că nu sunt citate aici.",
        ],
      },
      {
        h: "Ce probă se ia și unde se duce",
        p: "Locul preferat este diafragma. ANSVSA indică recoltarea de probe din pilierii diafragmatici, din partea musculară a diafragmei de lângă coaste sau stern, din mușchii dintre coaste, din mușchii maseteri, din limbă și din mușchii abdominali, fiecare bucată cam cât o nucă.",
        more: [
          "Cantitățile minime care intră efectiv în analiză sunt mai mici și sunt fixate în anexa I la Regulamentul (UE) 2015/1375; tabelul de mai jos le redă.",
          "Metoda de referință este digestia artificială, după standardul ISO 18743:2015 cu amendamentul din 2023. Denumirea populară de „examen trichineloscopic” a rămas de la metoda veche; expunerea de motive a regulamentului arată că examenul trichineloscopic nu depistează speciile de Trichinella neînchistate și nu mai trebuie recomandată.",
          "Proba se duce la medicul veterinar sau la unul dintre centrele autorizate. Lista locurilor unde se face examenul este afișată de direcția sanitar-veterinară județeană și de circumscripțiile sanitare veterinare oficiale; pentru județul Cluj, întreabă la DSVSA Cluj sau la medicul veterinar din comună.",
        ],
        table: {
          caption: "Cantitatea minimă de probă pentru porcul domestic",
          head: ["De unde se ia", "Porc la îngrășat", "Scroafă sau vier de reproducție"],
          rows: [
            [
              "Pilier diafragmatic, la trecerea dintre partea musculară și cea tendinoasă",
              `cel puțin ${SAMPLE.pillar} g`,
              `cel puțin ${SAMPLE.pillarBreeding} g`,
            ],
            [
              "În lipsa pilierilor: diafragmă lângă coaste sau stern, mușchi maxilar, limbă, mușchi abdominali",
              `${SAMPLE.other} g`,
              `${SAMPLE.otherBreeding} g`,
            ],
            [
              "Bucăți de carne: mușchi striat cu puțină grăsime, cât mai aproape de os sau tendon",
              `cel puțin ${SAMPLE.pieces} g`,
              `cel puțin ${SAMPLE.pieces} g`,
            ],
          ],
          note: "Regulamentul de punere în aplicare (UE) 2015/1375, anexa I, capitolul I, punctul 2, versiunea consolidată din 9 aprilie 2025.",
        },
      },
      {
        h: "Cât costă examenul",
        p: "Cea mai recentă cifră oficială găsită este un interval: în comunicatul din 3 decembrie 2026, ANSVSA arată că examenul se face doar în centre autorizate și costă între 30 și 101 lei plus TVA, în funcție de laborator și de procedura aplicată.",
        more: [
          "Tariful exact al laboratorului sau al cabinetului la care duci proba nu este trecut aici, pentru că nu există o sursă oficială citită pentru fiecare în parte. Întreabă înainte, la medicul veterinar sau la direcția județeană.",
        ],
      },
      {
        h: "Congelatorul nu înlocuiește examenul",
        p: `Regulamentul (UE) 2015/1375 scutește de examinare carnea de porc congelată, dar numai dacă tratamentul se face sub supravegherea autorității competente și în condițiile din anexa II (art. 3 alin. (1)). Prima metodă descrisă acolo cere o cameră frigorifică la cel mult ${FREEZE.tempC} °C, cu temperatura înregistrată continuu, și cel puțin ${FREEZE.hoursTo25cm} de ore pentru bucăți de până la 25 cm grosime, respectiv ${FREEZE.hoursTo50cm} de ore pentru cele între 25 și 50 cm.`,
        more: [
          `Socotit în zile, înseamnă ${FREEZE.hoursTo25cm / 24} zile, respectiv ${FREEZE.hoursTo50cm / 24} de zile, la o temperatură pe care regulamentul o cere măsurată cu aparate etalonate. Lada frigorifică de acasă nu este un astfel de tratament supravegheat, deci nu te scutește de examen.`,
          "Purceii de lapte neînțărcați, mai mici de cinci săptămâni, sunt scutiți de examinare în regulamentul european (art. 3 alin. (2)); dispoziția este scrisă pentru abatoare, așa că întreabă medicul veterinar dacă tai acasă un purcel atât de mic.",
        ],
      },
      {
        h: "Ce nu ai voie să vinzi",
        p: "Carnea din tăierea tradițională în gospodărie este destinată exclusiv consumului familiei și nu poate fi comercializată, spune ANSVSA în comunicatul din 3 decembrie 2026. Aceeași regulă apare în comunicatele din anii anteriori și pentru porcul viu crescut în gospodărie și pentru produsele din carne.",
        list: [
          "Nu se vând carnea, slănina, cârnații, caltaboșii sau alte preparate din porcul tăiat acasă.",
          "Este interzisă comercializarea cărnii provenite din gospodării aflate în zone cu restricții pentru pesta porcină africană.",
          "Comercializarea cărnii de porc necontrolate sanitar-veterinar este, potrivit ANSVSA, contravenție sancționată cu amenzi de până la 40.000 de lei; comunicatul nu indică articolul de lege, deci cifra este redată aici ca informație a autorității.",
        ],
        more: [
          "Legătura cu pesta porcină africană este directă: Regulamentul de punere în aplicare (UE) 2023/594 interzice scoaterea cărnii proaspete și a produselor din carne de la porcii ținuți în zonele de restricții II și III în afara acestor zone (art. 12), iar județul Cluj figura în zona III în versiunea consolidată din 26 august 2026.",
          "Ce nu a putut fi confirmat din surse oficiale citite: articolul din legislația românească ce sancționează tăierea fără asomare în gospodărie și cuantumul amenzii. Dacă ai nevoie de el, cere-l direcției sanitar-veterinare.",
        ],
      },
    ],
    faqs: [
      {
        q: "Este obligatorie asomarea la tăierea porcului acasă?",
        a: "Da. Regulamentul (CE) nr. 1099/2009 păstrează pentru consumul propriu, la articolul 10, obligația din articolul 4 alineatul (1): animalul este ucis numai după asomare, iar pierderea cunoștinței se menține până la moarte.",
      },
      {
        q: "Pot mânca din porc în ziua tăierii?",
        a: "Numai după ce ai rezultatul negativ la examenul pentru Trichinella. ANSVSA cere să nu consumi și să nu prepari carnea până atunci.",
      },
      {
        q: "Ce probă duc pentru Trichinella?",
        a: "Bucăți de mărimea unei nuci din pilierii diafragmei și, după indicația medicului veterinar, din mușchii dintre coaste, maseteri, limbă sau mușchii abdominali. Regulamentul (UE) 2015/1375 cere cel puțin 1 g din pilierul diafragmatic pentru analiza propriu-zisă.",
      },
      {
        q: "Cât costă examenul trichineloscopic?",
        a: "ANSVSA a comunicat la 3 decembrie 2026 un interval de 30–101 lei plus TVA, în funcție de laborator și procedură. Tariful exact îl afli de la centrul autorizat la care duci proba.",
      },
      {
        q: "Am voie să vând carne sau cârnați din porcul tăiat acasă?",
        a: "Nu. Carnea din sacrificarea în gospodărie este destinată exclusiv consumului familiei; ANSVSA anunță amenzi de până la 40.000 de lei pentru comercializarea cărnii de porc necontrolate sanitar-veterinar.",
      },
      {
        q: "Dacă țin carnea la congelator mai trebuie examen?",
        a: "Da. Scutirea prin congelare din Regulamentul (UE) 2015/1375 se aplică doar tratamentelor făcute sub supravegherea autorității, la cel mult −25 °C și timp de cel puțin 240 de ore, nu congelatorului de acasă.",
      },
    ],
    sources: [
      {
        label: "Regulamentul (CE) nr. 1099/2009, art. 2, 3, 4, 7, 10, 23 și 26 și anexa I",
        href: "https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:02009R1099-20260806",
        note: "versiunea consolidată din 6 august 2026",
      },
      {
        label: "Regulamentul de punere în aplicare (UE) 2015/1375, art. 1–4 și anexele I și II",
        href: "https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:02015R1375-20250409",
        note: "versiunea consolidată din 9 aprilie 2025; considerentele sunt în textul inițial",
      },
      {
        label:
          "ANSVSA, „Recomandări pentru cetățeni, controale intensificate pentru comercianți în perioada Sărbătorilor de iarnă”, 3 decembrie 2026",
        href: "https://www.ansvsa.ro/blog/ansvsa-recomandari-pentru-cetateni-controale-intensificate-pentru-comercianti-in-perioada-sarbatorilor-de-iarna-2/",
        note: "control sanitar-veterinar, examen obligatoriu, cost 30–101 lei + TVA, interdicția de comercializare",
      },
      {
        label:
          "ANSVSA, recomandări adresate consumatorilor pentru perioada sărbătorilor de iarnă, 8 decembrie 2021",
        href: "https://www.ansvsa.ro/blog/recomandarile-autoritatii-nationale-sanitare-veterinare-si-pentru-siguranta-alimentelor-adresate-consumatorilor-pentru-perioada-sarbatorilor-de-iarna/",
        note: "vizita medicului veterinar, asomarea, locurile de recoltare, predarea crotaliei în 7 zile",
      },
      {
        label: "Legea nr. 122/2023, art. 10 alin. (1) lit. e)",
        href: "https://legislatie.just.ro/Public/DetaliiDocument/310654",
        note: "forma consolidată la 31 mai 2026",
      },
      {
        label: "Regulamentul de punere în aplicare (UE) 2023/594, art. 12 și anexa I",
        href: "https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:02023R0594-20260826",
        note: "versiunea consolidată din 26 august 2026",
      },
    ],
    related: [
      {
        to: "/pesta-porcina-africana-reguli-gospodarie",
        label: "Pesta porcină africană: reguli pentru gospodării",
      },
      { to: "/furaje-porci", label: "Furaje pentru porci pe faze de creștere" },
      { to: "/resturi-de-bucatarie-animale-lege", label: "Lături și resturi: ce e interzis" },
      { to: "/hrana-animale", label: "Hrană pentru animale" },
      { to: "/ghiduri", label: "Toate ghidurile" },
    ],
  };
}
