import type { GuideBody, GuideMeta } from "@/lib/guides";

export const meta: GuideMeta = {
  title: "Gripa aviară: ce are de făcut o gospodărie",
  description:
    "Ce faci cu păsările din curte când crește riscul de gripă aviară: păsări închise, hrană și apă sub acoperiș, semne de alarmă, cui anunți și zona de 3 și 10 km.",
  label: "Gripa aviară: ce are de făcut o gospodărie",
  blurb:
    "Măsurile ANSVSA pentru păsările din curte și ce se întâmplă în zona de protecție și de supraveghere.",
  cluster: "legi",
  published: "2026-12-18",
  verified: "2026-12-19",
  linkedFrom: ["/furaje-gaini", "/gaini-brahma"],
};

// Regulamentul delegat (UE) 2020/687, anexele V, X și XI, rândul „Gripa aviară înalt patogenă”.
const HPAI = {
  protectionKm: 3,
  surveillanceKm: 10,
  protectionDays: 21,
  extraDays: 9,
  survDays: 30,
};

export default function page(): GuideBody {
  const protectionTotal = HPAI.protectionDays + HPAI.extraDays;

  return {
    intro: `Când autoritatea veterinară anunță risc de gripă aviară, păsările din curte se țin închise sau, dacă nu se poate, se hrănesc și se adapă numai sub acoperiș, unde nu ajung păsările sălbatice. Orice moarte neobișnuită se anunță imediat medicului veterinar, iar în jurul unui focar se instituie o zonă de protecție de ${HPAI.protectionKm} km și una de supraveghere de ${HPAI.surveillanceKm} km.`,
    sections: [
      {
        h: "Măsurile pentru păsările din curte",
        p: "Lista de mai jos adună măsurile pe care ANSVSA le-a cerut crescătorilor din gospodării în avertizarea din 14 noiembrie 2025, în comunicatul din 7 decembrie 2021 și pe pagina sa despre bolile păsărilor. Toate urmăresc același lucru: păsările domestice să nu aibă contact, nici direct, nici prin hrană și apă, cu păsările sălbatice.",
        list: [
          "Ține păsările în spații închise sau protejate. Dacă nu ai cum, hrănește-le și adapă-le numai într-un loc acoperit, la care păsările sălbatice nu au acces.",
          "Separă rațele și gâștele de găini, curci și celelalte păsări: pot purta virusul fără să arate semne.",
          "Nu adăpa păsările cu apă din lacuri, bălți, canale sau alte ape de suprafață la care vin păsări sălbatice.",
          "Nu lăsa rațele și gâștele pe bălți sau lacuri și limitează accesul tuturor păsărilor la luciuri de apă.",
          "Limitează intrarea altor persoane și a altor animale în locul unde stau păsările; cel mai bine intră o singură persoană.",
          "Folosește altă încălțăminte pentru curtea păsărilor sau dezinfecteaz-o înainte de a intra, la fel și uneltele.",
          "Ține la distanță rozătoarele și animalele de companie.",
        ],
        more: [
          "Pentru furaje, consecința practică este simplă: sacii și hrănitoarele stau sub acoperiș, iar grăunțele nu se aruncă pe jos în curtea deschisă, unde ajung și păsările sălbatice.",
          "Tot ANSVSA le cere celor care găsesc păsări sălbatice moarte sau bolnave să nu le atingă și să anunțe autoritățile.",
        ],
      },
      {
        h: "Recomandare sau obligație",
        p: "Lista de mai sus este formulată de ANSVSA ca recomandare pentru gospodării. Ea devine obligație atunci când autoritatea dispune măsuri: în decembrie 2021, de exemplu, ANSVSA a dispus pentru exploatațiile comerciale cu creștere în aer liber ca toate păsările să fie ținute închise, iar gospodăriilor le-a transmis aceleași măsuri, cu mențiunea că păsările se țin închise în spații amenajate.",
        more: [
          "Baza generală este Regulamentul (UE) 2016/429: oricine deține animale răspunde de sănătatea lor și de reducerea riscului de răspândire a bolilor și ia măsurile de biosecuritate potrivite, între care regulamentul numește închiderea, împrejmuirea și acoperișurile (art. 10).",
          "Dacă la data la care citești sunt sau nu dispuse măsuri pentru județul Cluj nu se poate spune dintr-un ghid: situația se schimbă de la o săptămână la alta. Verifică anunțurile direcției sanitar-veterinare județene și ale ANSVSA sau întreabă medicul veterinar din comună.",
        ],
      },
      {
        h: "Semnele de alarmă",
        p: "Boala se întinde repede și prinde multe păsări deodată. ANSVSA descrie, pe pagina sa despre bolile păsărilor domestice, următoarele semne.",
        list: [
          "Păsările nu mai mănâncă și stau ghemuite, cu aripile lăsate.",
          "Creasta și bărbițele sunt umflate, roșu-închis.",
          "Apar pete vineții pe picioare și scurgeri din cioc și din nări.",
          "Capul și gâtul se umflă și se colorează în violet, pasărea respiră greu și are diaree.",
          "Pot apărea tremurături ale capului, răsucirea gâtului și paralizii.",
        ],
        more: [
          "Rațele și gâștele pot purta virusul fără să arate nimic, iar ANSVSA cere anunțarea imediată a oricărei mortalități neobișnuite, nu doar a păsărilor cu semne clare.",
          "Confirmarea o face laboratorul, pe probe luate de serviciul veterinar; nu aștepta să vezi dacă boala trece de la sine.",
        ],
      },
      {
        h: "Cui anunți și ce faci până vine medicul",
        p: "Anunți fără întârziere medicul veterinar de liberă practică împuternicit din localitate sau direcția sanitar-veterinară și pentru siguranța alimentelor a județului. Regulamentul (UE) 2016/429 cere notificarea de îndată a suspiciunii unei boli din categoria A, cum este gripa aviară înalt patogenă, și anunțarea unui medic veterinar pentru mortalitățile anormale (art. 18).",
        list: [
          "Ține păsările bolnave sau suspecte separat de celelalte.",
          "Nu scoate din curte nicio pasăre și nu aduce altele; nu vinde și nu da ouă sau păsări vecinilor.",
          "Păstrează pe loc gunoiul, așternutul și tot ce ar putea fi contaminat, ferit de alte animale.",
          "Oprește vizitele care nu sunt necesare.",
          "Nu arunca și nu îngropa păsările moarte până nu primești instrucțiuni.",
        ],
        more: [
          "Primele patru sunt obligațiile pe care Regulamentul delegat (UE) 2020/687 le dă deținătorului la suspiciunea unei boli de categoria A, până când autoritatea o infirmă (art. 5); gripa aviară înalt patogenă este tratată în regulament ca boală din această categorie. Tot acolo se cere respectarea instrucțiunilor autorității, de unde și ultimul punct.",
          "ANSVSA mai cere supravegherea copiilor, care nu trebuie lăsați să se joace cu păsări bolnave sau moarte, și spălarea mâinilor cu apă și săpun după contactul cu păsările, carnea sau ouăle.",
        ],
      },
      {
        h: "Ce se întâmplă dacă boala se confirmă",
        p: "În exploatația afectată, toate păsările sunt ucise cât mai repede, pe loc, sub supravegherea medicilor veterinari oficiali, iar cadavrele, furajele și materialele contaminate sunt eliminate (Regulamentul delegat (UE) 2020/687, art. 12). Urmează curățarea și dezinfecția.",
        more: [
          `În jurul focarului, autoritatea instituie imediat o zonă de restricții formată dintr-o zonă de protecție și una de supraveghere (art. 21). Pentru gripa aviară înalt patogenă, razele minime sunt de ${HPAI.protectionKm} km și ${HPAI.surveillanceKm} km, măsurate ca un cerc cu centrul în exploatația afectată (anexa V).`,
          "Un exemplu românesc: în octombrie 2023, ANSVSA a anunțat un focar de H5N1 într-o gospodărie cu 120 de păsări din județul Teleorman. Ancheta a arătat că proprietarul vânduse 25 de păsări unui vecin; au fost ucise toate cele 145 de păsări, gospodăriile au fost dezinfectate, iar în jur s-au delimitat zonele de 3 și 10 km.",
          "Despăgubirea proprietarilor pentru păsările ucise nu este tratată aici: actul românesc care o reglementează pentru păsări nu a fost citit la data verificării. Întreabă direcția sanitar-veterinară ce documente îți trebuie.",
        ],
      },
      {
        h: "Dacă gospodăria ta este în zona de protecție sau de supraveghere",
        p: "Nu trebuie să ai păsări bolnave ca să fii prins în zonă: ajunge ca un focar să fie la mai puțin de 10 km. În toate exploatațiile cu păsări din ambele zone, autoritatea dispune aceleași măsuri de bază (art. 25 și 40).",
        list: [
          "Păsările se țin separat de animalele sălbatice.",
          "Orice creștere a îmbolnăvirilor sau a mortalității și orice scădere vizibilă a ouatului se anunță imediat autorității.",
          "La intrarea și la ieșirea din curtea păsărilor se folosesc mijloace de dezinfecție, iar cine intră respectă măsurile de biosecuritate.",
          "Se ține evidența persoanelor care vizitează exploatația.",
          "Păsările moarte se elimină după regulile date de autoritate.",
        ],
        more: [
          "Pe lângă acestea, sunt interzise o serie de activități, enumerate în anexa VI pentru gripa aviară: scoaterea păsărilor din exploatațiile din zonă și aducerea altora, târgurile, piețele și expozițiile cu păsări, circulația ouălor de incubație, scoaterea ouălor de consum din exploatațiile din zonă, a gunoiului și așternutului și a penelor. Autoritatea poate acorda derogări în condițiile din regulament.",
          "Pentru o gospodărie, asta înseamnă concret: nu vinzi și nu cumperi păsări sau pui, nu duci ouă la piață și nu dai ouă de incubat cât timp ține restricția. Medicii veterinari oficiali vizitează exploatațiile din zona de protecție și un eșantion din cele din zona de supraveghere (art. 26 și 41).",
        ],
        table: {
          caption: "Zonele din jurul unui focar de gripă aviară înalt patogenă",
          head: ["Regulă", "Zona de protecție", "Zona de supraveghere"],
          rows: [
            ["Raza minimă", `${HPAI.protectionKm} km`, `${HPAI.surveillanceKm} km`],
            [
              "Durata minimă a măsurilor",
              `${HPAI.protectionDays} de zile, apoi încă ${HPAI.extraDays} zile cu măsurile zonei de supraveghere`,
              `${HPAI.survDays} de zile`,
            ],
            [
              "De când se numără",
              "de la curățarea și dezinfecția preliminară a exploatației afectate",
              "de la curățarea și dezinfecția preliminară a exploatației afectate",
            ],
          ],
          note: "Regulamentul delegat (UE) 2020/687, anexele V, X și XI și art. 39 și 55. Termenele sunt minime.",
        },
      },
      {
        h: "Cât durează",
        p: `În zona de protecție, măsurile țin cel puțin ${HPAI.protectionDays} de zile, după care se aplică încă ${HPAI.extraDays} zile regimul zonei de supraveghere: în total cel puțin ${protectionTotal} de zile. În zona de supraveghere, durata minimă este de ${HPAI.survDays} de zile.`,
        more: [
          "Termenele sunt minime și se numără de la terminarea curățării și dezinfecției preliminare din exploatația afectată, nu de la data la care a fost anunțat focarul. Ridicarea măsurilor mai cere ca vizitele și examinările din zonă să fi avut rezultate favorabile (art. 39 și 55).",
          "ANSVSA arată că este lipsit de pericol consumul de carne de pasăre și de ouă bine preparate termic. Restricțiile privesc mișcarea păsărilor și a produselor, ca boala să nu fie dusă dintr-o curte în alta.",
        ],
      },
    ],
    faqs: [
      {
        q: "Trebuie să țin găinile închise?",
        a: "Când ANSVSA sau direcția sanitar-veterinară dispune sau recomandă acest lucru, da. Dacă nu ai unde să le închizi, măsura minimă este hrănirea și adăparea numai sub acoperiș, într-un loc la care păsările sălbatice nu ajung.",
      },
      {
        q: "Cui anunț dacă îmi mor mai multe păsări?",
        a: "Medicului veterinar de liberă practică împuternicit din localitate sau direcției sanitar-veterinare și pentru siguranța alimentelor a județului, imediat. Până atunci nu scoți păsări sau ouă din curte.",
      },
      {
        q: "Ce înseamnă zona de protecție și zona de supraveghere?",
        a: `Sunt cele două părți ale zonei de restricții din jurul unui focar: cel puțin ${HPAI.protectionKm} km, respectiv ${HPAI.surveillanceKm} km de la exploatația afectată. În ambele, păsările se țin separat de cele sălbatice și este interzisă mișcarea păsărilor și a ouălor, cu derogările acordate de autoritate.`,
      },
      {
        q: "Cât țin restricțiile?",
        a: `Cel puțin ${protectionTotal} de zile în zona de protecție (${HPAI.protectionDays} plus ${HPAI.extraDays}) și cel puțin ${HPAI.survDays} de zile în zona de supraveghere, socotite de la curățarea și dezinfecția preliminară a exploatației afectate.`,
      },
      {
        q: "Pot mânca ouăle și carnea de la păsările mele?",
        a: "ANSVSA arată că este lipsit de pericol consumul de carne de pasăre și de ouă bine preparate termic. Dacă păsările sunt bolnave sau ai o suspiciune, nu tăia și nu consuma nimic până nu vorbești cu medicul veterinar.",
      },
    ],
    sources: [
      {
        label:
          "ANSVSA, „ANSVSA avertizează asupra riscului crescut al gripei aviare și solicită aplicarea strictă a măsurilor de biosecuritate”, 14 noiembrie 2025",
        href: "https://www.ansvsa.ro/blog/ansvsa-avertizeaza-asupra-riscului-crescut-al-gripei-aviare-si-solicita-aplicarea-stricta-a-masurilor-de-biosecuritate/",
      },
      {
        label:
          "ANSVSA, „Măsuri de prevenire a apariției focarelor de gripă aviară”, 7 decembrie 2021",
        href: "https://www.ansvsa.ro/blog/masuri-de-prevenirea-a-aparitiei-focarelor-de-gripa-aviara/",
      },
      {
        label: "ANSVSA, pagina „Boli păsări domestice”: semnele gripei aviare și sfaturi",
        href: "https://www.ansvsa.ro/sanatate-bunastare-si-nutritie-animala/sanatatea-animalelor/boli-pasari-domestice/",
      },
      {
        label:
          "ANSVSA, „Focar de gripă aviară diagnosticat la o gospodărie din județul Teleorman”, 28 octombrie 2023",
        href: "https://www.ansvsa.ro/blog/focar-de-gripa-aviara-diagnosticat-la-o-gospodarie-din-judetul-teleorman/",
      },
      {
        label:
          "Regulamentul delegat (UE) 2020/687, art. 5, 12, 21, 25–27, 39–42 și 55 și anexele V, VI, X și XI",
        href: "https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:02020R0687-20261101",
        note: "versiunea consolidată din 1 noiembrie 2026",
      },
      {
        label: "Regulamentul (UE) 2016/429, art. 10 și 18",
        href: "https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:02016R0429-20210421",
        note: "versiunea consolidată",
      },
    ],
    related: [
      { to: "/furaje-gaini", label: "Furaje pentru găini" },
      { to: "/hranire-gaini-ouatoare", label: "Hrănirea găinilor ouătoare" },
      { to: "/gaini-brahma", label: "Găini Brahma" },
      { to: "/depozitare-furaje", label: "Depozitarea furajelor" },
      { to: "/resturi-de-bucatarie-animale-lege", label: "Lături și resturi: ce e interzis" },
      { to: "/ghiduri", label: "Toate ghidurile" },
    ],
  };
}
