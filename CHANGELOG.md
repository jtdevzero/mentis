# Változások

A héttémás korábbi kiadáshoz képest nyolc új téma, 24 párbeszéd, nyolc laborfeladat, négy témastílus, vizsga és helyi állapotmentés került be. Javítva a leckeazonosító és a gomb HTML-id ütközése.


## Mért audit és apró javítások (mentis-core-51)

Mérés (Chromium, 375×812 és 1280×800, 33 nézet, két nyelv): 0 konzolhiba, 0 sikertelen kérés, 0 névtelen vezérlő, 0 duplikált azonosító, a billentyűs fókusz minden elemen látszik; kontraszt, 12 px alatti betű és vízszintes túlcsordulás: 0. Javítva telefonon: a csempék 15 px-es szövege 16 px lett, a menü és a fejléc gombjai között 2–6 px helyett 8 px a távolság, a fejléc kattintható neve 44 px magas érintési területet kapott. A validátor új szabálya hibát jelez, ha egy kvízkérdés más bizonyítékszintet nevez meg, mint a lecke szintje. Független QA két megerősített hibát talált, mindkettő javítva: az ACH-sablon „Legkevesebb ellentmondás” sora szűretlenül írta ki a hipotézis nevét (importált mentésből szkript futhatott), és a napi kihívás naplója 800 nap után érvénytelenné tette volna az egész mentést. Az érvénytelen mentés egy példánya ezentúl megmarad (mentis1_rejected), és üzenet jelzi. Nem változott: az egymás alatti, teljes szélességű sorok (lenyíló címsorok, csempék) között 8 px-nél kisebb a távolság; ezek mind legalább 44 px magasak.

## Kognitív interjú a teljes szöveggel ellenőrizve (mentis-core-50)

A Memon és mtsai. (2010) cikk elfogadott kéziratát (Royal Holloway adattár) elolvastam: az A szint a metaelemzés alapján indokolt. A lecke megkapta a hatásnagyságokat (d = 1,20 / 0,24 / 0,08) és a hiányzó korlátokat (laboratóriumi vizsgálatok, kevés hivatásos kérdező, megrázó események hiánya, késleltetés).

## Gyorsabb első betöltés (mentis-core-49)

A leckék és a torzítás-atlasz szövege külön lessons.js fájlba került; az index.html csak a kulcsokat, címeket és kártyaszámokat kapja, ezért a kezdőlap és a mentett haladás a teljes szöveg nélkül is működik. A többi oldal a betöltésig „Betöltés…” feliratot mutat, hiba esetén újratöltés gombot. A service worker a tartalom-hash-es lessons.js-t a gyorsítótárból adja. A „HTML letöltése” továbbra is egyetlen, teljes fájlt ad. Mérve (helyi szerver, gzip, 1,6 Mbit/s, CPU/4, 375×812, 3 futás mediánja): a kezdőlap 3,6 s helyett 1,2 s; a teljes szöveg 3,7 s körül érkezik meg.

## Elérhetetlen hivatkozás törölve (mentis-core-48)

A sat-premortem leckéből kikerült a hbr.org premortem-cikkének linkje (503-at adott). A módszer Gary Klein nevéhez kötése a szövegben megmaradt, ehhez most nincs link a leckében.

## Független tartalomellenőrzés: a többi 101 lecke (mentis-core-46, core-47)

Hat ügynök vetette össze a régebbi leckéket az elérhető abstractokkal (PubMed, Crossref) és hivatalos oldalakkal, mindkét nyelven; 260 csere. Jellemző hibák: a CIA Tradecraft Primernek tulajdonított, benne nem szereplő lépések (sat-kac, sat-indicators), a premortem-kísérlet eredményének téves leírása, a BATNA magyar meghatározása, B szintet kérdező kvíz C szintű leckéknél, megfigyeléses adatra írt oksági megfogalmazás, hu/en eltérések és magyartalanságok. A neg-batna ábra többé nem kap „Valószínűségi skála (ICD 203)” feliratot és százalékjeleket (cap mező). Core-47: telefonon a sat-indicators és a sat-ach ábra szélesebb betűtípusnál (a CI gépén) kilógott; javítva, a teszt most szélesebb betűvel mér. A grp-hidden és grp-safety forráslistája megkapta a szövegben hivatkozott metaelemzést (Lu 2012, Frazier 2017). Amihez nem volt olvasható abstract, ott az állítás változatlan.

