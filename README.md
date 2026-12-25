# MENTIS · Human Intelligence Academy

Magyar és angol nyelvű interaktív tanulótér. A gyökérben lévő index.html a GitHub Pages belépési pontja. A megvalósított funkciók és a további tervek a ROADMAP.md fájlban olvashatók.

## Helyi fejlesztés

A leckék és a torzítás-atlasz szövege a lessons.js fájlban van (a build készíti a modules.js és a biases.js alapján); az index.html mellé kell tenni. Egyetlen, önálló fájlt az alkalmazás „HTML letöltése” gombja ad. Az offline gyorsítótárhoz HTTPS vagy localhost kell. Node 24 mellett futtasd a node build.cjs, majd a node serve.cjs parancsot. A helyi cím http://127.0.0.1:4330. A teszt másik terminálban a node test.cjs paranccsal indul, ehhez Playwright és Chrome kell, vagy MENTIS_BROWSER=chromium mellett a Playwright saját Chromiuma. A tartalom-audit a node tools/validate-content.cjs, a forrás-audit a node tools/check-links.cjs paranccsal fut. Ugyanezeket a GitHub Actions is lefuttatja. A dist mappa tartalma statikus kiszolgálóra másolható.

A Beállításokban JSON fájlba mentheted a haladást, majd a másik példányban visszatöltheted. A korábbi hét lecke azonosítói megmaradtak. A különböző webcímek nem osztoznak a helyi adatokon.


## Fejlesztési loop (Claude Code)

Helyben, tiszta munkakönyvtárral: MAX_ITER=5 tools/loop.sh. Minden kör a LOOP.md utasítását futtatja Claude Code-dal, utána a szkript maga futtatja a buildet, a tartalom- és forrás-auditot, a böngészőtesztet és a frissítési tesztet. Csak zöld kör kerül fel a mentis-next ágra. Piros kör a loop-failed-* ágra kerül félre. A szkript soha nem merge-el. Előfeltétel: telepített és bejelentkezett Claude Code CLI (legalább v2.1.259, mert a --permission-prompts kapcsoló ettől van), Node 22+, valamint npm i --no-save playwright@1 && npx playwright install chromium. A Claude a körben csak fájlt szerkeszthet, és csak node-, playwright- és git add/commit parancsot futtathat. Pusholni nem tud.
