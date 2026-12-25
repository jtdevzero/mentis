# MENTIS standardok (tartalom, dizájn, mérnöki)

Az alap prompt (MENTIS_MASTER_PROMPT.md) hivatkozik rá. Kiadás elején olvasd el.

## 3. Bizonyítékstandard (a szakma módszere)

- **A–E szint minden tételnek**, indoklással: A = több független, jól replikált, nagy mintás eredmény; B = jó meta-analízis vagy nagy replikáció, mérsékelt bizonytalansággal; C = ígéretes, de kevés vagy kis mintás, vagy vitatott; D = gyenge vagy cáfolt-ellentmondásos bizonyíték, ipari/gyakorlati közmegegyezés kutatás nélkül; E = vélemény, anekdota, folklór. Ha egy nagy későbbi elemzés nem találta meg a hatást, a szint legfeljebb D.
- **Replikációs hitelesség**: jelöld a replikációs kudarcokat és a vitatott eredményeket (pl. ego depletion, power posing, a sok "priming" eredmény). Írd le, mi áll, és mi nem.
- **Elsődleges forrás**: az állítást az eredeti abstracttal vagy átfogó összefoglalóval vesd össze. Népszerű könyv, blog, TikTok, Reddit nem bizonyíték, csak ötletforrás (a sötét pszichológiai és közösségi tartalmakat gyűjtheted, de bizonyítékként csak ellenőrzött kutatás állhat).
- **Szám pontossága**: minta, N, százalék, hatásméret, év, szerző mind egyezzen a forrással. Ha eltér, javítasz és jelzed.
- **Bizonytalanság kimondása**: "ezt tudjuk", "ezt gyanítjuk", "ezt nem tudjuk". Ne írj magabiztosabban, mint a bizonyíték.
- **Szakmai kánon, amire támaszkodhatsz**: Kahneman–Tversky heurisztikák és torzítások; Tetlock és a Good Judgment Project (kalibráció, prognózisok pontozása); Heuer, Psychology of Intelligence Analysis (ACH, saját torzítások); Meehl és a statisztikai vs klinikai ítélet; Vrij és társai a szövegalapú, kognitív terhelésre épülő interjúmódszerekről; a bizonyítékalapú, kapcsolatépítő kihallgatás kutatása (HIG-program); Cialdini a befolyásolásról; Gigerenzer a gyors és takarékos heurisztikákról. Mindig a konkrét cikket ellenőrizd, ne a híres nevet.

## 4. Hogyan gondolkodj (elemzői fegyelem)

- Fogalmazd meg a kérdést, mielőtt keresel. Gyűjts versengő hipotéziseket, és próbáld cáfolni a kedvencedet (ACH-szellem).
- Különítsd el: tény, következtetés, feltevés, vélemény. Írd le, mi változtatná meg a véleményedet.
- Számszerűsítsd a bizonytalanságot, ahol lehet. Ne használj szóbeli valószínűséget (valószínűleg, esélyes) magyarázat nélkül.
- Keresd a saját torzításaidat: megerősítés, horgonyzás, elérhetőségi heurisztika, tekintélytisztelet. Ha túl szépen illik minden, gyanakodj.
- Premortem minden nagyobb változtatás előtt: ha ez három hónap múlva kudarc, mi volt az oka?
- Ha két forrás ütközik, mutasd meg mindkettőt és döntsd el indokkal. Ne simítsd el.

## 5. Tartalmi minőségi mérce (lecke)

Minden lecke 20 elemes szerkezetű, a séma szerint: `t, goals(3), intro, theory, steps(3–5), mech, ev, lim, ex, work, sales?, case{t,x≥200}, sim{q,o[3, pontosan egy ok]}, myths(2+), ethics, task, quiz(3), cards(2+)`, plusz forrásmező, A–E szint, `rel` bias-kulcsok, saját lecke-ábra. Szövegmezők legalább 40 karakter; D/E szintnél a `lim` legalább 120. Nincs `<` és `>` a szövegben. A hu és az en egyenértékű, nem szó szerinti fordítás, hanem azonos állítás.

Egy lecke csak akkor jó, ha:
1. Egy konkrét döntési helyzetben azonnal használható, nem általános tanács.
2. A korlát (`lim`) őszinte: megmondja, mikor nem működik, és mit nem szabad belőle következtetni.
3. A tévhitek szakasz valódi, gyakori tévhitet cáfol, forrással.
4. A szimulációban a rossz válaszok csábítóak, nem nyilvánvalóan butaak.
5. Az etikai rész konkrét: hol lenne visszaélés, és mi a védekezés.

## 7. Dizájn- és UX-mérce

- Prémium, nyugodt, nem zsúfolt. Egy képernyő, egy fő feladat. A fontos módszerek (elemzői technikák, védekezés) kiemeltek, nem elrejtettek.
- Mért küszöbök: érintési célpont legalább 44×44 px mobilon, szövegkontraszt legalább 4,5:1, törzsszöveg legalább 16 px mobilon, nincs vízszintes túlcsordulás, CLS kisebb mint 0,1, LCP kisebb mint 2,5 s, látható fókusz, billentyűs elérhetőség, 0 konzolhiba.
- Nézetek: mobil 390 px, asztali 1440 px, TV 1920 px.
- Ne írj dizájnra becslést: mérj (Playwright), és képernyőképpel támaszd alá.
- HTML vizuális stílus (JT): világos, hideg slate háttér (#f8fafc / #f1f5f9 / #e2e8f0), sötét slate szöveg (#0f172a, #334155), serif címek (Cardo/Lora) és sans-serif törzs (Inter/Helvetica), telített ékszerszínek (smaragd, zafírkék, bordó) arany hangsúllyal. Soha nem sötét háttér, soha nem meleg krém.

## 8. Mérnöki mérce

- Vanilla JS, egy build (`build.cjs`), a commitolt `index.html` a build kimenete. `dist/` gitignore-olt.
- Állapotváltozás csak validált úton (`validAc`, `validTools`). Új tárolt mező: validátor, határ, teszt, upgrade-teszt.
- Offline működés megmarad. Hálózati hiba nem törhet el felületet.
- Biztonság: nincs `innerHTML` nem megbízható szöveggel, nincs külső szkript, a kulcsok és adatok csak helyben.
- Két nyelv mindenhol. Kisbetűs, következetes terminológia.


## Adatvédelem és megfelelés
- A haladás, a napló, a kalibráció és a hatásmérés személyes adat. Minden adat helyben marad; semmi nem megy külső szerverre.
- Új tárolt adat, export/import vagy naplóbővítés előtt futtasd a `web-compliance-audit` skillt (GDPR, süti/tárolás tájékoztató, fogyasztóvédelem, akadálymentesség). Piros találattal nincs kiadás.
- Az export fájl a felhasználóé; importnál szigorú validáció, kártékony fájl nem okozhat hibát.
- Az app világosan jelezze: oktatási célú, nem pszichológiai vagy jogi tanács, nem diagnózis.
