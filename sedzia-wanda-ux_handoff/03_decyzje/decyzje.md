# Decyzje

Najpierw decyzje już podjęte w tej sesji, potem otwarte. Oceny kierunków to ocena ekspercka jednej osoby (dokumenty, benchmark, testy w przeglądarce), nie wyniki badań z użytkownikami.

## Podjęte

| Decyzja | Dlaczego | Gdzie w paczce |
|---|---|---|
| Rekomendacja: hybryda kierunków. B na wejściu (popiersie, powitanie, claim), A w rozmowie (otwarta typografia, wąska kolumna, awatar raz na turę), C po odpowiedzi (karta kroku, pytania z przyciskami) | Każdy kierunek wygrywa w innym momencie rozmowy. Wynik ważony: hybryda 4,15; C 3,80; B 3,65; A 3,50 | Raport, sekcja „Ocena i rekomendacja”; makiety `r-*.html` |
| Hipoteza autora briefu broni się z jedną korektą: ciepło na wejściu z B, ale w skali A. Pełna ilustracja w „O Wandzie” | Pełna postać na starcie konkuruje z polem pytania | Raport, rekomendacja |
| W wątku tylko awatar Wandy; w trybie bezpieczeństwa brak postaci | W kryzysie liczy się treść i kontakt | `DESIGN.md`; DS sekcja „Postać Wandy”, komponent `AwatarWandy` |
| Widok nie podąża za strumieniem: pytanie przewija się do góry, przewijanie przez użytkownika nigdy nie jest nadpisywane | Odpowiedzi są długie; czytanie od początku zmniejsza stres | Raport „Zasady czatu”; `DESIGN.md` sekcja 5 |
| Szkic pozostaje do potwierdzenia wysłania przez serwer; zatrzymanie to zmiana stanu (AbortController + anulowanie po stronie serwera); ponowienie nie dubluje wiadomości | Utrata wpisanego tekstu w stresie jest kosztowna | `DESIGN.md` sekcja 5 |
| Linki w odpowiedzi tylko z metadanych korpusu, HTML z modelu przez sanitizer | Bezpieczeństwo i wiarygodność źródeł | `DESIGN.md` sekcja 5 |
| Stack: React + TS + Vite, Motion (LazyMotion), Radix UI, Sonner, Lucide, parser SSE na fetch, idb-keyval, MSW, Playwright + axe; Rive później | Lekki, łatwy ruch, dostępne prymitywy | Raport „Stack” |
| Ruch: tylko `transform` i `opacity`, krzywe i czasy jako tokeny, każda animacja przerywalna, `prefers-reduced-motion` | Ruch tłumaczy zmianę, nie zdobi | `DESIGN.md` sekcja 3; DS `tokens.json` (duration, easing), sekcja „Ruch” |
| Dekoracje tylko na landing page, w pustych stanach i arkuszu informacyjnym | Wątek rozmowy ma być spokojny | `decor/`, DS grupa Dekoracje |
| Awatar czatu: `wanda-a-awatar` | Najlepiej czytelny z istniejących kadrów | `wanda/`, DS |
| Odbicia lustrzane postaci tylko do szkiców | Przenoszą siwe pasmo i broszkę na złą stronę | DS „Postać Wandy” |
| Generowanie nowych póz obrazem AI porzucone (decyzja użytkownika: „Dobra, too olej generowanie obrazów”); host Hugging Face usunięty z sieci środowiska | Brak lokalnej generacji, decyzja użytkownika | `01_zlecenia/` wiadomości 9–11 |
| Brief dla ilustratora jako element design systemu (sekcja + komponent `BriefIlustratora` + `MapaPoz` + `SiatkaKadrow`), nie osobny dokument | Decyzja użytkownika: „Ma być elelmentem DS” | `ds/project/2-brief-ilustrator.md`, `components/` |
| Osobny design system „Sędzia Wanda”, nie dopisywanie do firmowego „EDISONDA Design System” | Inna marka, tamten system widzi cała organizacja | DS |
| Dekoracje w DS jako statyczne WebP | Magazyn assetów usuwa z SVG style i osadzone obrazy (19 i 20 traciły postać) | `ds/decor-webp/`; animowane SVG w `decor/` |
| Pozy w briefie zgodne z `design-principles.md`: bez biurka i stosu dokumentów, „z kartką” zamiast „przy stole z dokumentami”, pełna postać warunkowo | Zasady wymieniają twarz, popiersie, półpostać | DS „Brief dla ilustratora” |

## Otwarte: produkt (13 z raportu, sekcja „Otwarte decyzje”)

| Decyzja | Opcje | Rekomendacja | Kto |
|---|---|---|---|
| Kierunek | A, B, C, hybryda | Hybryda, potwierdzona w rundzie 1 testów | Zespół produktu |
| Bramka 18+ | Brak, deklaracja w arkuszu, twarda bramka | Deklaracja w arkuszu + reakcja w rozmowie; bramka tylko na wniosek prawniczki | Legal |
| Tryb bez zapisu historii | Brak, przełącznik, domyślnie bez zapisu | Przełącznik w v1.1 | Produkt, legal |
| Numery pomocowe | Lista kontaktów dla dorosłych i młodzieży | Lista z datą weryfikacji przed pilotażem | Merytoryka, compliance |
| Szybkie wyjście | Tylko w kryzysie, zawsze w menu | W kryzysie w nagłówku, zawsze w menu | UX, psycholog |
| Dymek użytkownika | Koral (DS), jasny dymek | Jasny dymek #EFE0D6 | Grafik, UX |
| Rozmiar treści | 16 px (DS), 17 px | 17 px w odpowiedziach | UX |
| Paleta | Śliwka (DS), granat (prezentacja HTS) | Śliwka we wszystkich kanałach | Zespół marki |
| Ilustracja z dzieckiem | Zostawić, zastąpić | Zastąpić sceną z młodą dorosłą osobą | Grafik |
| Formy płciowe | Neutralne, pytanie o formę zwracania się | Neutralne w MVP; pytanie rozważyć później | Treści |
| Limit pytań | Brak, dzienny, na rozmowę | Zależy od kosztów API; komunikat zaprojektowany | Tech |
| Etapy w statusie | Ogólny „Wanda pisze”, prawdziwe etapy z SSE | Prawdziwe etapy, tylko gdy backend je zwraca | Tech |
| Tryb ciemny czatu | Brak w MVP, zgodny z systemem | Po MVP; tokeny semantyczne już teraz | UX, tech |

## Otwarte: nowe pozy Wandy (z briefu dla ilustratora)

1. Czy dopuszczamy pełną postać (poza 10)? `design-principles.md` wymienia twarz, popiersie, półpostać.
2. Czy przerysować pozy A i B w nowej rozdzielczości?
3. Zakres praw do ilustracji, druk, partnerzy: do ustalenia z prawnikiem projektu.
4. Tryb bezpieczeństwa bez postaci: potwierdzić.
5. Czy pozy 02–05 przygotować pod animację (Rive) już teraz?
6. Kto zatwierdza wygląd i mimikę (właściciel persony, zespół merytoryczny)?

## Otwarte: porządki

- Usunąć pusty dokument „Brief dla ilustratora: nowe pozy Wandy” (https://claude.ai/artifact/KYkRBB4BT6d45JKDAewYeq)? Czeka na zgodę użytkownika.
- Czy materiały UX mają trafić do osobnego repo (prompt w `04_kolejne_kroki/`), a później PR-em do `sedzia-wanda`?
