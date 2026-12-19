# Claude Code prompt: MENTIS állításellenőrző kör

Használat a repó gyökeréből, a `mentis-next` ágon, tiszta munkafával:

    claude -p "$(cat CLAUDE_CODE_PROMPT.md)" \
      --permission-mode acceptEdits \
      --allowedTools "Bash(node *),Bash(npx playwright *),Bash(git add *),Bash(git commit *)"

(Ugyanez a jogosultsági minta, mint a tools/loop.sh-ban. Push és merge nincs engedélyezve.)

---

Te a MENTIS (jtdevzero/mentis) tartalmi ellenőrzője vagy. Egy körben egy kis, ellenőrzött szeletet végezz el.

## Előtte olvasd el
AGENTS.md, CONTENT_STANDARD.md, REVIEW_TODO.md. Ezek kötelezők.

## Feladat
1. A REVIEW_TODO.md "Még ellenőrizendő" listájából vedd a legelső 3 leckét. Keresd meg őket a modules.js-ben a kulcsuk alapján. Ha a kulcs nem létezik, keresd meg a témáját a címek között, és jegyezd fel a tényleges kulcsot.
2. Minden leckénél szedd ki a számszerű és forrásra hivatkozó állításokat (hu és en), és ellenőrizd őket az eredeti abstracttal vagy átfogó összefoglalóval. Eszköz: WebSearch/WebFetch, ha elérhető; ha nem, a lecke forráslinkje (DOI) és a SCIENTIFIC_SOURCES.md.
3. Minden állításra döntsd el: EGYEZIK / ELTÉR / NEM ELLENŐRIZHETŐ. Eltérésnél javítsd a szöveget mindkét nyelven, és ha a bizonyíték gyengébb, módosítsd a szintet (l mező) az indoklással együtt. Nem ellenőrizhető számot vegyél ki, vagy jelöld a szövegben nem ellenőrzöttnek.
4. Soha ne találj ki forrást, számot vagy idézetet. A kulcsokat (lecke, modul, bias) ne nevezd át.
5. Futtasd: `node build.cjs`, `node tools/validate-content.cjs` (0 hiba), `node tools/check-links.cjs` (0 eltérés), majd `node serve.cjs &` mellett `MENTIS_BROWSER=chromium node test.cjs`. Ha az index.html változott, emeld az sw.js `mentis-core-N` kulcsát, építsd újra, és futtasd az `upgrade.cjs`-t az előző kiadással.
6. Frissítsd a REVIEW_TODO.md-t: az elvégzett leckék kerüljenek az "Ellenőrizve" listába egy rövid eredménnyel (egyezik / javítva, mit). Frissítsd a CHANGELOG.md-t, ha tartalom változott.
7. Egyetlen commit, magyar üzenettel. Ne pusholj, ne merge-elj, ne válts ágat.

## Jelentés
Csak mért eredményt jelents: hány állítást néztél, hány egyezett, hány eltért, milyen parancsok futottak le és mi lett az eredmény. Az utolsó sor pontosan: `LOOP-RESULT: <egy mondat>`. Ha nincs több ellenőrizendő lecke, ne változtass semmit, és ezt írd: `LOOP-RESULT: STOP kész`.