## Független tartalomellenőrzés: 20 lecke (mentis-core-45)

Három ügynök vetette össze a selfreg, metacog, interrogation, devpsych, learnmyths, stresssleep és loneliness leckéket a PubMed-abstractokkal, mindkét nyelven (teljes szövegek nélkül). Javítva a nem alátámasztott vagy túlzó állítások, a hu/en eltérések és a magyar nyelvi hibák, többek között: a Dunlosky-áttekintés rangsorolása (a lecke azt írta, nem ellenőrizhető, pedig az abstract közli), a „független” kísérletsorozatok (közös szerző), a stressz-szemlélet eset kitalált kísérleti elrendezése, a Vohs-vizsgálatnak tulajdonított konfidenciaintervallum és az ACE-abstract következtetése. Nem ellenőrizhető abstract alapján: Shoda 1990, Nuhfer 2016, Gignac 2020 (csak cím).

## Magány-modul és ábrák telefonon (mentis-core-44)

Háromleckés modul (loneliness, 121 lecke): magány, elszigeteltség és halálozás (Holt-Lunstad és mtsai. 2015, B; megfigyeléses kapcsolat, nem egyéni jóslat), magányellenes beavatkozások (Masi és mtsai. 2011, C) és beszélgetés idegenekkel (Epley és Schroeder 2014, C). Telefonon (640 px alatt) mind a hét ábratípus 320 széles elrendezést kap, vízszintes görgetés nélkül. Javítva: a hosszú állapotszöveg asztali nézetben is kilógott a checklist címkéjéből (sal-scarcity), a jelölés színe a sorrendet követte a jelentés helyett (cls mező), a hosszú versus-sor kilógott a kártyából. Az új teszt (figures fit) minden leckét 375 és 1280 px-en, mindkét nyelven ellenőriz.

## Új modul: Stressz és alvás (mentis-core-43)

Háromleckés modul (stresssleep, 118 lecke): rövid távú teljes alváshiány és a kognitív területek (Lim és Dinges 2010, B; csak a 48 óránál rövidebb teljes megvonásra, nem a mindennapi részlegesre), meditációs programok aktív kontrollos metaelemzése (Goyal és mtsai. 2014, B; mérsékelt bizonyíték szorongásra, depresszióra, fájdalomra, alacsony vagy nem elégséges a többire) és a stressz-szemlélet (Crum és mtsai. 2013, C; társulás, védő hatás nem bizonyított). Az állítások PubMed-abstractból, orvosi tanács nélkül.

## Új modul: Tanulási és kognitív mítoszok (mentis-core-42)

Háromleckés modul (learnmyths, 115 lecke): tanulási stílusok (Pashler és mtsai. 2008, D: az összeillesztési hipotézisre gyakorlatilag nincs bizonyíték, de a szerzők szerint sok változatot nem teszteltek), agytréning (Simons és mtsai. 2016, D: a gyakorolt feladaton javulás igazolt, a távoli és mindennapi transzferre kevés a bizonyíték) és a jutalom–belső motiváció (Cerasoli és mtsai. 2014, B: 183 vizsgálat, N = 212 468, korrelációs, okságot nem bizonyít). Az állítások PubMed-abstractból.

## Menü és ábrák finomítása (mentis-core-41)

Asztali nézetben a Kezdőlap gomb a menü elejére került (korábban a végén állt). Telefonon a „versus” ábra egy oszlopban, görgetés nélkül jelenik meg. Mind a hét ábratípust (cycle, checklist, matrix, versus, timeline, scale, signal) megmértem 375 és 1280 px szélességen: egyetlen elem sem lóg ki a rajzvászonból. Új tesztek: Kezdőlap az első gomb; mobil versus egy oszlop.

