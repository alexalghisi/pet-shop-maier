import type { GuideBody, GuideMeta } from "@/lib/guides";

export const meta: GuideMeta = {
  title: "Porumb mucegăit: micotoxine și limite legale",
  description:
    "Ce toxine lasă mucegaiul în porumb, limita UE pentru aflatoxina B1 și valorile orientative pentru DON, zearalenonă și fumonizine, pe specii, și ce nu rezolvă problema.",
  label: "Porumb mucegăit: micotoxine și limitele legale",
  blurb:
    "Aflatoxină, DON, zearalenonă, fumonizine: limitele UE în tabel și de ce fiertul sau amestecarea nu ajută.",
  cluster: "depozitare",
  published: "2026-12-18",
  verified: "2026-12-19",
  linkedFrom: ["/depozitare-furaje", "/porumb-boabe"],
};

/**
 * Aflatoxin B1, maximum content in mg/kg of feed at 12 % moisture: Directive 2002/32/EC,
 * annex I, section II, row 1 (consolidated version of 28.11.2019, read on 2026-12-19).
 */
export const AFLATOXIN_B1: [string, number][] = [
  ["Materii prime furajere (de exemplu porumb boabe)", 0.02],
  ["Furaje complete și suplimentare, regula generală", 0.01],
  [
    "Furaje combinate pentru bovine de lapte și viței, ovine de lapte și miei, caprine de lapte și iezi, purcei și păsări tinere",
    0.005,
  ],
  [
    "Furaje combinate pentru celelalte bovine, ovine și caprine, pentru porcine (fără purcei) și pentru păsări de curte (fără cele tinere)",
    0.02,
  ],
];

/**
 * Guidance values in mg/kg of feed at 12 % moisture: annex to Recommendation 2006/576/EC as
 * replaced by Recommendation (EU) 2016/1319 (read on 2026-12-19).
 */
export const GUIDANCE: [string, string, number][] = [
  ["Deoxinivalenol (DON)", "Cereale și produse din cereale, fără subprodusele din porumb", 8],
  ["Deoxinivalenol (DON)", "Subproduse din porumb", 12],
  ["Deoxinivalenol (DON)", "Furaje combinate, regula generală", 5],
  ["Deoxinivalenol (DON)", "Furaje combinate pentru porci", 0.9],
  ["Deoxinivalenol (DON)", "Furaje combinate pentru viței sub 4 luni, miei, iezi și câini", 2],
  ["Zearalenonă", "Cereale și produse din cereale, fără subprodusele din porumb", 2],
  ["Zearalenonă", "Subproduse din porumb", 3],
  ["Zearalenonă", "Furaje combinate pentru purcei și scroafe tinere", 0.1],
  ["Zearalenonă", "Furaje combinate pentru scroafe și porci la îngrășat", 0.25],
  ["Zearalenonă", "Furaje combinate pentru viței, vaci de lapte, oi și capre", 0.5],
  ["Fumonizine B1 + B2", "Porumb și produse din porumb", 60],
  ["Fumonizine B1 + B2", "Furaje combinate pentru porci, cai, iepuri și animale de companie", 5],
  ["Fumonizine B1 + B2", "Furaje combinate pentru pești", 10],
  ["Fumonizine B1 + B2", "Furaje combinate pentru păsări, viței sub 4 luni, miei și iezi", 20],
  ["Fumonizine B1 + B2", "Furaje combinate pentru rumegătoare adulte și nurci", 50],
];

/** mg/kg → micrograms per kg. */
export const toMicrograms = (mgPerKg: number) => Math.round(mgPerKg * 1000 * 1e6) / 1e6;

/** Grams of toxin in `tonnes` of feed at a content of `mgPerKg`. */
export const gramsIn = (mgPerKg: number, tonnes: number) => (mgPerKg * tonnes * 1000) / 1000;

/** How many times lower a limit is than another. */
export const ratio = (a: number, b: number) => a / b;

/** Value (mg/kg) of a row of one of the tables above. */
function valueOf(rows: readonly (readonly [...string[], number])[], i: number): number {
  const row = rows[i];
  if (!row) throw new Error(`no row ${i}`);
  return row[row.length - 1] as number;
}

const f = (n: number) => String(Math.round(n * 1000) / 1000).replace(".", ",");

