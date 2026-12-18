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
