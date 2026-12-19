- [ ] Add server-rendered AdSense account tags and plain-text ads.txt.
- [ ] Replace Adsterra with lazy iframe slots and a single collision-aware Social Bar.
- [ ] Verify placements, no-fill collapse, mobile sizes, and server-rendered tags.

## AdSense: calitatea conținutului

Regula e în `src/lib/page-quality.ts` (teste: `src/test/page-quality.test.tsx`). O pagină nouă e indexată, intră în sitemap și primește reclame doar dacă regula o permite.

- [x] Pagini duplicate / „doorway” scoase din index și din sitemap, fără reclame.
- [x] Fără reclame pe contact, pagini legale, liste de linkuri, galerie, pagini scurte și produse fără descriere.
- [x] Fără liste vizibile de cuvinte cheie („Căutări frecvente”).
- [ ] De scris de către magazin: text propriu pentru paginile scurte (prepelițe, cai, vaci de lapte, porumbei), ca să poată primi din nou reclame.
- [ ] De decis de către magazin: datele firmei (denumire, CUI) pe paginile legale; păstrarea reclamelor Adsterra pe durata evaluării AdSense.

## Ghiduri: lotul 1 (planul de conținut)

Un fișier pe pagină în `src/content/ghiduri/` (vezi README-ul de acolo). Sursele fiecărei pagini au fost citite și verificate pe 19.12.2026.

- [x] Incubație (hub `/tabel-incubatie-specii`): calculator de incubație, incubația ouălor de găină, umiditatea prin cântărire, de ce nu eclozează ouăle.
- [x] Găini ouătoare: lumina în coteț iarna, de ce nu ouă găinile, cât costă un ou de casă, ouă cu coaja moale, dimensiunile cotețului.
- [x] Porci și reguli (hub `/furaje-porci`): pesta porcină africană, tăierea porcului și Trichinella, lături și resturi de bucătărie, gripa aviară.
- [x] Rețete și materii prime: pătratul lui Pearson, rețeta pentru ouătoare, eticheta furajului, micotoxine, consumul puiului de carne.
- [x] Câini și calendar: calculator de hrană, calorii și carbohidrați, alimente toxice, microcipare și vaccin antirabic, calendar de gestație.
- [ ] La fiecare reverificare: anexa I la Regulamentul (UE) 2023/594 (zonele de restricții pentru pesta porcină) se schimbă des; pagina citează versiunea din 26.08.2026.
- [ ] Data `published` din ghiduri (2026-12-18) se corectează la data reală a publicării, dacă lotul ajunge în producție mai târziu.
