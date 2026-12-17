# Felépítés

A shell.html és style.css adja a keretet. A content.js kétnyelvű sorai mellé az app.js illeszti az állapotot és a leckéket. A learning.js vezérli az atlaszt, vizsgát és dialógust. A labs.js és matching.js a laborokat futtatja. Az engine.js a közös forgatókönyv-motor (állapotgép, következmények, utólagos értékelés, adaptív nehézség), a scenarios.js tiszta adat: új forgatókönyv hozzáadásához elég egy elemet írni az SCN listába, a validate-content.cjs ellenőrzi a gráfot. A mentés betöltése a loadState()-ben történik, amelyet a build az összes szkript után hív, mert a valid() későbbi const-okra hivatkozik. A build.cjs a fájlokat egy hordozható HTML-be rendezi. Az egyszerű kliensoldali JavaScript célja, hogy a letöltött példány csomagkezelő nélkül is működjön. A sw.js és a manifest önálló forrásfájlok.

Korlátok: a depth.js hozzáfűzi a bővítést és ellenőrzi a nyelvpárokat. A tanulási utak és a laborok leképezése kézi. Nagyobb bővítés előtt állj át stabil kulcsokra és sémamigrációra. A memóriajáték és a vizsga állapota ideiglenes.


A chapters.js tartalmazza a fejezeteket, a reader.js építi az olvasót. A bookmark opcionális [fejezet, alfejezet] számpár, a korábbi bejegyzéseket megtartva bővítsd az állományt.

## Tudásbázis-réteg

A biases.js adat, az atlas.js felület (15: atlasz, 16: szimulátor). Az állapot az s.kb objektumban van (done, cards, notes, sim), szöveges kulcsokkal. A valid() kiterjesztése ellenőrzi, ezért ismeretlen kulcs vagy hibás kártyaérték nem tölthető vissza. A NAV_ORDER tömb a menü sorrendje. Új modul ugyanezt a mintát kövesse: külön adatfájl, stabil kulcsok, saját állapotrész, validátor és teszt.


## Kurzusmotor

A modules.js adat (modulok, leckék a 20 elemes szerkezetben), az academy.js felület és leckeábra-motor (17: Kurzusok). Az állapot az s.ac objektumban van (done, quiz, cards, notes), lecke- és kártyakulcsokkal (lecke#n). Új modul új bejegyzés a modules.js tömbben; az ábratípusok a lessonFigure függvényben bővíthetők.

## Loop

A LOOP.md egy iteráció utasítása, a tools/loop.sh helyben futtatja Claude Code-dal, és minden kör után függetlenül lefuttatja a kapukat. Piros kör nem kerül fel a távoli ágra.
