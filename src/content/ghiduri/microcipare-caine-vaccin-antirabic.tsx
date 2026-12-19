import type { GuideBody, GuideMeta } from "@/lib/guides";

export const meta: GuideMeta = {
  title: "Microciparea și vaccinul antirabic: ce e obligatoriu",
  description:
    "Până când trebuie microcipat un câine, cine o face, ce este RECS, când se face vaccinul antirabic și ce amenzi prevede legea, cu articolele din actele citite.",
  label: "Microciparea și vaccinul antirabic la câini",
  blurb:
    "Termenul de 90 de zile, carnetul de sănătate, RECS, vaccinarea antirabică și amenzile, cu articolul din lege.",
  cluster: "legi",
  published: "2026-12-18",
  verified: "2026-12-19",
  linkedFrom: ["/hrana-caini", "/accesorii-caini"],
};

export default function page(): GuideBody {
  return {
    intro:
      "Orice câine cu stăpân trebuie microcipat și înscris în Registrul de evidență a câinilor cu stăpân (RECS) în cel mult 90 de zile de la fătare și, oricum, înainte de a fi vândut, donat sau scos în spații publice. Vaccinarea antirabică este tot obligația proprietarului. Mai jos sunt termenele, documentele și amenzile, fiecare cu actul și articolul din care provine.",
    sections: [
      {
        h: "Până când trebuie microcipat câinele",
        p: "Obligația este în Ordonanța de urgență a Guvernului nr. 155/2001: articolul 8 alineatul (4) cere proprietarilor și deținătorilor să își identifice câinii prin microcipare, iar articolul 13^3 alineatul (5) spune că identificarea câinilor cu stăpân este obligatorie și că o plătește cel care deține câinele. Termenele sunt în Normele aprobate prin Ordinul ANSVSA nr. 1/2014, la articolele 4 și 7.",
        table: {
          caption: "Termene de identificare și înregistrare",
          head: ["Situație", "Termen", "Unde scrie"],
          rows: [
            [
              "Pui cu proprietar",
              "Cel mult 90 de zile de la fătare și, în orice caz, înainte de vânzare, donare sau scoaterea în spații publice",
              "Norme, art. 4 alin. (1) lit. a) și art. 7 alin. (1)",
            ],
            [
              "Câine adult cu proprietar, încă nemicrocipat",
              "La cererea proprietarului și, în orice caz, înainte de vânzare, donare sau scoaterea în spații publice",
              "Norme, art. 4 alin. (1) lit. b)",
            ],
            [
              "Câine adoptat dintr-un adăpost public",
              "În momentul adopției, înainte de a părăsi adăpostul",
              "Norme, art. 4 alin. (1) lit. c)",
            ],
            [
              "Înscrierea în RECS",
              "Odată cu microciparea, la cabinet; în cel mult 5 zile dacă medicul a venit la domiciliu sau dacă înregistrarea nu a fost posibilă din motive tehnice",
              "Norme, art. 4 alin. (1) lit. d)",
            ],
          ],
          note: "Norme = Normele din 7 ianuarie 2014 privind identificarea și înregistrarea câinilor cu stăpân, forma consolidată la 7 februarie 2024.",
        },
        more: [
          "Normele mai rețin, la articolul 7 alineatul (2), că pentru câinii care aveau deja peste 90 de zile la intrarea lor în vigoare termenul a fost 1 ianuarie 2015. Pentru un câine adult care nu are încă microcip nu există, așadar, o perioadă de grație: trebuie identificat înainte de a mai ieși cu el pe stradă.",
          "Consecința practică este la articolul 4 alineatul (2) din norme: un câine neidentificat și neînregistrat, găsit în spațiu public, este considerat câine fără stăpân și tratat ca atare.",
        ],
      },
      {
        h: "Cine pune microcipul și ce fel de microcip",
        p: "Microcipul se implantează numai de medici veterinari înregistrați ca identificatori și operatori ai RECS (norme, art. 8 alin. (7)). Aceștia lucrează în cabinete și clinici veterinare înscrise în registrul Colegiului Medicilor Veterinari sau în clinicile universităților (art. 3 alin. (5)). Nu îl poate pune crescătorul, vânzătorul sau proprietarul.",
        more: [
          "Normele definesc microcipul ca dispozitiv pasiv, citit prin radiofrecvență, care respectă standardele ISO 11784 și 11785 (art. 2 lit. b)). Codul unic are 15 cifre (art. 2 lit. e)), iar codul de țară al României este 642 (art. 2 lit. d)). Un câine microcipat înainte de intrarea în vigoare a normelor cu un cip care nu respectă aceste standarde se identifică din nou (art. 4 alin. (4)).",
          "Costul identificării și al înregistrării îl suportă proprietarul (norme, art. 7 alin. (10)). Ordonanța permite consiliilor locale și județene să subvenționeze identificarea și sterilizarea câinilor de rasă comună și a metișilor (art. 2^1), dar nu le obligă. Prețul microcipării nu este stabilit de aceste acte și nu a putut fi confirmat dintr-o sursă oficială; întreabă la cabinet și la primărie.",
        ],
      },
      {
        h: "Carnetul de sănătate și RECS",
        p: "Pentru fiecare câine identificat și înregistrat se eliberează un carnet de sănătate cu serie și număr unic (norme, art. 5 alin. (1) lit. c)). Medicul trece obligatoriu numărul microcipului în carnet și, dacă există, în pașaport (ordonanță, art. 13^3 alin. (3)).",
        list: [
          "Câinii circulă pe teritoriul României numai identificați, înregistrați și însoțiți de carnetul de sănătate (norme, art. 3 alin. (2)).",
          "Când ieși cu câinele în spații publice trebuie să ai carnetul asupra ta (norme, art. 7 alin. (5); aceeași obligație apare în Normele metodologice aprobate prin Hotărârea Guvernului nr. 1.059/2013, la art. 43 alin. (1)).",
          "Dacă pierzi sau deteriorezi carnetul, se eliberează unul nou, cu altă serie, legat în evidență de cel vechi (norme, art. 5 alin. (1) lit. d)).",
          "Pentru ieșirea din țară este nevoie, în plus, de pașaport; medicul îl eliberează la cerere, dacă datele din carnet și din RECS arată că vaccinarea antirabică a fost făcută după microcipare și, la prima vaccinare sau la un rapel făcut după mai mult de 12 luni, că au trecut cel puțin 21 de zile de la ea (norme, art. 7 alin. (6) și art. 8 alin. (4) lit. e^1)).",
        ],
      },
      {
        h: "Ce este RECS",
        p: "RECS este baza de date electronică în care sunt trecute câinele, proprietarul, evenimentele și acțiunile veterinare (vaccinarea contra rabiei, deparazitarea, sterilizarea). Registrul este gestionat de Colegiul Medicilor Veterinari (ordonanță, art. 13^3 alin. (4)), iar ANSVSA îl controlează. Proprietarii au dreptul să își verifice în RECS datele și documentele câinilor pe care îi dețin (norme, art. 5 alin. (2)); modul concret de acces îl stabilește Colegiul și nu este descris în norme.",
      },
      {
        h: "Vaccinarea antirabică: ce spune textul în vigoare",
        p: "Ordonanța de urgență nr. 155/2001 trimite, la articolul 13^4, la regulile europene: vaccinarea antirabică a câinilor se face potrivit Regulamentului delegat (UE) 2020/689. Detaliile de aplicare sunt în Normele metodologice ale programului național de supraveghere, aprobate prin Ordinul ANSVSA nr. 35/2016, la capitolul I, secțiunea a 6-a, punctul 3 (forma consolidată la 30 octombrie 2026).",
        list: [
          "Vaccinarea profilactică a câinilor, pisicilor și dihorilor domestici este obligația proprietarilor și a deținătorilor.",
          "Se face în campanie, în perioada octombrie–decembrie, urmată de vaccinări de completare.",
          "Intră în campanie câinii în vârstă de peste 3 luni. La cererea proprietarului, vaccinarea se poate face și la animale de peste 12 săptămâni, după prospectul vaccinului.",
          "Câinii cu stăpân se revaccinează după prospectul vaccinului, în ultimele 2 luni de imunitate vaccinală. Textul nu spune „o dată pe an” pentru câini; cere, în schimb, ca în campanie să fie folosite vaccinuri care asigură o imunitate de cel puțin 24 de luni. Data următoarei vaccinări este cea trecută de medic în carnet.",
          "Pisicile și dihorii cu stăpân se vaccinează în fiecare campanie anuală, chiar dacă vaccinul are o imunitate mai lungă.",
          "Costurile vaccinării câinilor în campania din octombrie–decembrie și la vaccinările de completare sunt suportate integral de la bugetul de stat. La cererea proprietarului, orice medic veterinar de liberă practică autorizat, ales de acesta, poate face vaccinarea, iar atunci costurile sunt suportate integral de proprietar.",
        ],
      },
      {
        h: "Vaccinul, carnetul și microcipul",
        p: "Vaccinul și microcipul sunt legate: medicul are voie să vaccineze contra rabiei doar câini care au carnet de sănătate sau cărora li se eliberează unul cu ocazia vaccinării (Normele din 2014, art. 8 alin. (4) lit. g)). Normele programului național (Ordinul ANSVSA nr. 35/2016, la același punct 3) cer, în plus, ca proprietarul să aibă carnetul de sănătate cu vaccinările antirabice la zi.",
        more: [
          "Pagina nu redă textul Regulamentului delegat (UE) 2020/689, ci doar normele românești care îl aplică. Pentru călătorii în alte țări se aplică și regulile de circulație a animalelor de companie, care nu fac obiectul acestei pagini.",
        ],
      },
      {
        h: "Vânzare, donație, pierdere, moartea câinelui",
        p: "Orice schimbare trebuie să ajungă în RECS prin medicul veterinar. Normele din 2014 dau, la articolul 7, următoarele reguli:",
        list: [
          "Vânzarea, cumpărarea, donația, pierderea, dispariția, furtul și moartea câinelui se anunță medicului veterinar utilizator al RECS în termen de 7 zile (alin. (7)).",
          "La vânzare sau donație, atât vechiul, cât și noul deținător au obligația să ceară înregistrarea schimbării proprietarului și a noii adrese (alin. (9)). Nu ajunge ca doar unul dintre ei să meargă la cabinet.",
          "La moartea câinelui, proprietarul cere scoaterea lui din evidență și consemnarea în carnet (alin. (8)).",
          "Cine găsește un câine pierdut anunță cea mai apropiată secție de poliție sau serviciul pentru gestionarea câinilor fără stăpân din localitatea respectivă (alin. (11)).",
        ],
      },
      {
        h: "Dacă un câine microcipat ajunge în adăpost",
        p: "Dacă un câine microcipat ajunge într-un adăpost public, normele metodologice aprobate prin Hotărârea Guvernului nr. 1.059/2013 obligă serviciul să găsească proprietarul în RECS și să îl anunțe în cel mult 24 de ore, iar proprietarul are cel mult 7 zile de la anunț să îl revendice (art. 19). De aceea contează ca telefonul și adresa din registru să fie cele actuale.",
        more: [
          "Pentru câinii de rasă comună și metiși, aceeași hotărâre și ordonanța cuprind și obligația de sterilizare (ordonanță, art. 13^2; norme metodologice, art. 39), cu excepțiile lor. Subiectul nu este tratat aici.",
        ],
      },
      {
        h: "Amenzile, cu articolul din lege",
        p: "Sumele de mai jos sunt cele din textele consolidate citite pe Portalul legislativ. Amenda concretă, între minim și maxim, o stabilește agentul constatator.",
        table: {
          caption: "Contravenții care îl privesc pe proprietarul unui câine",
          head: ["Fapta", "Amenda", "Temei"],
          rows: [
            [
              "Câinele nu este înscris în RECS (nerespectarea art. 13^3 din ordonanță)",
              "2.000–5.000 lei",
              "OUG nr. 155/2001, art. 14 alin. (1) lit. a)",
            ],
            [
              "Câinele nu este identificat prin microcipare (nerespectarea art. 8 alin. (4))",
              "5.000–10.000 lei",
              "OUG nr. 155/2001, art. 14 alin. (1) lit. b)",
            ],
            [
              "Nerespectarea regulilor de vaccinare antirabică (art. 13^4)",
              "5.000–10.000 lei",
              "OUG nr. 155/2001, art. 14 alin. (1) lit. b)",
            ],
            [
              "Câine de rasă comună sau metis nesterilizat, fără a fi exceptat (art. 13^2)",
              "5.000–10.000 lei",
              "OUG nr. 155/2001, art. 14 alin. (1) lit. b)",
            ],
            [
              "Ieșirea cu câinele în spații publice fără carnetul de sănătate (art. 43 din normele metodologice)",
              "2.000–5.000 lei",
              "HG nr. 1.059/2013, art. 2 lit. a)",
            ],
          ],
          note: "OUG nr. 155/2001 în forma consolidată la 11 decembrie 2023; HG nr. 1.059/2013 în forma consolidată la 8 februarie 2021.",
        },
      },
      {
        h: "Încadrarea și cine constată contravențiile",
        p: "Obligația de identificare apare în ordonanță în două locuri, la articolul 8 alineatul (4) și la articolul 13^3 alineatul (5), iar articolul 14 le sancționează cu limite diferite. Textul nu spune care se aplică atunci când un câine nu are nici microcip, nici înregistrare; încadrarea o face cel care constată fapta.",
        more: [
          "Contravențiile din ordonanță se constată de persoane împuternicite din ANSVSA și din Ministerul Afacerilor Interne și de inspectorii serviciilor locale pentru gestionarea câinilor fără stăpân (art. 15). Cele din hotărâre se constată de personalul ANSVSA, al direcțiilor sanitar-veterinare județene și al Ministerului Afacerilor Interne (HG nr. 1.059/2013, art. 3). În ambele cazuri se aplică regimul general al contravențiilor din Ordonanța Guvernului nr. 2/2001.",
          "Normele din 2014 nu au un articol propriu de sancțiuni; termenul de 7 zile pentru anunțarea evenimentelor este o obligație, dar o amendă legată anume de el nu a putut fi găsită în textele citite.",
        ],
      },
      {
        h: "Pe scurt, ce ai de făcut",
        p: "Ordinea firească pentru un pui luat acasă:",
        list: [
          "Verifică dacă are deja microcip și carnet: vânzarea sau donarea unui câine neidentificat nu este permisă, deci ar trebui să îl primești cu ele.",
          "Mergi la un cabinet veterinar care operează în RECS, cu documentele și datele de identificare pe care le cere medicul (norme, art. 7 alin. (4)), ca să fie trecut pe numele tău.",
          "Dacă nu are microcip, cere identificarea în primele 90 de zile de viață și, oricum, înainte de prima plimbare în spațiu public.",
          "Stabilește cu medicul data vaccinării antirabice și notează data rapelului din carnet.",
          "Ține carnetul la tine când ieși cu câinele și anunță în 7 zile orice schimbare: vânzare, donație, pierdere, furt, moarte.",
        ],
      },
    ],
    faqs: [
      {
        q: "Până la ce vârstă trebuie microcipat un câine?",
        a: "În cel mult 90 de zile de la fătare și, în orice caz, înainte de a fi vândut, donat sau scos în spații publice, potrivit Normelor aprobate prin Ordinul ANSVSA nr. 1/2014, art. 4 alin. (1) lit. a) și art. 7 alin. (1). Un câine adult nemicrocipat trebuie identificat înainte de a fi scos în spații publice.",
      },
      {
        q: "Ce amendă este pentru un câine nemicrocipat?",
        a: "OUG nr. 155/2001 prevede, la art. 14 alin. (1), amendă de 5.000–10.000 lei pentru neidentificarea prin microcipare (art. 8 alin. (4)) și de 2.000–5.000 lei pentru neînscrierea în RECS (art. 13^3). Încadrarea și suma le stabilește agentul constatator.",
      },
      {
        q: "Vaccinul antirabic se face în fiecare an?",
        a: "La câini, normele programului național (Ordinul ANSVSA nr. 35/2016, forma consolidată la 30 octombrie 2026) cer revaccinarea după prospectul vaccinului, în ultimele 2 luni de imunitate, și folosirea în campanie a unor vaccinuri cu imunitate de cel puțin 24 de luni. Pisicile și dihorii se vaccinează în fiecare campanie anuală. Data valabilă pentru câinele tău este cea scrisă de medic în carnet.",
      },
      {
        q: "Cine plătește vaccinul antirabic?",
        a: "În campania din octombrie–decembrie și la vaccinările de completare, costurile vaccinării câinilor sunt suportate de la bugetul de stat. Dacă ceri tu vaccinarea, la un medic veterinar autorizat ales de tine, costurile sunt integral ale tale.",
      },
      {
        q: "Am cumpărat un câine deja microcipat. Ce trebuie să fac?",
        a: "Tu și fostul proprietar trebuie să cereți unui medic veterinar utilizator al RECS înregistrarea schimbării proprietarului și a noii adrese; evenimentul se anunță în 7 zile (Normele din 2014, art. 7 alin. (7) și (9)).",
      },
      {
        q: "Pot să pun eu microcipul sau crescătorul de la care iau puiul?",
        a: "Nu. Implantarea se face exclusiv de medici veterinari înregistrați ca identificatori și operatori ai RECS (Normele din 2014, art. 8 alin. (7)).",
      },
    ],
    sources: [
      {
        label:
          "Normele din 7 ianuarie 2014 privind identificarea și înregistrarea câinilor cu stăpân, aprobate prin Ordinul președintelui ANSVSA nr. 1/2014 (art. 2–5, 7 și 8)",
        href: "https://legislatie.just.ro/Public/DetaliiDocumentAfis/278646",
        note: "forma consolidată la 7 februarie 2024, Portalul legislativ",
      },
      {
        label:
          "Ordonanța de urgență a Guvernului nr. 155/2001 privind aprobarea programului de gestionare a câinilor fără stăpân (art. 2^1, 8, 13^2–13^4, 14 și 15)",
        href: "https://legislatie.just.ro/Public/DetaliiDocumentAfis/269451",
        note: "forma consolidată la 11 decembrie 2023, Portalul legislativ",
      },
      {
        label:
          "Hotărârea Guvernului nr. 1.059/2013 pentru aprobarea Normelor metodologice de aplicare a OUG nr. 155/2001 (art. 2 și 3)",
        href: "https://legislatie.just.ro/Public/DetaliiDocumentAfis/236398",
        note: "forma consolidată la 8 februarie 2021, Portalul legislativ",
      },
      {
        label:
          "Normele metodologice de aplicare a OUG nr. 155/2001, anexă la HG nr. 1.059/2013 (art. 19, 39 și 43)",
        href: "https://legislatie.just.ro/Public/DetaliiDocumentAfis/236399",
        note: "forma consolidată la 8 februarie 2021, Portalul legislativ",
      },
      {
        label:
          "Normele metodologice din 30 martie 2016, aprobate prin Ordinul președintelui ANSVSA nr. 35/2016: capitolul I, secțiunea a 6-a, punctul 3 (vaccinarea antirabică)",
        href: "https://legislatie.just.ro/Public/DetaliiDocumentAfis/315424",
        note: "forma consolidată la 30 octombrie 2026, Portalul legislativ",
      },
    ],
    related: [
      { to: "/hrana-caini", label: "Hrană pentru câini" },
      { to: "/accesorii-caini", label: "Accesorii pentru câini" },
      { to: "/calculator-hrana-caini", label: "Calculator hrană câini: grame pe zi" },
      { to: "/alimente-toxice-caini-doze", label: "Alimente toxice pentru câini: doze" },
      { to: "/ghiduri", label: "Toate ghidurile" },
    ],
  };
}
