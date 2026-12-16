# MENTIS funkciók terve

## 13. Funkciók

Új, a meglévőkre épülő funkciók, prioritási sorrendben:

1. **Elágazó helyzetgyakorlat (scenario engine).** Többlépéses szimuláció: minden döntés következményt és visszajelzést ad, a végén "mi történt volna máshogy" elemzés a torzításokkal. Adatvezérelt (JSON), az `sim` mezőtől függetlenül. Nem tárol személyes adatot.
2. **Személyes kalibrációs napló bővítése.** A meglévő Kalibráció oldal kapjon Brier-pontszám trendet, túl- és alulmagabiztossági jelzést, és heti összefoglalót.
3. **"Hol vagyok most" diagnosztika.** 12 perces, adaptív teszt, ami a hiányos modulokat javasolja. Csak oktatási szint; nem pszichológiai diagnózis, ezt ki kell írni.
4. **Heti áttekintés és tervező.** A képességfa és a napi kihívás alapján heti cél, ismétlendő kártyák, következő lecke.
5. **Adatátvitel.** Haladás exportja és importja fájlban (JSON, validált `validAc`/`validTools` szerint), hogy eszközök között átvihető legyen. Importnál szigorú validáció, fertőzött fájl ne okozzon hibát.
6. **Kereshető állításkönyvtár.** Kereső a claim cardokon: "mit mond a kutatás X-ről", szűrés szintre, témára, replikációs állapotra.
7. **Red team mód.** Gyakorlat: a felhasználó egy érvet vagy elemzést bírál (megerősítési torzítás, szelekció, hiányzó alapráta), pontozott visszajelzéssel.
8. **TV és prezentációs mód.** Egy lecke nagy betűs, távirányítóval (nyilak, Enter, Esc) vezérelhető nézete oktatáshoz és tréninghez.
9. **Hangos narráció** (statikus audio vagy böngésző-TTS), opcionálisan, csak ha megmérhető az offline hatás.

Nincs: kamerás vagy hangalapú hazugság- vagy érzelemfelismerés, személyek profilozása, bármilyen külső szerverre menő személyes adat.

