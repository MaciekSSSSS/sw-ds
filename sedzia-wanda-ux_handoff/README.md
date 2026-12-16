# Sędzia Wanda: czat, analiza UX i kierunek wizualny (paczka przekazania)

Sędzia Wanda to asystentka AI, która uczy osoby dorosłe (18+), zwykle młode, o alimentach. Obietnica marki: „Jesteś wśród przyjaciół.” Ta paczka zawiera wynik jednej sesji pracy projektowej: pogłębioną analizę UX czatu, trzy kierunki wizualne z makietami, rekomendację (hybryda), anatomię odpowiedzi, komponenty, stany, zasady ruchu, teksty UI, plan MVP i testów, DESIGN.md dla agentów kodujących, zasady działania czatu (design i frontend), 20 dekoracji, postać Wandy wyciętą z tła w kilku kadrach oraz design system z briefem dla ilustratora na nowe pozy.

Paczka ma być zrozumiała bez rozmowy, w której powstała. Zacznij od tego pliku, potem `00_kontekst.md`.

## Części ZIP

Paczka jest podzielona na 4 pliki ZIP po maks. 10 MB. Wszystkie mają ten sam folder główny `sedzia-wanda-ux_handoff/`. **Wypakuj wszystkie części do jednego miejsca**, wtedy raport i makiety działają ze ścieżkami względnymi.

| Część | Zawartość | Do czego wystarczy sama |
|---|---|---|
| 1 `czesc1_raport_ds_dokumenty` | Ten README, kontekst, zlecenia, decyzje, kolejne kroki, raport HTML, DESIGN.md, makiety, design system, skrypty | Czytanie wszystkiego poza obrazami postaci i dekoracji |
| 2 `czesc2_dekoracje` | `wanda-ux/decor/` (20 SVG, PNG, galeria) | Praca nad dekoracjami |
| 3 `czesc3_wanda_poza_A` | PNG pozy A (z książką) | Ilustrator, grafika |
| 4 `czesc4_wanda_poza_B_webp_narzedzia` | PNG pozy B, kadr C, wszystkie WebP, narzędzia do wycinania | Ilustrator, frontend (WebP) |

Każda część ma własny `README_CZESC_N.md` z listą plików.

## Mapa paczki

| Ścieżka | Co tam jest |
|---|---|
| `00_kontekst.md` | Kto, co, po co; źródła; narzędzia; ograniczenia briefu |
| `01_zlecenia/zlecenia_dokladnie.md` | Wszystkie zlecenia użytkownika dosłownie, w kolejności (w tym pełny brief wyjściowy) |
| `02_stan_obecny/wanda-ux/index.html` | **Raport główny** (otwórz w przeglądarce): 13 produktów briefu i dodatki, z osadzonymi makietami |
| `02_stan_obecny/wanda-ux/DESIGN.md` | Reguły UI dla ludzi i agentów kodujących: tożsamość, tokeny, ruch, rozmowa, zachowanie czatu, dziennik korekt, weryfikacja |
| `02_stan_obecny/wanda-ux/benchmark.md` / `.html` | Benchmark produktów z oznaczeniem, czego nie udało się sprawdzić bezpośrednio |
| `02_stan_obecny/wanda-ux/audyt-makieta.html` | Kopia makiety z repo, która była audytowana |
| `02_stan_obecny/wanda-ux/design-md.html` | DESIGN.md w wersji HTML |
| `02_stan_obecny/wanda-ux/mockups/` | 14 ekranów: kierunki A, B, C (start, rozmowa, odpowiedź) i rekomendacja R (start, rozmowa, odpowiedź, kryzys, stany) + `m.css`, `m.js`, fonty, wycinki |
| `02_stan_obecny/wanda-ux/decor/` | 20 dekoracji SVG (11–20 animowane), PNG @2x, galeria `index.html` |
| `02_stan_obecny/wanda-ux/wanda/` | 15 PNG postaci (pozy A i B w kadrach, kadr C), `webp/`, `narzedzia/` |
| `02_stan_obecny/wanda-ux/ds/project/` | Design system w plikach: README (brand book), `tokens.json`, sekcje „Postać Wandy”, „Brief dla ilustratora”, „Ruch”, komponenty z podglądami, fonty, opisy grup assetów, indeks |
| `02_stan_obecny/wanda-ux/ds/decor-webp/` | Statyczne WebP dekoracji (wersja wgrana do design systemu) |
| `02_stan_obecny/wanda-ux/ds/asset-ids.json` | Mapowanie plików na identyfikatory assetów w opublikowanym design systemie |
| `02_stan_obecny/skrypty/` | Skrypty, którymi powstały wycinki postaci, dekoracje i podglądy |
| `03_decyzje/decyzje.md` | Decyzje podjęte (i dlaczego) oraz decyzje otwarte, osobno |
| `04_kolejne_kroki/` | Prompt do założenia repo na GitHubie, szkic promptu dla następnej sesji, kroki dla ilustratora |