## Asztali menü javítása (mentis-core-40)

Asztali nézetben a bal oldali menü több oszlopba tört (a Gyakorlás és a Tudástár a Tanulás mellé, a sávon kívülre), mert a magasságkorlátos oszlopos menü hullámzó sortöréssel volt beállítva. Most egy oszlop, amely függőlegesen görget. Új teszt (desktop menu single column): 1280×800 és 1920×1080 mellett minden menügomb ugyanabban az oszlopban áll; a régi CSS-sel elbukik.

## Ábrák javítása (mentis-core-39)

A lecke-ábrák rajzolója hibás volt: a több mint két soros „versus” ábrából csak az első kettő látszott (például per-bigfive: 5-ből 2), az összes idővonalon felesleges premortem-ív és „okok visszafelé” felirat jelent meg, a hosszabb szövegek levágódtak, és az ábra balra tolva állt a széles oldalon. Most a versus két oszlopban tördel és minden sort mutat, az idővonal pontjai szétosztva, a magasság a szöveghez igazodva, az ív csak a premortem leckén (arc), az ábra középre igazítva. Új teszt (figure geometry): minden lecke ábráján minden sor és pont jelen van, és a rajzvásznon belül marad; a régi rajzolóval a teszt elbukik.

## Új modul: Fejlődéslélektan (mentis-core-38)

Háromleckés modul (devpsych, 112 lecke): a téves hiedelem metaelemzése (Wellman és mtsai. 2001, B), a bukaresti véletlen elosztásos vizsgálat (Nelson és mtsai. 2007, C; az érzékeny időszak a szerzők szerint lehetséges, nem bizonyított) és az ACE-vizsgálat (Felitti és mtsai. 1998, C; megfigyeléses, csoportszintű, egyéni jóslatra nem alkalmas). Az állítások PubMed-abstractból; az ACE-abstract záró konklúziója a kapott szövegben csonka volt, ezért nem idézzük.

## Új modul: Kihallgatás és hamis beismerés (mentis-core-37)

Háromleckés modul (interrogation, 109 lecke), védekező és kritikus értékelő szemlélettel, útmutató nélkül: minimalizálás és alku (Russano és mtsai. 2005), kockázati körök és rögzítés (Kassin és mtsai. 2010; az ajánlás a szerzőké, nem mért hatás), kemény vs kapcsolatépítő megközelítés (Vrij és mtsai. 2017; hatásméretek az abstractból nem ellenőrizhetők). Mind C szint. Javítva: a metacog modul met-retrieval ábrája rossz alakú volt, és a lecke megnyitásakor hibát dobott; a validátor mostantól típusonként ellenőrzi az ábra adatainak alakját. A link-ellenőrző kiírja a nem ellenőrizhető DOI-kat.

## Új modul: Metakogníció (mentis-core-36)

Kétleckés modul (metacog, 106 lecke): a gördülékenység illúziója (Roediger és Karpicke 2006, Kornell és Bjork 2008, Bjork és mtsai. 2013 áttekintés) és a felidézéses gyakorlás (Karpicke és Blunt 2011). Mindkettő B szint, az állítások PubMed-abstractból. A Dunlosky-áttekintésnél csak az szerepel, hogy a gyakorlóteszt a vizsgált technikák között volt; a rangsor nem ellenőrzött, és a lecke ezt kimondja.

## Új modul: Önszabályozás és önismeret (mentis-core-35)

Háromleckés modul (selfreg, 104 lecke): énkimerülés (E szint, két előre regisztrált nagy ismétlés alapján), pillecukor-teszt (C, Watts és mtsai. kontrollált ismétlése), Dunning–Kruger (C; a két kritika csak a cikkcím alapján szerepel, az abstract nem ellenőrzött, ezt a lecke kimondja). A modul a Pszichológiai alapok készségterületbe került. A link-ellenőrző mostantól jelzi a visszavont, kivont és aggodalmat jelző (expression of concern) DOI-kat.

