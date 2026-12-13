# MENTIS · Human Intelligence Academy

Magyar és angol nyelvű interaktív tanulótér. A gyökérben lévő index.html a GitHub Pages belépési pontja. A megvalósított funkciók és a további tervek a ROADMAP.md fájlban olvashatók.

## Helyi fejlesztés

A dist/index.html önállóan is megnyitható. Az offline gyorsítótárhoz HTTPS vagy localhost kell. Node 24 mellett futtasd a node build.cjs, majd a node serve.cjs parancsot. A helyi cím http://127.0.0.1:4318. A teszt másik terminálban a node test.cjs paranccsal indul, Playwright és Chrome szükséges hozzá. A dist mappa tartalma statikus kiszolgálóra másolható.

A Beállításokban JSON fájlba mentheted a haladást, majd a másik példányban visszatöltheted. A korábbi hét lecke azonosítói megmaradtak. A különböző webcímek nem osztoznak a helyi adatokon.
