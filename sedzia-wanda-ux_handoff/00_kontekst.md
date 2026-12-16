# Kontekst

## Produkt

Sędzia Wanda: asystentka AI do edukacji prawnej o alimentach dla osób 18+. Postać inspirowana Wandą Grabińską, pierwszą kobietą-sędzią w Polsce (rys biograficzny to inspiracja, nie faktografia). Wanda jest przewodniczką, nie bohaterką ekranu. Użytkownik jest zwykle w stresie, wstydzi się sytuacji i nie zna języka prawa.

## Zlecenie

Pełny brief wyjściowy jest dosłownie w `01_zlecenia/zlecenia_dokladnie.md` (wiadomość 1). Skrót:
- pogłębiona analiza UX i kierunek wizualny czatu, 13 produktów: benchmark, audyt makiety, mapa doświadczenia, 3 kierunki z makietami, rekomendacja z macierzą ocen, anatomia odpowiedzi, katalog komponentów z oceną GenUI, tabela stanów, zasady ruchu, teksty UI, MVP i kolejne iteracje, plan testu, otwarte decyzje;
- analiza pierwszych 10 sekund, mobile first, prywatność, zaufanie, bezpieczeństwo, osobno zaprojektowany tryb kryzysowy, 9 scenariuszy, WCAG 2.2 AA;
- hipoteza autora: ciepło i obecność Wandy na wejściu, minimalizm w rozmowie, interaktywne prowadzenie po odpowiedzi.

Dodane w trakcie (wiadomości 2–14): lekki stack z łatwą animacją, design system dla wszystkich assetów, „kodyfikacja gustu” i DESIGN.md, zasady Motion Engineering, 20 dekoracji z grafik Landing Page 3, research zasad działania dobrego czatu, PNG Wandy bez tła w różnych kadrach, brief dla ilustratora jako element design systemu, ta paczka.

## Ograniczenia z briefu (dosłownie)

- „Na tym etapie nie implementuj aplikacji i nie zmieniaj repozytorium.”
- „Tryb kryzysowy wymaga osobnego projektu. Nie wymyślaj numerów pomocowych, podstaw prawnych ani gwarancji prywatności.”
- „Oddziel obserwacje od własnych hipotez. Zaznacz, których produktów nie udało się bezpośrednio sprawdzić.”
- „Ocena ekspercka powinna być wyraźnie oddzielona od wyników rzeczywistych badań użytkowników.”

## Styl pisania

Według `docs/brand/pisz-jak-maciej.md` z repo: bez długiej pauzy w zdaniach (półpauza tylko w zakresach), formy neutralne płciowo, prosty polski, bez tików czatbotowych.

## Źródła użyte w pracy

- Repo `sedzia-wanda` (zip): `docs/brand/` (design-principles 1.2, persona-wanda 1.1, conversation-design, design-system, design-system-assets-plan, writing-standards, pisz-jak-maciej), `design-system/` (tokens.json 1.0, tokens.css, logo, ikony, ilustracje, fonty), `docs/chat-concept/chat-mockup-animacje.html` (audytowana makieta).
- Plik `Sędzia Wanda - Landing Page (3).html`: 7 obrazów (logo, 3 ikony, 3 ilustracje), z których wycięto postać i zbudowano dekoracje.
- Research w sieci: benchmark produktów (GOV.UK Chat, mObywatel, A2J Author, NotebookLM i inne; szczegóły i to, czego nie sprawdzono, w `benchmark.md`), zasady czatu dla designu i frontendu (źródła w raporcie, sekcja „Zasady czatu”).

## Narzędzia

- Raport i makiety: statyczny HTML/CSS/JS, bez builda. Otwórz `02_stan_obecny/wanda-ux/index.html` w przeglądarce (najlepiej przez lokalny serwer, np. `python3 -m http.server`, bo raport osadza makiety w iframe).
- Wycinanie postaci: Python (numpy, scipy, opencv-python-headless, Pillow). Narzędzia z opisem użycia w `wanda/narzedzia/`.
- Dekoracje: generowane skryptem `skrypty/gen_decor.py`, galeria `skrypty/gen_gallery.py`.
- Podglądy i eksport PNG/WebP: Playwright + Chromium (`skrypty/render.js`, `skrypty/shot.js`).
- Design system: typ artefaktu „Design System” na claude.ai, pliki w `ds/project/`.

## Paleta i tokeny w skrócie

`canvas` #F4EFE6, `surface` #FCFAF6, `structure` #3D2B3E, `text-secondary` #6B5A6C, `warm-text` #A84330 (tekst i akcja), `warm` #C9614B (tylko grafika), `crisis` #3E6B63 (tylko aktywny tryb bezpieczeństwa). Propozycje: `bubble-user` #EFE0D6, `surface-warm` #F7E6DF. Krój: Source Sans 3. Pełna lista: `ds/project/tokens.json`.