## Három új forgatókönyv (mentis-core-34)

A csendes tag (rejtett profil és pszichológiai biztonság), a magabiztos határidő (overconfidence, független becslések átlaga, premortem), az első beszélgetés a tanúval (kognitív interjú, vezető kérdés). Mindhárom meglévő, forrásolt leckéhez kötődik, a gráfot a validátor ellenőrzi.

## Forgatókönyv-motor és mentés-javítás (mentis-core-33)

Új közös motor (engine.js, scenarios.js, 27. oldal): elágazó állapotgép változókkal, feltételes következményekkel, utólagos értékeléssel (az utad, jobb lépés, tanulság) és adaptív nehézséggel (Vezetett, Önálló, Éles). Három kitalált forgatókönyv: sürgős utalás, az első szám az asztalon, lángol az üzem. A nehézség és a legjobb találati arány a mentésben van (tools.sc), a validátor ellenőrzi a gráfot és a mentést.

Hiba javítva: ha a mentésben nem üres tools.tpl volt (a Sablonok oldal használata után), a betöltéskor a valid() a még nem inicializált const TPL-re hivatkozott, a hibát a try elnyelte, és a jegyzetek, haladás elvesztek. A betöltés mostantól a loadState()-ben fut az összes szkript után, regressziós teszttel.

## Hozzáférhetőség: forráslinkek érintési célpontja (mentis-core-32)

A forráslisták linkjei 20 px magasak voltak (mobilon 39, asztalon és TV-n 211 elem 24 px alatt). CSS-sel 44 px magasra hoztam őket, a szövegközi linkek változatlanok. Mérés után 0 elem van 24 px alatt.

## Állításellenőrzés: PubMed-abstract alapú javítások (mentis-core-31)

A PubMed- és Crossref-abstract alapján javított állítások mindkét nyelven. Szintváltás B→C: sal-socialproof (Bohner–Schlüter szerint a leíró norma előnye nem replikálódott), per-situation, def-influence. Új források: Ruggeri et al. (2020) és Brown et al. (2024) a dec-prospect, Abadie & Gay (2006) a dec-defaults leckében. Forrás nélküli mondatok gyengítve vagy kivéve: osint-verify, sat-cycle, cb-ach, osint-reliability, prs-correction.

## Állításellenőrzés: a maradék 22 A/B lecke

Az eredeti abstracttal vagy a lecke saját forráslistájával igazolt javítások mindkét nyelven. Szintváltás B→C: fct-tournament, cb-familiarity, cb-frame, cb-firstprice, cb-leading, cb-quiet (egyetlen forrás vagy egyetlen kutatócsoport, független replikáció nélkül). Kulcsok változatlanok, sw: mentis-core-30.

## Állításellenőrzés: 40 lecke második és harmadik kör

Crossref-abstract alapján javított állítások és szintek mindkét nyelven. Szintváltás: psy-memory, per-barnum, sat-probability, neg-anchor, psy-attention A→B; sat-indicators, neg-perspective, def-social-eng B→C. Új forrás: Lu, Yuan és McLeod (2012) a grp-hidden, Frazier és mtsai (2017) a grp-safety leckében. Kulcsok változatlanok, sw: mentis-core-29.

## Állításellenőrzés: sat-premortem, sal-scarcity

A premortem lecke bizonyíték-szövege igazodik Mitchell–Russo–Pennington (1989) absztraktjához: az első kísérletben az időperspektíva alig hatott, a kimenetel bizonytalansága alakította a magyarázatokat, ezért a premortem közvetlen kísérleti alátámasztása gyenge (szint marad C). A hiány-lecke Lynn (1991) metaanalíziséről szól, és a kereskedelmicikk-elméletet (Brock, 1968) idézi a forrásban nem szereplő veszteségkerülő magyarázat helyett. Kulcsok változatlanok, sw: mentis-core-28.

## Esetelemzések

