# MENTIS – hátralévő állításellenőrzés (átadó Codexnek)

Állapot: main = mentis-core-28 (a #22 merge-elve), 22 modul, 101 lecke. Szabályok: AGENTS.md és CONTENT_STANDARD.md. Ne nevezz át kulcsot, ne találj ki forrást, csak mért eredményt jelents. Ne merge-elj, ne push-olj mainre; PR-t nyiss, a merge JT kérésére történik.

## Menet leckénként
1. Nyisd meg a C/D lecke számszerű állításait modules.js-ben (hu és en).
2. Keresd meg az eredeti abstractot vagy az átfogó összefoglalót. Ha csak másodlagos forrás van, nevezd meg a lecke szövegében, hogy nem ellenőrzött, vagy vedd ki a számot.
3. Eltérés esetén javítsd mindkét nyelven, és ha a bizonyíték gyengébb, módosítsd a szintet (l mező).
4. Futtasd: node build.cjs, node tools/validate-content.cjs, node tools/check-links.cjs, MENTIS_BROWSER=chromium node test.cjs, majd az upgrade.cjs az előző kiadással.
5. Az index.html változásakor növeld az sw.js cache-kulcsot (mentis-core-N).

## Ellenőrizve (nincs teendő)
sat-ach (javítva), sal-trust, lrn-mindset, grp-obedience, fct-intel (a "55%" fiktív példa), def/prf (Dutton–Painter stb.), dis-lazy, dis-prevalence, dis-prebunk, sal-needs, sal-qualify, sal-insight, emo-mood (C→D, javítva), sal-choice (Scheibehenne 2010: 63 feltétel, 50 kísérlet, N=5036), prs-sleeper (Kumkale–Albarracín 2004), int-evidence (Bond–DePaulo 54%), psy-stress (Jamieson 2010, "egy labor").

## Még ellenőrizendő
- Ioannidis-lecke (a tényleges kulcsot keresd meg modules.js-ben; res-ioannidis nem létezik)
- sal-scarcity (Lynn-féle áttekintés)
- sat-premortem (Mitchell–Russo–Pennington 1989; a "30%" csak másodlagos forrásban van, a leckében nincs; Veinott és mások)
- per-mbti, def-coercive, osint-verify, cb-planb, cb-sayno, cb-sensitive (Gottman–Levenson), mot-burnout, lrn-interleaving, prf-* leckék

## Mérés még hiányzik
- A 23–26. oldal CLS/LCP-je, asztali és TV-nézete
- A Lab oldal (10) 1 kicsi érintési célpontja
- Szakértői átnézés a C/D leckékre
