# MENTIS fejlesztési loop – egy iteráció

Ezt a fájlt a `tools/loop.sh` adja át Claude Code-nak minden körben (`claude -p`). Egy kör = egy ellenőrzött szelet a ROADMAP.md felé. A kapukat (build, audit, teszt) a szkript is lefuttatja a kör után, és ha bármelyik piros, a kör munkáját félreteszi egy `loop-failed-*` ágra, nem pusholja.

## Jogosultságok
Csak a `node`, `npx playwright`, `git add` és `git commit` parancs van engedélyezve, plusz a fájlszerkesztés. Ha valami más kellene, ne próbáld megkerülni: írd le a kimenetben, és a kör érjen véget. A pusht a szkript végzi, a kapuk után.

## Előtte olvasd el
AGENTS.md, ROADMAP.md, CONTENT_STANDARD.md, ARCHITECTURE.md, TEST_PLAN.md. Ezek kötelezők.

## Feladat
1. A `mentis-next` ágon vagy. Ne válts ágat, ne pusholj, ne merge-elj. Ezt a szkript és JT intézi.
2. Válassz a ROADMAP.md legalacsonyabb sorszámú, nem kész (⬜/🟡) kiadásából **egy** szeletet, ami egy körben minőségben elkészül. Előnyben: új kurzusmodul a modules.js mintájára (4–7 lecke, 20 elemes szerkezet, saját leckeábra); a régi leckék 20 elemes szerkezetre hozása; hiányzó labor. A darabszám nem írhatja felül a minőséget.
3. Tartalmi szabályok:
   - Csak valódi, ellenőrizhető forrás, lehetőleg DOI. Kitalált kutatást, számot vagy idézetet soha ne írj; ha egy számot nem tudsz forrással alátámasztani, hagyd ki.
   - Minden tételnek legyen A–E szintje és indoklása. A replikációs kudarcokat jelöld.
   - Két nyelv (hu, en), teljes paritással.
   - Káros technikát csak felismerési és önvédelmi szempontból taníts.
   - Arcból, testbeszédből vagy egy gesztusból ne állíts biztos hazugság- vagy személyiségjelzést. Ne építs kamerás vagy hangalapú hazugság- vagy érzelemfelismerőt.
   - Senkit ne diagnosztizálj. Ne találj ki titkos hírszerzési módszert.
   - A kulcsok (biases.js, modules.js, régi lecke-azonosítók) mentési szerződések: soha ne nevezd át és ne használd újra őket.
4. Ellenőrizd magad is, mielőtt befejezed:
   - Futtasd: `node build.cjs`, `node tools/validate-content.cjs` (0 hiba).
   - Ha forrás változott: `node tools/check-links.cjs` (0 hiba, 0 Crossref-eltérés), és az új DOI-k címét egyenként nézd meg, hogy a megfelelő cikkre mutatnak-e.
   - Futtasd a böngészőtesztet: `node serve.cjs` mellett `MENTIS_BROWSER=chromium node test.cjs`.
   - Ha az index.html változott, emeld a sw.js `mentis-core-N` kulcsát.
   - Új funkcióhoz írj tesztet a test.cjs-be.
5. Frissítsd a ROADMAP.md célérték-táblázatát mért számokkal, valamint a CHANGELOG.md-t és a PROJECT_STATUS.md-t. Késznek csak azt jelöld, ami működik és tesztelt.
6. Commitolj egyetlen commitban, magyar üzenettel. A commit üzenet első sora legyen rövid összefoglaló.
7. A kimenet utolsó sora pontosan ez legyen: `LOOP-RESULT: <egy mondat arról, mi készült el>`. Ha nem találtál minőségben elkészíthető szeletet, ne változtass semmit, és ezt írd: `LOOP-RESULT: STOP <ok>`.
