# Ütemterv a 10.0-ig

A mérce a MENTIS Enterprise Master Development Prompt v1.0 10 kiadása. Egy kiadás akkor kész, ha a célértékei teljesültek, a tartalom-audit és a böngészős tesztek zöldek, és a frissítés telepített példányon is mérve átment. A darabszám nem írhatja felül a minőséget: minden tétel forrásolt, két nyelven teljes, A–E bizonyítékszinttel.

Állapot: ✅ kész · 🟡 részben · ⬜ nincs elkezdve. Mért számok a `node tools/validate-content.cjs` és a `test.cjs` kimenetéből.

## 1.0 Foundation 🟡
✅ Navigáció, keresés, helyi mentés, JSON export/import, offline PWA, négy téma, csökkentett mozgás, CI (build + tartalom-audit + böngészőteszt + frissítési teszt), heti forrás-audit.
🟡 Stabil szöveges kulcsok: az új tartalom (s.kb) ezt használja, a régi lecke numerikus azonosítója mentési szerződés marad.
⬜ Opcionális felhőszinkron (fizetős szolgáltatás nélkül: fájlalapú vagy WebDAV). ⬜ IndexedDB-re váltás, ha a mentés meghaladja a localStorage keretét.

## 2.0 Psychology Academy 🟡
✅ Torzítás-atlasz: 100 / 100 kognitív torzítás és döntési jelenség (A 31 · B 47 · C 12 · D 6 · E 4), mindegyik mechanizmussal, példával, ellenlépéssel, korlátokkal, önellenőrzéssel, 180 DOI-forrással (szerző, év és cím egyeztetve a Crossref adataival).
⬜ Pszichológiai alapok modul (kognitív, szociál-, személyiség-, fejlődéslélektan, motiváció, érzelmek, memória, figyelem, szokás, stressz, önkontroll, metakogníció). ⬜ Személyiség és társas dinamika (Big Five, HEXACO, kötődés, sötét triád és tetrád csak felismerési szempontból).

## 3.0 Behavioral Intelligence 🟡
✅ 21 lecke és 36 viselkedési helyzet (megtévesztés, megfigyelés, interjú). ✅ Atlaszban: „a hazug elárulja magát” tévhit (E), igazság-alapállás, utólagos félretájékoztatás, verbális elfedés.
✅ A 20 elemes leckeszerkezet a régi leckéken: Esetkönyv modul 15 teljes, forrásolt lecke (a régi numerikus azonosítók változatlanok). ✅ Információgyűjtő interjú és kapcsolatépítés modul: 4 teljes lecke (PEACE B, kognitív interjú A, bizonyítékok stratégiai használata C, kapcsolatépítés B), a testbeszéd-alapú hazugságfelismerés cáfolatával. ⬜ Face Lab, Body Language Lab, Interview Analysis Lab.
✅ Tárgyalás modul: 4 lecke (horgonyzás és első ajánlat A, BATNA B, integratív tárgyalás B, perspektívavétel B).
✅ Manipuláció elleni védekezés modul: 4 lecke (befolyásolási elvek B, social engineering B, kényszerítő kontroll és gaslighting mint leíró fogalom C, DARVO D), csak felismerésre és védekezésre.
✅ Pszichológiai alapok modul: 4 lecke (figyelem A, emlékezet A, stressz C, szokások B).
✅ Személyiség modul: 4 lecke (Big Five A, típusrendszerek D, személy és helyzet B, Barnum-hatás A), rövid megfigyelésből történő diagnózis nélkül.
✅ Döntéspszichológia (prospektumelmélet A, heurisztikák B, szakértői intuíció B, alapértelmezések B), Érzelem (szabályozás B, arcról olvasás korlátai B, érzelem és döntés B, hangulat mint információ C), Meggyőzés (kettős feldolgozás B, alvó hatás C, helyreigazítás B, folyamatos befolyás B), Csoportok (konformitás A, engedelmesség C, rejtett profil B, pszichológiai biztonság B), Kommunikáció (hallgatás B, kérdezés B, önfeltárás B, visszajelzés B) modulok: 20 teljes lecke.
✅ Értékesítési pszichológia modul: 4 lecke (társas bizonyíték B, hiány C, választék-túlterhelés D, bizalom és bizalomjavítás C), a tisztességtelen alkalmazás jelölésével.

## 4.0 Sales & Negotiation 🟡
✅ Kifogáskezelés, árazás, BATNA, feltételes alku leckék és laborok.
✅ Értékesítési akadémia modul: 4 lecke (vevőközpontú és alkalmazkodó értékesítés B, igényfeltárás és SPIN-szerű kérdezés C, BANT és MEDDPICC D, Challenger és insight-vezérelt értékesítés D), a gyakorlati keretek bizonyítékhiányának jelölésével. ⬜ Értékalapú értékesítés. ⬜ Negotiation Room több körös, következményes forgatókönyvekkel. ⬜ Sales Arena.

