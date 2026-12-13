# Felépítés

A shell.html és style.css adja a keretet. A content.js kétnyelvű sorai mellé az app.js illeszti az állapotot és a leckéket. A learning.js vezérli az atlaszt, vizsgát és dialógust. A labs.js és matching.js a laborokat futtatja. A build.cjs a fájlokat egy hordozható HTML-be rendezi. Az egyszerű kliensoldali JavaScript célja, hogy a letöltött példány csomagkezelő nélkül is működjön. A sw.js és a manifest önálló forrásfájlok.

Korlátok: a depth.js hozzáfűzi a bővítést és ellenőrzi a nyelvpárokat. A tanulási utak és a laborok leképezése kézi. Nagyobb bővítés előtt állj át stabil kulcsokra és sémamigrációra. A memóriajáték és a vizsga állapota ideiglenes.


A chapters.js tartalmazza a fejezeteket, a reader.js építi az olvasót. A bookmark opcionális [fejezet, alfejezet] számpár, a korábbi bejegyzéseket megtartva bővítsd az állományt.