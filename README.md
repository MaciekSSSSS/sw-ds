# Sędzia Wanda Design System

Wersja 0.1.0 — eksperymentalne fundamenty systemu niezależnego od backendu. Repozytorium zawiera historyczne materiały w `sedzia-wanda-ux_handoff/` i oryginalne archiwa w `archives/`.

## Uruchomienie

Wymagane: Node.js 20+ i Python 3. Uruchom `npm run qa`, a następnie `npm run dev`. Dokumentacja: `http://localhost:3000/apps/docs/`. Bez instalowania zależności.

Źródłem tokenów jest `packages/tokens/source.json`; `npm run build` generuje JSON i CSS. Style w `packages/styles/index.css` używają prefiksu `sw-`. Własności na `:root` stanowią celowy wyjątek.

To początek, nie pełna biblioteka: przycisk, pole, kontener, stos i karta mają status Experimental. Przed produkcją konieczne są pełne testy dostępności, interakcji i przegląd praw do zasobów. Szczegóły: [audyt](docs/audit/repository-audit.md), [QA](docs/qa/status.md), [roadmapa](ROADMAP.md), [zasady](DESIGN.md).

Odtworzone lokalnie podglądy materiałów historycznych są dostępne przez `/apps/legacy/` i z dokumentacji. Generuje je `npm run build`; oryginały pozostają bez zmian. Lista 10 brakujących zasobów znajduje się w [audycie](docs/audit/missing-assets.md).