export default function page(): GuideBody {
  const rawLimit = valueOf(AFLATOXIN_B1, 0);
  const youngLimit = valueOf(AFLATOXIN_B1, 2);
  const donGeneral = valueOf(GUIDANCE, 2);
  const donPigs = valueOf(GUIDANCE, 3);
  const fumPigs = valueOf(GUIDANCE, 11);
  const fumPoultry = valueOf(GUIDANCE, 13);

  return {
    intro: `Mucegaiul din porumb lasă în urmă micotoxine, iar cantitățile care contează sunt mult prea mici ca să se vadă: limita UE pentru aflatoxina B1 în porumbul furajer este ${f(rawLimit)} mg/kg, adică ${f(gramsIn(rawLimit, 100))} grame la 100 de tone. Fiertul, alesul boabelor și amestecarea cu porumb bun nu sunt soluții pe care să te poți baza; mai jos sunt limitele, pe specii, și sursa fiecăreia.`,
    sections: [
      {
        h: "Ce sunt micotoxinele și de ce nu ajunge să te uiți la boabe",
        p: "Micotoxinele sunt substanțe toxice produse de anumite mucegaiuri. După EFSA, ele ajung în lanțul alimentar prin infectarea culturilor înainte sau după recoltare, iar temperatura și umiditatea sunt factori importanți pentru dezvoltarea ciupercilor. Efectele asupra sănătății oamenilor și animalelor descrise de EFSA merg de la tulburări digestive și renale până la scăderea imunității și cancer.",
        more: [
          "Organizația Mondială a Sănătății notează două lucruri care explică de ce problema nu se rezolvă din ochi. Primul: mucegaiul care produce toxine nu crește doar la suprafață, ci poate pătrunde adânc în produs. Al doilea: cele mai multe micotoxine sunt stabile chimic și rezistă la prelucrare.",
          "De aici rezultă că un porumb care arată curat după ce a fost vânturat nu este, prin asta, un porumb fără toxine, și că nivelul real se află numai prin analiză de laborator. Limitele legale sunt exprimate în miligrame la kilogram tocmai pentru că se verifică prin analiză.",
        ],
      },
      {
        h: "Cele patru grupe care apar în porumb",
        p: "Fișa Feedipedia pentru porumb boabe și avizele EFSA descriu mai multe micotoxine legate de porumb; pagina de față se ocupă de patru dintre ele. Fișa Feedipedia mai amintește ochratoxina, care apare când porumbul umed este atacat de Aspergillus sau Penicillium; valoarea ei orientativă este în aceeași recomandare a Comisiei, dar nu este redată aici. Fiecare are altă ciupercă la origine și alte condiții care o favorizează.",
        table: {
          caption: "Micotoxinele din porumb: origine și efecte descrise în surse",
          head: ["Micotoxina", "Ciuperca și condițiile", "Efecte descrise la animale"],
          rows: [
            [
              "Aflatoxine",
              "Aspergillus flavus; atacă porumbul stresat de secetă sau de dăunători. EFSA le leagă de climatul cald și umed.",
              "Creștere și valorificare a hranei mai slabe, afecțiuni ale ficatului; la doze mari sunt letale pentru porci. La animalele de lapte trec în lapte ca aflatoxină M1.",
            ],
            [
              "Deoxinivalenol (DON, vomitoxină)",
              "Ciuperci Fusarium; vreme caldă (25–30 °C) și umiditate ridicată.",
              "Pierdere în greutate, vomă, diaree, ouat mai slab la găini. Porcii sunt mai sensibili decât bovinele și păsările.",
            ],
            [
              "Zearalenonă",
              "Fusarium graminearum și alte specii Fusarium; condiții calde și umede.",
              "Are acțiune estrogenică. La porci afectează organele de reproducere și rezultatele la reproducție.",
            ],
            [
              "Fumonizine",
              "Fusarium verticillioides și Fusarium proliferatum; după EFSA apar mai ales în porumb.",
              "Edem pulmonar la porci; la cai, o boală a creierului (leucoencefalomalacie) care poate fi mortală.",
            ],
          ],
          note: "Rezumat după Feedipedia (Maize grain, secțiunea „Mycotoxins”) și după avizele EFSA din 2017 și 2018 citate la surse.",
        },
      },
      {
        h: "Limita legală pentru aflatoxina B1",
        p: "Aflatoxina B1 este singura dintre cele patru cu o limită maximă obligatorie în furaje. Ea este stabilită de Directiva 2002/32/CE, în anexa I secțiunea II, și se referă la un furaj cu 12 % umiditate. Articolul 3 al directivei spune că produsele care depășesc nivelurile din anexă nu pot fi puse în circulație și nici folosite ca furaj.",
        more: [
          `Limita cea mai strictă, ${f(youngLimit)} mg/kg, este pentru furajele animalelor de lapte, ale tineretului acestora, ale purceilor și ale păsărilor tinere: de ${f(ratio(rawLimit, youngLimit))} ori mai jos decât limita pentru porumbul ca materie primă. EFSA a evaluat în 2004 nivelurile maxime de atunci pentru aflatoxina B1 în furaje și a concluzionat că protejează speciile țintă și previn o concentrație nedorită de aflatoxină M1 în lapte.`,
          "Directiva se aplică prin legislația națională care o transpune; pagina de față redă textul european, în versiunea consolidată din 28 noiembrie 2019, și nu analizează actele românești de transpunere.",
        ],
        table: {
          caption: "Aflatoxina B1: conținut maxim în furaje (la 12 % umiditate)",
          head: ["Produsul", "mg/kg", "Micrograme la kg"],
          rows: AFLATOXIN_B1.map(([product, mg]) => [product, f(mg), f(toMicrograms(mg))]),
          note: "Directiva 2002/32/CE, anexa I, secțiunea II, rândul 1. Coloana a treia este conversia: 1 mg = 1000 de micrograme.",
        },
      },
      {
        h: "Valorile orientative pentru DON, zearalenonă și fumonizine",
        p: "Pentru toxinele produse de Fusarium nu există limite maxime obligatorii în furaje, ci valori orientative, date de Recomandarea 2006/576/CE a Comisiei. Anexa ei a fost înlocuită prin Recomandarea (UE) 2016/1319, iar tabelul de mai jos redă această formă. Recomandarea cere statelor membre să folosească valorile pentru a judeca dacă un furaj este acceptabil.",
        more: [
          `Valorile pentru cereale sunt stabilite, după textul recomandării, pentru speciile cele mai tolerante și trebuie citite ca plafoane; pentru animalele sensibile contează valoarea din furajul combinat. Diferența se vede la porci: ${f(donPigs)} mg/kg DON în furajul lor, față de ${f(donGeneral)} mg/kg la regula generală, adică de peste ${Math.floor(ratio(donGeneral, donPigs))} ori mai puțin. La fumonizine, porcii, caii și iepurii au ${f(fumPigs)} mg/kg, iar păsările ${f(fumPoultry)} mg/kg.`,
          "O notă din anexă privește direct gospodăria: când cerealele sunt date direct animalelor, rația zilnică nu trebuie să ducă la o expunere mai mare decât cea pe care ar da-o un furaj complet aflat la valoarea orientativă. Pentru zearalenonă, anexa nu are un rând pentru păsări.",
        ],
        table: {
          caption: "Valori orientative, în mg/kg de furaj cu 12 % umiditate",
          head: ["Micotoxina", "Produsul", "mg/kg"],
          rows: GUIDANCE.map(([toxin, product, mg]) => [toxin, product, f(mg)]),
          note: "Recomandarea 2006/576/CE, anexa în forma dată de Recomandarea (UE) 2016/1319. Anexa mai cuprinde ochratoxina A și rânduri pentru câini și pisici, neredate aici.",
        },
      },
      {
        h: "Ce specii sunt cele mai expuse",
        p: "Avizele EFSA despre toxinele Fusarium în furaje semnalează porcul la DON (alături de pești, pisici și nurci) și la fumonizine (singura specie la care riscul este un motiv de îngrijorare); la zearalenonă, riscul a fost apreciat scăzut la toate speciile pentru care s-a putut calcula.",
        list: [
          "DON (aviz din 2017): la concentrațiile medii din furaje nu sunt așteptate efecte la rumegătoare, păsări, iepuri, cai, câini și pisici; la concentrații mari există un risc de efecte cronice la porci și la pești și de efecte acute la pisici și nurci.",
          "Zearalenonă (aviz din 2017): riscul a fost apreciat ca extrem de scăzut la păsări și scăzut la oi, câini, porci și pești; pentru bovine, rațe, capre, cai, iepuri, nurci și pisici nu s-au putut stabili valori de referință.",
          "Fumonizine (aviz din 2018): risc foarte scăzut la rumegătoare, scăzut la păsări, cai, iepuri și pești, și un posibil motiv de îngrijorare la porci, care devine motiv de îngrijorare când se iau în calcul și formele ascunse ale toxinelor.",
          "Aflatoxina B1: limitele cele mai joase din directivă sunt pentru animalele de lapte, tineretul lor, purcei și păsările tinere.",
        ],
        more: [
          "Aceste concluzii descriu furajele analizate în Europa, la nivelurile găsite în probe, nu un lot vizibil mucegăit dintr-un pătul. Un lot stricat poate fi mult peste aceste niveluri, la orice specie.",
        ],
      },
      {
        h: "Ce nu rezolvă problema",
        p: "Soluțiile obișnuite pentru porumbul mucegăit au fiecare o limită care reiese din sursele de mai sus.",
        list: [
          "Fiertul sau opăritul: OMS arată că majoritatea micotoxinelor sunt stabile chimic și rezistă la prelucrare. Toxina deja formată poate rămâne în bob și după ce mucegaiul nu se mai vede.",
          "Alesul și vânturatul: îndepărtarea boabelor mucegăite, decolorate sau zbârcite este recomandată de OMS, dar același document arată că mucegaiul pătrunde în adâncime. Ce rămâne poate fi încă peste limită, iar fără analiză nu ai cum să știi.",
          "Amestecarea cu porumb bun: Directiva 2002/32/CE permite statelor, la articolul 5, să interzică amestecarea în scop de diluare a produselor care depășesc nivelul maxim. Diluarea nu scoate toxina din furaj, doar o împarte la mai multe animale.",
          "Datul la „animale mai rezistente”: nicio specie nu este în afara tabelelor. Porcii au cele mai mici valori la toxinele Fusarium, iar animalele de lapte și tineretul la aflatoxină.",
          "Detoxifierea: Regulamentul (CE) nr. 767/2009 prevede, în anexa VIII punctul 1, că materiile contaminate peste limită se etichetează ca utilizabile pentru hrana animalelor doar după detoxificare în unități autorizate. Nu este o operațiune de gospodărie.",
        ],
      },
      {
        h: "Ce rămâne de făcut",
        p: "Măsura care funcționează este prevenirea. OMS arată că mucegaiul nu crește, de regulă, în produsele uscate corect și păstrate uscat, și recomandă evitarea vătămării boabelor la uscare și depozitare, pentru că boabele sparte sunt mai ușor invadate, precum și păstrarea la loc uscat, răcoros și fără insecte.",
        more: [
          "Pentru porumbul deja mucegăit, singura cale de a afla dacă este sub limite este analiza într-un laborator; fișa Feedipedia amintește că există teste pentru măsurarea contaminării și că bobul trebuie evaluat înainte de a fi dat animalelor. Fără analiză, lotul nu se dă animalelor, cu atât mai puțin porcilor, animalelor de lapte, tineretului și cailor, care au cele mai mici valori în tabele.",
          "Dacă animalele au mâncat deja dintr-un lot suspect și apar semne de boală – voma, diareea și scăderea în greutate sunt printre cele descrise în fișa Feedipedia – oprește furajul respectiv, păstrează o probă din el și cheamă medicul veterinar.",
        ],
      },
    ],
    faqs: [
      {
        q: "Pot da porumb mucegăit la găini dacă îl fierb?",
        a: "Fiertul nu este o garanție. Organizația Mondială a Sănătății arată că majoritatea micotoxinelor sunt stabile chimic și rezistă la prelucrare, deci toxina deja formată poate rămâne în bob și după fierbere.",
      },
      {
        q: "Care este limita legală de aflatoxină în porumbul pentru animale?",
        a: `${f(rawLimit)} mg/kg (${f(toMicrograms(rawLimit))} micrograme la kilogram) de aflatoxină B1 pentru materiile prime furajere, la 12 % umiditate, după anexa I a Directivei 2002/32/CE. Pentru furajele combinate ale animalelor de lapte, purceilor și păsărilor tinere limita este ${f(youngLimit)} mg/kg.`,
      },
      {
        q: "Care animale sunt cele mai sensibile la micotoxinele din porumb?",
        a: `Porcii, la toxinele produse de Fusarium: valoarea orientativă pentru DON în furajul lor este ${f(donPigs)} mg/kg, față de ${f(donGeneral)} mg/kg la regula generală, iar avizele EFSA rețin la porci un risc la DON și la fumonizine. La aflatoxină, limitele cele mai mici sunt pentru animalele de lapte, tineretul lor, purcei și păsările tinere. Caii au, alături de porci și iepuri, cea mai mică valoare la fumonizine.`,
      },
      {
        q: "Dacă amestec porumbul mucegăit cu porumb bun, scade riscul?",
        a: "Scade concentrația, nu cantitatea de toxină, care ajunge la mai multe animale. Directiva 2002/32/CE dă statelor membre, la articolul 5, posibilitatea de a interzice amestecarea pentru diluare a furajelor care depășesc nivelul maxim.",
      },
      {
        q: "Micotoxinele din furaj ajung în lapte?",
        a: "Aflatoxina, da: EFSA și OMS arată că ea se regăsește în laptele animalelor hrănite cu furaj contaminat, sub forma aflatoxinei M1. De aceea furajele vacilor, oilor și caprelor de lapte au cea mai joasă limită din directivă.",
      },
    ],
    sources: [
      {
        label:
          "Directiva 2002/32/CE privind substanțele nedorite din furaje: articolele 3 și 5, anexa I secțiunea II (aflatoxina B1)",
        href: "https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:02002L0032-20191128",
        note: "versiunea consolidată din 28.11.2019, textul în limba română",
      },
      {
        label:
          "Recomandarea (UE) 2016/1319 a Comisiei, care înlocuiește anexa la Recomandarea 2006/576/CE",
        href: "https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:32016H1319",
        note: "valorile orientative pentru deoxinivalenol, zearalenonă, ochratoxina A și fumonizine",
      },
      {
        label: "Recomandarea 2006/576/CE a Comisiei, punctele 5 și 6",
        href: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32006H0576",
        note: "textul inițial, citit în limba engleză: cum se aplică valorile orientative",
      },
      {
        label: "Regulamentul (CE) nr. 767/2009, anexa VIII punctul 1",
        href: "https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:02009R0767-20181226",
        note: "etichetarea materiilor contaminate: folosire doar după detoxificare în unități autorizate",
      },
      {
        label: "EFSA – Mycotoxins (pagina tematică)",
        href: "https://www.efsa.europa.eu/en/topics/topic/mycotoxins",
      },
      {
        label:
          "EFSA – Aflatoxins in food (pagina tematică, cu avizul din 2004 despre aflatoxina B1 în furaje)",
        href: "https://www.efsa.europa.eu/en/topics/topic/aflatoxins-food",
      },
      {
        label:
          "EFSA CONTAM, 2017 – Risks to human and animal health related to the presence of deoxynivalenol in food and feed",
        href: "https://doi.org/10.2903/j.efsa.2017.4718",
        note: "rezumatul avizului, citit prin Europe PMC",
      },
      {
        label:
          "EFSA CONTAM, 2017 – Risks for animal health related to the presence of zearalenone in feed",
        href: "https://doi.org/10.2903/j.efsa.2017.4851",
        note: "rezumatul avizului, citit prin Europe PMC",
      },
      {
        label:
          "EFSA CONTAM, 2018 – Risks for animal health related to the presence of fumonisins in feed",
        href: "https://doi.org/10.2903/j.efsa.2018.5242",
        note: "rezumatul avizului, citit prin Europe PMC",
      },
      {
        label: "Organizația Mondială a Sănătății – Mycotoxins (fișă informativă)",
        href: "https://www.who.int/news-room/fact-sheets/detail/mycotoxins",
      },
      {
        label: "Feedipedia – Maize grain, secțiunea „Mycotoxins”",
        href: "https://www.feedipedia.org/node/556",
      },
      {
        label: "Calcul propriu",
        note: "conversiile în micrograme, în grame la 100 de tone și rapoartele dintre limite, verificate prin test",
      },
    ],
    related: [
      { to: "/depozitare-furaje", label: "Depozitarea furajelor" },
      { to: "/porumb-boabe", label: "Porumb boabe" },
      { to: "/eticheta-furaj-cum-o-citesti", label: "Cum citești eticheta unui sac de furaj" },
      { to: "/furajare-iarna", label: "Furajarea animalelor iarna" },
      { to: "/hrana-animale", label: "Hrană pentru animale" },
      { to: "/ghiduri", label: "Toate ghidurile" },
    ],
  };
}