## Stan

**Zakończone.** Oddane zostało wszystko, o co prosiły zlecenia z `01_zlecenia/`. Kod aplikacji nie był implementowany, a repo produktu `MaciekSSSSS/sedzia-wanda` pozostało niezmienione, zgodnie z briefem.

Opublikowane strony (prywatne, widzi je tylko właściciel konta, dopóki sam ich nie udostępni):
- Raport: „Czat Sędzi Wandy: kierunek UX”, https://claude.ai/artifact/PBQL4GjR3UXV5tqbYMGEtA (to samo co `index.html` w paczce).
- Design system: „Sędzia Wanda Design System”, https://claude.ai/artifact/RUo4xKXhEbweH7VWGsX5Lw (to samo co `ds/project/` w paczce).
- Pusty dokument „Brief dla ilustratora: nowe pozy Wandy”, https://claude.ai/artifact/KYkRBB4BT6d45JKDAewYeq. Został po zmianie decyzji (brief trafił do design systemu). Do usunięcia, czeka na zgodę.

## Najważniejsze decyzje (szczegóły w `03_decyzje/decyzje.md`)

- Rekomendacja: **hybryda kierunków** (B na wejściu, A w rozmowie, C po odpowiedzi), wynik 4,15 w ocenie eksperckiej. To nie są wyniki badań.
- W wątku rozmowy Wanda występuje tylko jako awatar. W trybie bezpieczeństwa nie ma postaci.
- Widok nie podąża za strumieniem odpowiedzi: pytanie przewija się do góry, a użytkownik czyta od początku. To świadome odejście od wzorca „przyklejony do dołu”.
- Stack: React + TypeScript + Vite, Motion (LazyMotion), Radix, animujemy tylko `transform` i `opacity`.
- Generowanie nowych póz obrazem AI porzucone na prośbę użytkownika. Nowe pozy zamawiamy u ilustratora według briefu w design systemie.

## Otwarte (wymagają decyzji ludzi)

13 decyzji produktowych z raportu (kierunek, bramka 18+, tryb bez historii, numery pomocowe, szybkie wyjście, kolor dymka, 17 px, paleta, ilustracja z dzieckiem, formy płciowe, limit pytań, etapy w statusie, tryb ciemny) i 6 decyzji z briefu dla ilustratora. Pełna lista z rekomendacjami: `03_decyzje/decyzje.md`.

## Czego paczka NIE zawiera

- Repozytorium produktu `sedzia-wanda` (zip wgrany do sesji). Raport cytuje z niego `docs/brand/*` i `design-system/*`. Paczka zawiera tylko wybrane assety z niego (logo, ikony, sceny), wgrane do design systemu.
- Pliku `Sędzia Wanda - Landing Page (3).html` ani 7 wyciągniętych z niego obrazów źródłowych (ok. 13 MB). Wycinki postaci i dekoracje z nich powstały i są w paczce; skrypt `skrypty/extract.py` odtwarza wyciąganie.
- Artykułów, których sesja nie mogła otworzyć (zablokowane w sieci: medium.com, nngroup.com, smashingmagazine.com). Wnioski z nich są oparte na fragmentach z wyszukiwarki i tak opisane w raporcie.
- Wyników badań z użytkownikami. Nie było ich; raport zawiera plan testów.
- Numerów pomocowych, podstaw prawnych i gwarancji prywatności. Brief zabraniał ich wymyślania; w makietach są miejsca do uzupełnienia przez merytorykę.
- Dostępu do opublikowanych stron dla innych osób. Właściciel musi je udostępnić sam.
