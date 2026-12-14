# Ütemterv a 10.0-ig

A mérce a MENTIS Enterprise Master Development Prompt v1.0 10 kiadása. Egy kiadás akkor kész, ha a célértékei teljesültek, a tartalom-audit és a böngészős tesztek zöldek, és a frissítés telepített példányon is mérve átment. A darabszám nem írhatja felül a minőséget: minden tétel forrásolt, két nyelven teljes, A–E bizonyítékszinttel.

Állapot: ✅ kész · 🟡 részben · ⬜ nincs elkezdve. Mért számok a `node tools/validate-content.cjs` és a `test.cjs` kimenetéből.

## 1.0 Foundation 🟡
✅ Navigáció, keresés, helyi mentés, JSON export/import, offline PWA, négy téma, csökkentett mozgás, CI (build + tartalom-audit + böngészőteszt + frissítési teszt), heti forrás-audit.
🟡 Stabil szöveges kulcsok: az új tartalom (s.kb) ezt használja, a 21 régi lecke numerikus azonosítója mentési szerződés marad.
⬜ Opcionális felhőszinkron (fizetős szolgáltatás nélkül: fájlalapú vagy WebDAV). ⬜ IndexedDB-re váltás, ha a mentés meghaladja a localStorage keretét.

## 2.0 Psychology Academy 🟡
✅ Torzítás-atlasz: 100 / 100 kognitív torzítás és döntési jelenség (A 31 · B 47 · C 12 · D 6 · E 4), mindegyik mechanizmussal, példával, ellenlépéssel, korlátokkal, önellenőrzéssel, 180 DOI-forrással (szerző, év és cím egyeztetve a Crossref adataival).
⬜ Pszichológiai alapok modul (kognitív, szociál-, személyiség-, fejlődéslélektan, motiváció, érzelmek, memória, figyelem, szokás, stressz, önkontroll, metakogníció). ⬜ Személyiség és társas dinamika (Big Five, HEXACO, kötődés, sötét triád és tetrád csak felismerési szempontból).

## 3.0 Behavioral Intelligence 🟡
✅ 21 lecke és 36 viselkedési helyzet (megtévesztés, megfigyelés, interjú). ✅ Atlaszban: „a hazug elárulja magát” tévhit (E), igazság-alapállás, utólagos félretájékoztatás, verbális elfedés.
⬜ A 20 elemes leckeszerkezet a régi leckéken. ⬜ Interjúmódszertan (PEACE, kognitív interjú, stratégiai bizonyítékhasználat) önálló modulként. ⬜ Face Lab, Body Language Lab, Interview Analysis Lab.

## 4.0 Sales & Negotiation 🟡
✅ Kifogáskezelés, árazás, BATNA, feltételes alku leckék és laborok.
⬜ Sales Academy (SPIN, Challenger, MEDDPICC, BANT, értékalapú értékesítés). ⬜ Negotiation Room több körös, következményes forgatókönyvekkel. ⬜ Sales Arena.

## 5.0 Intelligence Academy 🟡
✅ ACH, aktív hallgatás, bizonyítékfal.
⬜ Strukturált elemzési technikák teljes kurzusa (Key Assumptions Check, Red Team, Devil’s Advocacy, Premortem, indikátorok, valószínűségi nyelv). ⬜ Evidence Board több dossziéval.

## 6.0 Psychological Defense 🟡
✅ Határhúzás, sürgetés, bűntudatkeltés. ✅ Atlaszban: tekintély, szűkösség, ismétlés keltette igazság, alapértelmezés etikája, kölcsönösség, láb az ajtóban, ajtó az arcba, reaktancia, társas bizonyíték, igazság-alapállás.
⬜ Manipulation Defense Simulator (gaslighting, DARVO, love bombing, kényszerítő kontroll felismerése). ⬜ Social engineering modul.

## 7.0 Simulation Engine 🟡
✅ Torzítás-szimulátor 3 szinttel (felismerés, ellenlépés, bizonyíték-kalibráció). ✅ 8 labor, 24 párbeszéd.
⬜ A 15 laborból a többi. ⬜ Közös forgatókönyv-motor (állapotgép, következmények, utólagos értékelés). ⬜ Adaptív nehézség.

## 8.0 Visual Intelligence 🟡
✅ Lépésábrák, interaktív grafikonok, bizonyítékszint-sáv.
⬜ Újrafelhasználható vizualizációs motor (döntési fa, kapcsolati háló, játékelméleti mátrix, bizonyítéktérkép). ⬜ Leckénként tartalmilag releváns ábra.

## 9.0 Mastery System 🟡
✅ XP, hét szint, vizsga, hibaismétlés. ✅ SM-2 alapú ismétlés a torzításkártyákon.
⬜ Képességfa a 10 képességterülettel. ⬜ A régi kártyák átállítása SM-2-re. ⬜ Napi kihívás, fejlődési napló grafikonnal.

## 10.0 Ultimate Edition ⬜
⬜ Állításszintű tartalmi audit. ⬜ Akadálymentességi audit (WCAG 2.1 AA). ⬜ Teljesítménymérés. ⬜ Független biztonsági vizsgálat. ⬜ Safari, Firefox, mobil telepítés.

## Célértékek (spec 13. pont)
| Mérőszám | Cél | Most |
|---|---|---|
| Oktatási modul | 30 | 9 (8 téma + torzítás-atlasz) |
| Teljes értékű lecke | 400 | 21 |
| Kognitív torzítás | 100 | 100 ✅ |
| Szimulátor | 15 | 9 (8 labor + torzítás-szimulátor) |
| Tudásellenőrző kérdés | 2000 | 21 vizsga + 100 önellenőrzés + 21 eset |
| Ismétlőkártya | 1000 | 21 + 100 |
