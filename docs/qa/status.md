# Status QA

Zakres jest wstępny. Testy Node sprawdzają dwa kontrasty i rozwiązywanie odwołań tokenów. Chromium: sprawdzono 10 szerokości 320–1920 px, brak poziomego przewijania i błędów HTTP lub JavaScript w trakcie ładowania; obejrzano zrzut przy 1440 px. Nie wykonano pełnego QA interakcji, regresji wizualnej, axe, czytników ekranu, przeglądarek Firefox i WebKit, fizycznych urządzeń, wydajności ani czystego klonu. Braki te blokują deklarację produkcyjnej gotowości i zgodności WCAG. CI jest przygotowane, ale jego wykonanie na GitHubie należy sprawdzić po wysłaniu gałęzi.

Historyczne podglądy: pięć wygenerowanych stron przetestowano w Chromium przy 320 i 1440 px; brak uszkodzonych obrazów, błędów ładowania i poziomego przewijania. Błąd przewijania w briefie ilustratora poprawiono i sprawdzono ponownie. Nie są to testy dostępności ani kompletne testy wizualne.

Formularz i baza wiedzy: uruchomiono 11 testów Playwright w Chromium, w tym 8 kontroli układu przy 320, 390, 768 i 1440 px, 2 automatyczne skany axe oraz test walidacji, fokusu, edycji i bezpiecznego wyświetlenia tekstu. Skany nie wykazały naruszeń w testowanych stanach; nie jest to potwierdzenie zgodności WCAG. Brak ręcznych testów czytników ekranu oraz testów Firefox i WebKit.