Minden korábbi témához részletes elemzés, hat új lecke, tizenkét új párbeszéd, ékezetfüggetlen keresés a részletes szövegben is. A mentés az eredeti kulcsokat használja. A szint a teljes tananyag arányát jelzi, a megszerzett XP megmarad.

## Mélyolvasás

Kereshető fejezetek, alfejezetenkénti könyvjelző, kapcsolódó feladat és szimulátor. A korábbi mentések könyvjelző nélkül is betölthetők.

## Torzítás-atlasz (2.0 első szelet)

64 kognitív torzítás és döntési jelenség két nyelven, A–E bizonyítékszinttel, replikációs megjegyzéssel és DOI-forrásokkal. Szűrés szint és terület szerint, önellenőrzés, saját jegyzet, SM-2 ismétlés, háromszintű szimulátor (felismerés, ellenlépés, kalibráció). Az új tartalom stabil szöveges kulcsokat használ (s.kb), a régi mentések változatlanul betölthetők. A service worker kulcsa mentis-core-6 lett, és törli a régi gyorsítótárat, így a telepített példányok offline is frissülnek. Új: CI (GitHub Actions), tools/validate-content.cjs, tools/check-links.cjs (link + Crossref-egyeztetés), heti forrás-audit.


Az atlasz elérte a 100 tételt: befolyásolás és önvédelem (kölcsönösség, láb az ajtóban, ajtó az arcba, reaktancia, társas bizonyíték), megtévesztés-felismerés (a nonverbális hazugságjelek tévhite, igazság-alapállás), csoportdöntés (rejtett profil, polarizáció, társas lazsálás), AI-döntések (automatizációs torzítás, algoritmus-idegenkedés), pénz és emlékezet. A forrás-audit 6 rossz cikkre mutató DOI-t talált, ezeket javítottuk. Mind a 180 DOI címe kézzel is ellenőrizve.

Service worker: a telepítés megkerüli a HTTP-cache-t, és az aktiválás előbb átveszi az irányítást, csak utána törli a régi gyorsítótárat (mentis-core-7). A frissítési teszt ingadozásának oka egy hibás várakozás volt (async waitForFunction), ezt javítottuk: 40/40 sikeres futás.


## Kurzusok és Strukturált elemzés (5.0 első szelet)

Új kurzusmotor a spec 20 elemes leckeszerkezetével: célok, bevezetés, elmélet, mechanizmus, bizonyíték A–E szinttel, korlátok, leckeábra, hétköznapi, munkahelyi és értékesítési példa, esettanulmány, döntési szimuláció következményekkel, tévhitek, etika, gyakorlati feladat jegyzettel, háromkérdéses kvíz magyarázattal, kapcsolódó torzítások, források és ismétlőkártyák (SM-2). Első modul: Strukturált elemzési technikák, 7 lecke két nyelven, a technikák saját bizonyítékszintjével (az ACH D szintű a vegyes kísérleti eredmények miatt). Az állapot az s.ac objektumban, validálva. Új: LOOP.md és tools/loop.sh helyi Claude Code-loophoz, független kapukkal.


## Forráskritika és OSINT (loop-előtti tartalmi kör)

Új kurzus 4 teljes, kétnyelvű, 20 elemes lecke: oldalirányú olvasás (B), forrás és információ külön értékelése az Admiralty-kód logikájával (D, a korlátokkal), kép- és állításellenőrzés (C) és félretájékoztatás elleni védekezés (B). 9 új DOI, mind a Crossref-fel egyeztetve. A validátor mostantól a lecke- és modulhibákat is kiírja. SW-kulcs: mentis-core-9.


## Információgyűjtő interjú és kapcsolatépítés

Új kurzus 4 teljes, kétnyelvű lecke: PEACE-modell (B), kognitív interjú (A), bizonyítékok stratégiai használata a testbeszéd-alapú hazugságfelismerés cáfolatával (C), kapcsolatépítés a nyomás helyett (B). 7 új DOI, mind a Crossref-fel egyeztetve. SW-kulcs: mentis-core-10.


