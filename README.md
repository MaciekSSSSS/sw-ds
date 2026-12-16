# Sędzia Wanda Design System

Wersja 0.1.0 — eksperymentalne fundamenty systemu niezależnego od backendu. Repozytorium zawiera historyczne materiały w `sedzia-wanda-ux_handoff/` i oryginalne archiwa w `archives/`.

## Uruchomienie

Wymagane: Node.js 20+ i Python 3. Uruchom `npm ci`, następnie `npx playwright install chromium` i `npm run qa`. Uruchom serwer przez `npm run dev`; dokumentacja jest pod `http://localhost:3000/apps/docs/`. Sam podgląd i budowanie tokenów nie wymagają zależności npm, ale testy przeglądarkowe wymagają Playwright i Chromium.

Źródłem tokenów jest `packages/tokens/source.json`; `npm run build` generuje JSON i CSS. Style w `packages/styles/index.css` używają prefiksu `sw-`. Własności na `:root` stanowią celowy wyjątek.

To początek, nie pełna biblioteka: przycisk, pole, kontener, stos i karta mają status Experimental. Przed produkcją konieczne są pełne testy dostępności, interakcji i przegląd praw do zasobów. Szczegóły: [audyt](docs/audit/repository-audit.md), [QA](docs/qa/status.md), [roadmapa](ROADMAP.md), [zasady](DESIGN.md).

Odtworzone lokalnie podglądy materiałów historycznych są dostępne przez `/apps/legacy/` i z dokumentacji. Generuje je `npm run build`; oryginały pozostają bez zmian. Lista 10 brakujących zasobów znajduje się w [audycie](docs/audit/missing-assets.md).

Dwa przykłady bez backendu: `examples/form/` (walidacja i podsumowanie) oraz `examples/knowledge-base/` (układ treści demonstracyjnych). Są eksperymentalne i nie stanowią gotowej aplikacji. Tokeny eksportowane są również jako `tokens.ts` i `tokens.d.ts`; CSS zawiera wartości rozwinięte, dlatego zmiany tokenu semantycznego nie propagują się automatycznie do tokenów komponentów.

Podgląd wariantów i motywów jest w `examples/variants/`, a opis w [docs/warianty.md](docs/warianty.md). Motyw ciemny (`data-theme="dark"`) składa się z istniejących barw prymitywnych i nie jest domyślny. Eksport do Figmy wymaga dalszej pracy.
