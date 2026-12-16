# Kolejne kroki

| Krok | Status | Kto | Uwagi |
|---|---|---|---|
| Przegląd raportu przez zespół i decyzje z `03_decyzje/decyzje.md` | Czeka | Zespół produktu, legal, merytoryka | Bez nich prototyp będzie oparty na rekomendacjach, nie decyzjach |
| Założenie repo `sedzia-wanda-ux` | Gotowy prompt | Osoba z dostępem do GitHuba | `01_prompt_repo_github.md` |
| Usunięcie pustego dokumentu „Brief dla ilustratora: nowe pozy Wandy” | Czeka na zgodę | Właściciel konta | https://claude.ai/artifact/KYkRBB4BT6d45JKDAewYeq |
| Udostępnienie raportu i design systemu zespołowi | Czeka | Właściciel konta | Strony są prywatne; udostępnia się je w interfejsie claude.ai |
| Zamówienie nowych póz u ilustratora | Gotowy brief | Zespół marki | Patrz niżej |
| Runda 1 testów użyteczności (6–8 osób, własne telefony, wymyślone sytuacje) | Plan gotowy | UX research | Raport, sekcja „Plan testu” |
| Prototyp hybrydy po decyzjach | Nie rozpoczęty | Frontend | `DESIGN.md` jako reguły; makiety `r-*.html` jako wzór |
| Przeniesienie tokenów, DESIGN.md i assetów do repo produktu (PR do `design-system/` i `docs/`) | Nie rozpoczęte | Frontend | Dopiero po decyzjach; brief zabraniał zmian w repo na tym etapie |
| Uzupełnienie numerów pomocowych i treści trybu bezpieczeństwa | Czeka | Merytoryka, compliance | Nie wymyślane w tej pracy; w makietach są miejsca na treść |

## Ilustrator: jak przekazać brief

1. Udostępnij ilustratorowi design system (https://claude.ai/artifact/RUo4xKXhEbweH7VWGsX5Lw) albo przekaż `ds/project/2-brief-ilustrator.md`, `ds/project/1-postac-wanda.md` i podgląd `ds/project/components/BriefIlustratora/preview.html`.
2. Dołącz PNG póz A i B z `wanda/` (części 3 i 4 paczki) jako referencje.
3. Przed startem rozstrzygnij 6 otwartych decyzji z briefu (lista w `03_decyzje/decyzje.md`), ustal terminy, budżet i licencję.
4. Po dostawie: pliki do grupy assetów Wanda w DS, aktualizacja komponentu `MapaPoz`.

## Szkic promptu dla następnej sesji AI (DRAFT, uzupełnij przed użyciem)

Brakuje: decyzji z `03_decyzje/decyzje.md`, nazwy repo, w którym ma powstać prototyp, i dostępu do backendu (format zdarzeń SSE).

````markdown
Pracujesz nad czatem Sędzia Wanda. Przeczytaj w tej kolejności:
1. `docs/handoff/README.md` i `docs/handoff/03_decyzje/decyzje.md` (co już ustalone, co otwarte),
2. `DESIGN.md` (reguły UI, ruchu i zachowania czatu, obowiązkowe),
3. `design-system/README.md` i `design-system/tokens.json`,
4. makiety `mockups/r-*.html` (rekomendowana hybryda).

Zadanie: zbuduj prototyp ekranu startowego i rozmowy w React + TypeScript + Vite z Motion (LazyMotion) i Radix,
na zamockowanym strumieniu SSE (MSW) ze zdarzeniami status/text/block/sources/safety/done.
[UZUPEŁNIJ: decyzje zespołu dotyczące bramki 18+, dymka użytkownika, rozmiaru treści, trybu bez historii]

Zasady: wartości tylko z tokenów; animujesz tylko transform i opacity; widok nie podąża za strumieniem;
szkic zostaje do potwierdzenia wysłania; tryb bezpieczeństwa bez postaci i bez wymyślonych numerów
(zostaw miejsca na treść od merytoryki). Sprawdź Playwright + axe, WCAG 2.2 AA, szerokości 390 i 1440 px.
````
