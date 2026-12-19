# Ghiduri (un fișier pe pagină)

Fiecare fișier `<slug>.tsx` din acest director este o pagină la adresa `/<slug>`.
Nu se editează nimic altundeva: ruta (`src/routes/$slug.tsx`), hubul `/ghiduri`,
sitemap-ul, linkurile „Citește și” de pe paginile vechi și testele citesc registrul
din `src/lib/guides.ts`, care găsește singur fișierele de aici.

Un fișier exportă:

- `meta` (`GuideMeta`): titlu, descriere, etichetă, grup, datele publicării și verificării,
  paginile existente care trebuie să trimită la el. Un obiect literal, fără calcule.
- `default`: o funcție care întoarce textul (`GuideBody`): introducere, secțiuni cu
  paragrafe, liste și tabele, întrebări, surse, linkuri.
- opțional `Tool`: componenta unui calculator, afișată sub introducere.

Textul stă în funcția `default`, nu în constante la nivel de modul: `meta` ajunge în
pachetul comun al site-ului, iar textul se încarcă doar când se deschide pagina.

Testul unei singure pagini:

    bunx vitest run src/test/content-guides.test.tsx -t "/<slug> "

Testele pentru calculele unei pagini se pun alături, în `<slug>.test.ts`.
