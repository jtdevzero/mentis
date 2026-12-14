# Ellenőrzések

A test.cjs valódi Chrome-ban kattint a nyitó leckére és a továbblépésre. Közvetlenül meghívja a lecke- és eredményfüggvényeket mindkét nyelven, valamint a 24 párbeszéd 27 lehetséges végállapotát. Ez renderelési próba, nem a válaszok szakmai felülvizsgálata. Vizsgálja a keresést, a jegyzet visszaolvasását, a JSON körutat, a hibás kulcsot, a vizsgaismétlést, a dokumentum szélességét három nézetben és az offline újratöltést. Nyitott feladat a képernyőolvasó, Safari, Firefox, mobil telepítés, teljesítménymérés és a forráslinkek időszakos ellenőrzése.


A bővített teszt 21 leckét és 36 helyzetet fed le. A külön migrációs próbában a 15 leckés példányra telepített frissítés offline újratöltés után is megőrizte a korábbi jegyzetet és teljesítést.

A Mélyolvasás tesztje lefedi mind a nyolc magyar fejezetet és angol kivonatot, a válaszokat, a könyvjelző ellenőrzését és a korábbi 21 leckés kiadásról történő offline átállást. A migrációs teszthez a MENTIS_PREVIOUS_DIST környezeti változó a korábbi dist mappa útvonala legyen záró perjellel.

## Torzítás-atlasz és CI

A test.cjs mindkét nyelven megnyitja mind a 64 bejegyzést, ellenőrzi a forráslinket, a helytelen és a helyes önellenőrző választ, a szintszűrőt, az ismétlés ütemezését és a szimulátor három szintjét maximális pontszámmal, a mentés validálását hibás kulccsal és értékkel, a jegyzetet újratöltés után, valamint a JSON-körutat. A CI minden PR-nál buildel, ellenőrzi, hogy a commitolt index.html a build eredménye-e, futtatja a tartalom-auditot, a böngészőtesztet és az alapágról történő offline frissítést. A böngésző a MENTIS_BROWSER=chromium változóval választható. A forrás-audit hetente és forrásváltozáskor fut.

Ismert ingadozás: az upgrade.cjs a service worker aktiválására várva helyben 36 futásból egyszer elbukott, az aktiválás-várakozás javítása után 35-ből 35 sikeres volt. A CI egyszer újrapróbálja, és ezt a naplóba is kiírja. Ha gyakoribbá válik, vizsgálni kell.
