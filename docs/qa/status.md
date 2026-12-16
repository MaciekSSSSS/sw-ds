# Status QA

Zakres jest wstępny. Testy Node sprawdzają dwa kontrasty i rozwiązywanie odwołań tokenów. Chromium: sprawdzono 10 szerokości 320–1920 px, brak poziomego przewijania i błędów HTTP lub JavaScript w trakcie ładowania; obejrzano zrzut przy 1440 px. Nie wykonano pełnego QA interakcji, regresji wizualnej, axe, czytników ekranu, przeglądarek Firefox i WebKit, fizycznych urządzeń, wydajności ani czystego klonu. Braki te blokują deklarację produkcyjnej gotowości i zgodności WCAG. CI jest przygotowane, ale jego wykonanie na GitHubie należy sprawdzić po wysłaniu gałęzi.

Historyczne podglądy: pięć wygenerowanych stron przetestowano w Chromium przy 320 i 1440 px; brak uszkodzonych obrazów, błędów ładowania i poziomego przewijania. Błąd przewijania w briefie ilustratora poprawiono i sprawdzono ponownie. Nie są to testy dostępności ani kompletne testy wizualne.