## 5.0 Intelligence Academy 🟡
✅ ACH, aktív hallgatás, bizonyítékfal.
✅ Strukturált elemzési technikák modul: 7 teljes lecke a 20 elemes szerkezetben (hírszerzési ciklus, kulcsfeltevések, ACH, ördögügyvéd/Red Team/valódi ellenvélemény, premortem, valószínűségi nyelv és kalibráció ICD 203 szerint, indikátorok), a technikák saját bizonyítékszintjével (A 1 · B 2 · C 3 · D 1).
✅ Forráskritika és OSINT modul: 4 teljes lecke (oldalirányú olvasás B, forrás- és információértékelés D, kép- és állításellenőrzés C, félretájékoztatás és prebunking B), saját ábrával; a magánszemélyek célzása kizárt. ⬜ OSINT-labor és forrásértékelő szimulátor. ⬜ HUMIN-alapelvek, etikus kapcsolatépítés. ✅ Evidence Board: 3 dosszié (boltleállás, csomagkésés, használatcsökkenés) a független és megkülönböztető adatok kiválasztására.

## 6.0 Psychological Defense 🟡
✅ Határhúzás, sürgetés, bűntudatkeltés. ✅ Atlaszban: tekintély, szűkösség, ismétlés keltette igazság, alapértelmezés etikája, kölcsönösség, láb az ajtóban, ajtó az arcba, reaktancia, társas bizonyíték, igazság-alapállás.
✅ Védekező labor: 6 kitalált helyzet (sürgetés és social engineering, gaslighting-szerű tagadás, DARVO, love bombing jel, szűkösség, következetességi nyomás), csak felismerésre és védekezésre. ⬜ Social engineering modul.

## 7.0 Simulation Engine 🟡
✅ Torzítás-szimulátor 3 szinttel (felismerés, ellenlépés, bizonyíték-kalibráció). ✅ 8 labor, 24 párbeszéd.
✅ Közös forgatókönyv-motor (engine.js + scenarios.js): elágazó állapotgép, változók, feltételes következmények, utólagos értékelés, adaptív nehézség (3 szint, mentve: tools.sc), 6 forgatókönyv (sürgős utalás, első ajánlat, terjedő videó, rejtett információ a csoportban, magabiztos határidő-becslés, tanúkikérdezés), a gráfot a validate-content.cjs ellenőrzi.
⬜ A 15 laborból a többi (új forgatókönyvek az adatfájlba írhatók, a motor nem változik).

## 8.0 Visual Intelligence 🟡
✅ Lépésábrák, interaktív grafikonok, bizonyítékszint-sáv. ✅ Leckeábra-motor 7 típussal (ciklus, ellenőrzőlista, ACH-mátrix, összevetés, idővonal, valószínűségi skála, frissítési görbe), leckénként tartalmi adatokból.
⬜ Újrafelhasználható vizualizációs motor (döntési fa, kapcsolati háló, játékelméleti mátrix, bizonyítéktérkép). ⬜ Leckénként tartalmilag releváns ábra.

## 9.0 Mastery System 🟡
✅ XP, hét szint, vizsga, hibaismétlés. ✅ SM-2 alapú ismétlés a torzításkártyákon.
✅ Képességfa: 10 képességterület, a lecke-előrehaladásból számolva (Alap, Haladó, Gyakorló, Mester), külön mentett állapot nélkül. ✅ A régi kártyák SM-2 ismétlése (Nem ment, Nehéz, Jó; a s.due mentési szerződés marad, az intervallum és nehézség a tools.sm-ben). ✅ Napi kihívás (egy kvízkérdés naponta, sorozat) és 30 napos fejlődési napló grafikonnal.

## 10.0 Ultimate Edition ⬜
⬜ Állításszintű tartalmi audit. ⬜ Akadálymentességi audit (WCAG 2.1 AA). ⬜ Teljesítménymérés. ⬜ Független biztonsági vizsgálat. ⬜ Safari, Firefox, mobil telepítés.

## Célértékek (spec 13. pont)
| Mérőszám | Cél | Most |
|---|---|---|
| Oktatási modul | 30 | 29 (+ Magány és kapcsolódás: halálozási kapcsolat B, beavatkozások C, idegenek C; + Stressz és alvás: rövid alváshiány B, meditáció B, stressz-szemlélet C; + Tanulási és kognitív mítoszok: tanulási stílusok D, agytréning D, jutalom és belső motiváció B; + Fejlődéslélektan: téves hiedelem B, bukaresti vizsgálat C, ACE C; + Kihallgatás és hamis beismerés: minimalizálás C, kockázati körök C, kemény vs kapcsolatépítő C; + Metakogníció: gördülékenység-illúzió B, felidézéses gyakorlás B; az előző 22 + Önszabályozás és önismeret: énkimerülés E, pillecukor C, Dunning–Kruger C) |
| Teljes értékű lecke | 400 | 76 (21 régi + 55 teljes, 20 elemes) |
| Kognitív torzítás | 100 | 100 ✅ |
| Szimulátor | 15 | 15 (8 labor + torzítás-szimulátor + 6 forgatókönyv) + 7 leckeszimuláció |
| Tudásellenőrző kérdés | 2000 | 21 vizsga + 100 önellenőrzés + 21 kurzuskvíz + 21 eset |
| Ismétlőkártya | 1000 | 21 + 100 + 14 |

✅ Módszer-lépések: minden teljes lecke 3–5 lépéses Módszer-mezővel. ✅ Új modulok: Tanulás és emlékezet, Kutatásmódszertan, Motiváció, Digitális dezinformáció (16 lecke).
