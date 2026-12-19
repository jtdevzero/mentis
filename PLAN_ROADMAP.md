# MENTIS ütemterv és kockázatok

## 15. Megvalósítási ütemterv (kiadásonként)

Minden kiadás: külön ág, kapuk zölden (build, validate, check-links, test, upgrade), `sw.js` kulcs léptetve, PR, merge csak JT kérésére. A számokat mérni kell, nem becsülni.

| Kiadás | Tartalom | Elfogadási feltétel |
|---|---|---|
| R1 | Állításkártya-séma + validátor + a meglévő C/D leckék migrációja; ellenőrzési napló | Minden C/D lecke claim card-dal, 0 validátor hiba, a Források oldal ebből generálódik |
| R2 | A REVIEW_TODO maradék leckéinek ellenőrzése; vitatott eredmények könyvtára | 0 nyitott "nem ellenőrzött" C/D lecke; könyvtár legalább 12 tétel forrással |
| R3 | Dizájnrendszer + olvasómód + bizonyíték-jelvények | Minden oldal átmegy a 8. pont küszöbein 3 nézetben |
| R4 | Pszichológiai trükkök modul (11.1), 8–10 lecke | Minden lecke kétirányú (használat és védekezés), forrásolva |
| R5 | Scenario engine + 6 elágazó helyzet | Teszt: minden ág elérhető, mentés/újrakezdés működik |
| R6 | Ragadozó gondolkodás modul (11.2) 5–7 lecke, esettár első 8 esete (11.3) | Tilos-lista ellenőrzés: nincs módszer-, elkerülés- vagy áldozatkiválasztási részlet; áldozatok méltósága védett |
| R7 | Kalibrációs napló bővítés, heti áttekintés, adatátvitel | Import/export validációs tesztek, upgrade-teszt zöld |
| R8 | Szakértői ellenőrzőlap export, szószedet, red team mód | Egy minta lecke szakértői lapja kinyomtatható; red team teszt |
| R9 | TV mód, narráció (ha megéri), teljesítmény- és hozzáférhetőségi audit | TV-n nincs fókuszcsapda; CLS/LCP mérve |

Sorrend indoklása: előbb a bizonyítékalap (R1–R2), mert az új tartalom ráépül, utána a kinézet (R3), majd a tartalom (R4–R6) és a funkciók (R5, R7–R9). A legérzékenyebb tartalom (R6) csak akkor jön, ha a claim card és a tilos-lista ellenőrzés már működik.

## 16. Kockázatok és ellenszerek

- **Tartalmi kockázat**: téves állítás tudományos köntösben. Ellenszer: claim card, forrásellenőrzés, szakértői lap.
- **Visszaélés**: manipulációs vagy ragadozó tartalom útmutatóként használva. Ellenszer: minden lecke kétirányú, tilos-lista, `ethics` mező.
- **Mentési törés**: kulcsok átnevezése vagy állapotmező-változás. Ellenszer: validátor, upgrade-teszt.
- **Túlvállalás**: túl sok oldal, kevés mélység. Ellenszer: kiadásonként egy fókusz, mért elfogadási feltétel; a darabszám nem írhatja felül a minőséget.
- **Hamis magabiztosság a jelentésben.** Ellenszer: csak mért eredmény, "nem mértem" kimondása.