## Következő 20 lecke (5 modul)

Öt új kurzus, modulonként 4 teljes, kétnyelvű, 20 elemes lecke: Tárgyalás, Manipuláció elleni védekezés, Pszichológiai alapok, Személyiség és egyéni különbségek, Értékesítési pszichológia. 24 új DOI, mind a Crossref-fel egyeztetve (265 link, 0 hibás). Mért: tartalom-audit 0 hiba (8 modul, 35 teljes lecke), test.cjs és upgrade.cjs zöld. A gyenge bizonyítékú témák (típusrendszerek, választék-túlterhelés, DARVO) D szintet kaptak. SW-kulcs: mentis-core-11.


## Következő 20 lecke: döntés, érzelem, meggyőzés, csoportok, kommunikáció

Öt új kurzus, modulonként 4 teljes, kétnyelvű, 20 elemes lecke. 14 új DOI, mind a Crossref-fel egyeztetve (279 link, 0 hibás, 5 kiadói 403). Mért: tartalom-audit 0 hiba (13 modul, 55 teljes lecke), test.cjs és upgrade.cjs zöld. Az arcalapú érzelemolvasás leckéje a korlátokat tárgyalja, nincs kamerás érzelem- vagy hazugságdetektálás. SW-kulcs: mentis-core-12.

## Leckenézet átdolgozása és Előrejelzés modul
- A leckeoldal hierarchiát kapott: bevezető, kiemelt „Módszer" kártya (technika, mechanizmus, bizonyítékszint), „Használd most", ábra, szimuláció, kvíz, feladat. A bizonyíték, példák, tévhitek, források és kártyák összecsukhatók; a 19 gombos tartalomjegyzék megszűnt.
- Új modul: Előrejelzés és kalibráció (fct-overconfidence, fct-average, fct-tournament, fct-intel). 4 lecke, 4 Crossref-ellenőrzött DOI.
- sw.js: mentis-core-13.

## Sötét pszichológia: felismerés és védekezés modul
- Új modul (darkpsych): drk-triad, drk-bonding, drk-silent, drk-viral. Csak felismerés és védekezés, manipulációs forgatókönyv nélkül. A drk-viral a TikTok, YouTube és Reddit állítások szűrését tanítja.
- sw.js: mentis-core-14.

## Design: menü, kezdőlap, összecsukható modulok, Jewel téma
- A menü 4 csoportra szűkült (Tanulás, Gyakorlás, Tudástár, Napló), mobilon fül + almenü, asztalon csoportcímkés oldalsáv.
- Kezdőlap: a következő teljes lecke és a napi ismétlés az egyetlen fő akció, a többi a „Felfedezés" alatt.
- A modulok összecsukhatók, a következő lecke modulja nyitva.
- Minimum betűméret 13 px, érintési célpontok legalább 44 px.
- Új alap téma: Jewel (világos slate, smaragd, arany, serif címek) új állapotoknál; a meglévő mentések témája nem változik.
- sw.js: mentis-core-15.

## Eszközök: kalibrációs edző, módszer-sablonok, keresés, gyorskártyák
- Kalibráció (24 tényállítás, százalékos biztonság, találati arány, Brier-pontszám, sávonkénti találat).
- Sablonok: ACH-mátrix (ellentmondás-számlálás, nem diagnosztikus bizonyíték jelzése), kulcsfeltevések, premortem, PEACE terv. A válaszok a JSON-exportba kerülnek, külön validátorral.
- Keresés a leckékben és az atlaszban, Gyorskártyák oldal modulonként.
- sw.js: mentis-core-16.

## Mindhunter: a profilozás igaz története

Új modul három leckével: az FBI interjúprojekt (C), a szervezett és szervezetlen tipológia kritikája (D), a profilozás pontossága (D). Új Profilozó-labor oldal: öt lépéses interjúszimuláció (PEACE-elvek) és Barnum-profilteszt. Források: Ressler és Burgess (1985), Canter és mtsai (2004), Snook és mtsai (2007, 2008), mind ellenőrizve. Nincs részletes erőszak, nincs módszer elkövetők azonosítására. Mérve: validátor 0 hiba (16 modul, 66 lecke), 250 DOI Crossref ellen 0 eltérés, test.cjs lefutott.

