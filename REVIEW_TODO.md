# MENTIS – hátralévő állításellenőrzés (átadó Codexnek)

Állapot: main = mentis-core-28 (a #22 merge-elve), 22 modul, 101 lecke. Szabályok: AGENTS.md és CONTENT_STANDARD.md. Ne nevezz át kulcsot, ne találj ki forrást, csak mért eredményt jelents. Ne merge-elj, ne push-olj mainre; PR-t nyiss, a merge JT kérésére történik.

## Menet leckénként
1. Nyisd meg a C/D lecke számszerű állításait modules.js-ben (hu és en).
2. Keresd meg az eredeti abstractot vagy az átfogó összefoglalót. Ha csak másodlagos forrás van, nevezd meg a lecke szövegében, hogy nem ellenőrzött, vagy vedd ki a számot.
3. Eltérés esetén javítsd mindkét nyelven, és ha a bizonyíték gyengébb, módosítsd a szintet (l mező).
4. Futtasd: node build.cjs, node tools/validate-content.cjs, node tools/check-links.cjs, MENTIS_BROWSER=chromium node test.cjs, majd az upgrade.cjs az előző kiadással.
5. Az index.html változásakor növeld az sw.js cache-kulcsot (mentis-core-N).

## Ellenőrizve (nincs teendő)
sat-ach (javítva), sal-trust, lrn-mindset, grp-obedience, fct-intel (a "55%" fiktív példa), def/prf (Dutton–Painter stb.), dis-lazy, dis-prevalence, dis-prebunk, sal-needs, sal-qualify, sal-insight, emo-mood (C→D, javítva), sal-choice (Scheibehenne 2010: 63 feltétel, 50 kísérlet, N=5036), prs-sleeper (Kumkale–Albarracín 2004), int-evidence (Bond–DePaulo 54%), psy-stress (Jamieson 2010, "egy labor"), sat-premortem (javítva: Mitchell–Russo–Pennington 1989 absztrakt szerint az időperspektíva az 1. kísérletben alig hatott; a "kísérlet támasztja alá" mondat gyengítve, C marad), per-mbti (McCrae–Costa 1989 abstract egyezik: nincs támogatás a dichotóm típusokra, a négy MBTI-skála az öt faktorból négyet mér; a konkrét megfeleltetés és a "skála közepén átbillen" nem szerepel az abstractban; D marad), def-coercive (részben: Sweet 2019 abstract egyezik), sal-scarcity (részben: Lynn 1991 absztrakt egyezik, a veszteségkerülő magyarázat nem szerepelt a forrásban, kicserélve a Brock-féle commodity theory leírására).

## Kör 2–3 eredménye (Crossref-abstract alapján javítva, ahol elsődleges abstract volt)
Javítva: lrn-interleaving ("többség" kivéve), drk-viral (33,0% nevezője: 106/319; "bizonytalan kötődés" kivéve, mert a két másodlagos összefoglaló ellentmond), prf-accuracy (Snook 2007: két meta-analízis, "észlelések" → kognitív folyamatok, "megalapozott technika" idézet cserélve Snook 2008-ra, Kocsis-hivatkozás kivéve), fct-overconfidence (példa: nehéz feladatnál alulhelyezés), fct-average (3 kísérlet + 1 az okokról, MAD-pontosítás nincs még a figben), psy-habit (18–254 nap, egyetlen kihagyott alkalom), per-barnum (Dickson–Kelly: relevancia és kedvezőség; A→B), psy-memory (A→B), sat-probability (1500+ előrejelzés, Dhami–Mandel; A→B), sat-indicators (Mellers: training/teaming/tracking; B→C), neg-anchor (A→B, e-mail/megszűnés állítás kivéve), neg-perspective (empátia: nem "engedmény"; B→C), neg-batna (Brett 1996 pontos hivatkozás), def-social-eng (Workman terepvizsgálat; B→C), psy-attention (A→B), int-peace és int-rapport (Meissner: lab vs terep, előzetes), emo-regulation, prs-misinfo (backfire), grp-conformity (US-trend), grp-hidden (+Lu et al. 2012), grp-safety (+Frazier et al. 2017), com-listening.
Kör 4 javítva: fct-tournament (B→C), drk-triad ("közös mag" Furnham-állítás kivéve, Muris-abstract szerint), drk-silent (nem meta-analízis), lrn-techniques (Dunlosky: a besorolás indoka "nem javítja következetesen", nem "tartós előny"), lrn-spacing (optimum a megőrzési idővel nő), dis-spread (újszerűség mint lehetséges magyarázat), cb-gaze (d ≈ 0,40), cb-familiarity (B→C), cb-frame (valós pénzbeli feladat is volt; B→C), cb-firstprice (B→C), cb-leading (B→C), cb-quiet (B→C), cb-firstvoice (Cialdini–Goldstein három cél), cb-face, sal-adaptive (moderátorok forrásonként).
Egyezik, nincs változtatás: per-mbti, cb-sayno, osint-inoculation (számok), dec-heuristics, dec-intuition, emo-faces (mítosz: lásd lent), grp-safety állításai.

## Kör 5 eredménye (PubMed-/Crossref-abstract alapján, NCBI E-utilities)
Javítva mindkét nyelven, ahol az elsődleges abstract eltért a lecke szövegétől vagy nem támasztotta alá:
- sal-socialproof: Bohner–Schlüter szerint a leíró norma nem volt hatékonyabb a hagyományos üzenetnél (a 44,1% vs 35,1% az eredeti Goldstein-kísérlet adata); ev, lim, myths, quiz, fig javítva, B→C
- per-situation: a "számos változatban megismétlődött" kivéve, B→C; def-influence: a hat elv nem az áttekintés szava, szint B→C
- dec-prospect (A marad): Ruggeri et al. (2020) replikáció és Brown et al. (2024) metaelemzés forrásként felvéve; dec-defaults (B marad): Abadie & Gay (2006) felvéve
- res-ioannidis, com-disclosure, res-phacking, mot-rewards, com-questions, cb-objection, cb-sensitive, res-replication, cb-gaze, cb-face, cb-firstvoice, drk-silent, lrn-spacing, osint-lateral, neg-perspective, int-cognitive, sat-dissent (Nemeth): állítások az abstracthoz igazítva
- gyengítve, mert forrás nélküli volt: osint-verify (hatlépéses szerkezet), sat-cycle, cb-ach (lim), osint-reliability ("összemosódik"), prs-correction, per-bigfive (myths)
- Egyezett, nincs csere: res-camerer

Továbbra is nyitott (csak keresőösszefoglaló vagy nincs elérhető elsődleges abstract; ezeket nem módosítottam):
- def-darvo (Harsey–Freyd: két kísérlet, "vádlott hitelesebb"), sat-kac, def-coercive, prf-bsu, cb-planb, cb-mirror, mot-burnout (WHO/ICD-11, hat terület), mot-goals, mot-efficacy, cb-feedback, prs-misinfo (Wood–Porter), sal-scarcity, sat-premortem, sat-dissent (Schwenk), neg-integrative (Thompson, Kong), emo-decision, prs-dual, grp-conformity, sal-adaptive (Verbeke), per-bigfive ("időskorig nő": plateau 50–70 évnél)

## 101 lecke független ellenőrzése (core-46)

A lenti nyitott pontok egy részét ez a kör a szövegben gyengítette vagy javította; a lista nincs pontonként újraegyeztetve. Abstract nélkül maradt többek között: Hulnick 2006, Chang 2017, Schwenk 1990, Wineburg 2022, Irwin–Mandel 2019, Wood–Porter 2019, Bond–Smith 1996, Stasser–Titus 1985, Kluger–DeNisi 1996, Forer 1949, Kahneman–Tversky 1979, Johnson–Goldstein 2003, Loftus–Palmer 1974, Harsey–Freyd, Dutton–Goodman, Pinkley 1994.

Memon 2010: a teljes kézirat elolvasva (core-50), az A szint indokolt. Bond–Smith 1996 (grp-conformity, A): nincs elérhető abstract; az A szint a metaelemzés műfajából következik, a konkrét számok (133 vizsgálat, 17 ország) csak keresőösszefoglalóval egyeztek.

## Még ellenőrizendő (nyitott pontok)
Az eredeti abstract nem volt elérhető (Crossrefben nincs, PubMed cikkoldal botellenőrzés, kiadói hostok tiltottak); kézi ellenőrzés kell:
- res-ioannidis: teljes szöveg
- osint-verify, sat-cycle, sat-kac, cb-ach: Berkeley-protokoll, Verification Handbook, ICD 203 (45–55% és 55–80% sáv), CIA Primer, Kent 1964; a sat-cycle "kontrollált vizsgálat nem mérte" és "felesleges információ gyűjtéséről szóló vizsgálatok" forrás nélküli; a cb-ach hatékonysági állítása forrás nélküli
- osint-reliability: A–F/1–6 skálák, "összemosódik" mondat; Irwin–Mandel csak keresőösszefoglaló
- def-darvo: Harsey–Freyd teljes szöveg ("vádlott hitelesebb", "egyetlen vizsgálat": valójában két kísérlet; D vagy C szint)
- def-coercive: Dutton–Goodman folyamat-leírás ("vágyott dolog megvonása"; másodlagos forrás szerint követelés + hiteles fenyegetés)
- prf-bsu: "szexualizált" fantáziavilág (összefoglaló szerint "erőszakos, szadisztikus"), ojp.gov források
- mot-burnout: három dimenzió, hat terület, WHO/ICD-11 állítás: az abstract egyiket sem igazolja
- cb-planb (Pinkley 1994 módszer), cb-mirror ("nem elégedettség, nem megértve érzés" tagadó állítás a legkockázatosabb), cb-objection ("vezető kérdés ellenkező hatású"), cb-sensitive (Gottman–Levenson, PubMed 1403613)
- sal-socialproof: Bohner–Schlüter teljes szöveg (PMC4118982): "két szálloda", 44,1% vs 35,1%, "mindkét üzenet jobb az alapállapotnál"
- dec-prospect: A szinthez metaelemzés vagy replikációs forrás kell (különben B)
- dec-defaults: donációs regresszió (Johnson–Goldstein) a "nem tényleges adományok" mondathoz
- sat-dissent: Schwenk metaelemzés pontos eredménye (DA vs DI), Nemeth "érvei kevésbé hatottak" mondat
- osint-lateral: Wineburg 2022 "cluster-randomizált", Brodsky "mérsékelt nyereség"
- neg-integrative: Thompson (1990) mondat, neg-perspective: Galinsky–Mussweiler horgony-állítás (kivéve a szövegből)
- def-influence: Cialdini–Goldstein hat elve nem az abstractból való, az elvenkénti "Alátámasztott" jelölés forrás nélküli (B vagy C)
- int-cognitive: "terepvizsgálatokra is kiterjed"; psy-habit, per-bigfive ("fiatal felnőttkor"), per-situation (replikáció állítás, B vagy C), emo-decision (integral/incidental, fear/anger), prs-dual (motiváció/képesség állítás teljes szövegből), prs-correction (cáfolat vs figyelmeztetés), grp-conformity (hu "nagy minta" egyenetlenség), com-questions, com-disclosure (kultúra), com-feedback (feladat vs én irányú figyelem), prs-misinfo (második forrás Wood–Porter)
- Kör 4 (a maradék 22 A/B lecke) nyitott pontjai: res-phacking ("egy kísérlet" vs két kísérlet: csak keresőösszefoglaló, a Simmons-cikk teljes szövege kell), mot-rewards ("következetes" gyengítendő, 128 vizsgálat, d-értékek), mot-goals (a konkrét és nehéz célok állítás, moderátorok: Locke–Latham teljes szöveg), mot-efficacy (kétirányúság, r = .38 és 114 vizsgálat csak keresőösszefoglaló), res-replication (97% vs 36% csak keresőösszefoglaló), res-camerer ("előre regisztrált" szó az abstractból), cb-gaze (tekintet-specifikus számot a forrás nem ad), cb-feedback (d = .41 és "több mint harmad" csak keresőösszefoglaló), cb-face ("személy elbeszélése" a fig-ben gyakorlati javaslat, nem a review eredménye), cb-firstvoice (a "két terminus" nem a review szava; fig/myths megtartva), drk-silent (laboratóriumi kitétel), lrn-spacing (Cepeda abstract: PubMed 16719566 kézzel), sal-adaptive (Verbeke moderátorok csak keresőösszefoglaló)
- A sal-scarcity (Worchel 1975 süti-állítás) és a sat-premortem (Veinott–Klein–Wiggins) korábbi nyitott pontjai maradnak

## Független QA (core-51) nyitott megjegyzései
- A valid() elfogad ismeretlen kulcsokat bármekkora mérettel (mért kár nincs; javaslat: ismeretlen kulcsok eldobása)
- Nem vizsgált: git-történet titkokra, a scenarios/engine/labs/learning/reader/design fájlok teljes olvasása, nem Chromium böngészők; axe és Lighthouse nem futott

## Mérés még hiányzik
- Mérve (Chromium, 375×812 mobil, 1280×800 asztal, 1920×1080 TV, 23 oldal): kontrasztból 0 hiba, 0 vízszintes túlcsordulás, 0 darab 12 px alatti betű. CLS mobilon 0,066, asztalon és TV-n 0. LCP 2,7–2,8 s (helyi szerver, tömörítés nélkül). A core-49 óta a leckeszöveg külön fájlban van, az új mérés a CHANGELOG-ban
- Helyesbítés (core-51): a fenti LCP 2,7–2,8 s és CLS 0,066 a mérőszkript lapváltásaiból adódott, nem valódi betöltési érték. Valódi betöltés lapváltás nélkül (375×812, gzip, 1,6 Mbit/s, CPU/4, 3 futás): CLS 0, LCP 1,16–1,26 s
- Érintési célpont: a 24 px alatti elemek (mobil 39, asztal és TV 211, főleg az 5. oldal és a forráslinkek) CSS-sel 44 px magasra hozva, utána 0. A 44 px alatti elemek száma mobilon 23, asztalon és TV-n 115 (a WCAG 2.5.8 szerinti 24 px-es minimumot teljesítik; a 44 px csak ajánlás)
- Hiányzik: Safari és Firefox, valódi TV-böngésző, képernyőolvasós vizsgálat, teljes WCAG 2.1 AA audit
- Szakértői átnézés a C/D leckékre

## Visszavonás-vizsgálat (mért)

Mind a 274 repo-DOI Crossref-ellenőrzése: 0 visszavonás, 0 kivonás, 0 expression of concern; hat helyesbítés (normális). Ariely és Wertenbroch (2002, 10.1111/1467-9280.00441) VISSZAVONT: a repóban nem szerepel, nem szabad felhasználni. A tools/check-links.cjs ezt innentől automatikusan jelzi.