## Módszer-lépések, négy új modul és Esetkönyv

Minden lecke Módszer kártyáján 3–5 lépéses lista (validátor kényszeríti, hu/en azonos számmal). Új modulok: Tanulás és emlékezet, Kutatásmódszertan, Motiváció, Digitális dezinformáció (16 lecke), valamint az Esetkönyv: a 15 régi rövid eset teljes, forrásolt leckeként (a régi azonosítók és a mentés változatlan). Minden új DOI a Crossref ellen ellenőrizve. Mérve: validátor 0 hiba (21 modul, 97 lecke), 266 DOI 0 eltérés, test.cjs és upgrade.cjs lefutott, sw core-18.

## Használhatóság: atlasz csoportosítás, kontraszt, ábra-jelzés

A torzítás-atlasz területenként összecsukható csoportokban (mobilon 22 896 px helyett 1 739 px). Szövegkontraszt: a Módszer és Használd most címke, a szintjelvények és az ábra-pillék sötétebb színt kaptak, a mért WCAG-kontraszt alatti elemek száma Kurzusok oldalon 88 → 0, atlaszban 90 → 0, leckén 2 → 0. Mobilon a görgethető ábra alatt jelzés. Mérve: 390 px, 0 konzolhiba, 0 vízszintes túlcsordulás, 0 kis érintési célpont, validátor 0 hiba, test.cjs és upgrade.cjs lefutott, sw core-19.

## Értékesítési akadémia

Négy teljes lecke a 20 elemes szerkezetben: alkalmazkodó értékesítés (B), SPIN-szerű kérdezés (C), BANT és MEDDPICC (D), Challenger (D). A gyakorlati keretekről kimondja, hogy független tesztet nem talált. Gyorsítótár: mentis-core-20.

## Védekező labor

Új gyakorlóoldal hat kitalált helyzettel és pontozással. Csak felismerés és védekezés, egy helyzetből nem diagnosztizál. Gyorsítótár: mentis-core-21.

## Forrásértékelő

Új gyakorlóoldal hat kitalált helyzettel: oldalirányú olvasás, a forrás és az információ külön értékelése, eredet-, hely- és időellenőrzés. Gyorsítótár: mentis-core-22.

## Bizonyítékfal több dossziéval

A Labor Bizonyítékfal fülén három dosszié választható: független és az okokat elkülönítő adatok kijelölése magyarázattal. Gyorsítótár: mentis-core-23.

## Régi kártyák: SM-2

A Kártyák oldal fix +1/+3/+7 napos gombjai helyett három értékelés (Nem ment, Nehéz, Jó), ugyanaz az SM-2 ütemezés, mint a torzításkártyáknál. A s.due mező változatlan, az intervallum és a nehézség a tools.sm alatt van, validálva. Gyorsítótár: mentis-core-24.

## Képességfa

Új oldal a Tanulás csoportban: tíz képességterület, a teljesített leckék arányából számolt szinttel és a következő lecke gombjával. Nem ment új állapotot. Gyorsítótár: mentis-core-25.

## Napi kihívás és fejlődési napló

Új oldal: naponta egy kvízkérdés egy leckéből (UTC nap), egy válasz naponta, napi sorozat és 30 napos grafikon a teljesített leckékről és a kihívásokról. Az új tools.dc mező validált. Gyorsítótár: mentis-core-26.

## Állításjavítás: ACH-lecke

A Strukturált elemzés ACH-leckéje a pontosságra vonatkozó megállapítást helyesen a Mandel, Karvetski és Dhami (2018) kísérlethez rendeli, a Dhami, Belton és Mandel (2019) cikkből csak a lépések követését idézi. Új forrás: Mandel et al. (2018). Gyorsítótár: mentis-core-27.
