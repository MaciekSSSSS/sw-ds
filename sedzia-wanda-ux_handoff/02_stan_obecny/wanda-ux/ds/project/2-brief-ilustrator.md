# Brief dla ilustratora: nowe pozy Wandy

Zamówienie na 10 nowych póz Wandy w stylu istniejących ilustracji. Brief jest częścią design systemu: wygląd postaci opisuje sekcja „Postać Wandy”, kadry pokazuje komponent `SiatkaKadrow`, miejsca docelowe pokazuje komponent `MapaPoz`, referencje leżą w grupie assetów Wanda.

## Po co nowe pozy

Mamy dwie pozy (A z książką, B w geście tłumaczenia) i kadry z nich. To wystarcza na ekran startowy i awatar, ale nie pokrywa reszty produktu: pustych stanów, arkusza o granicach, prowadzenia krok po kroku i landing page. Do tego istniejące pliki mają ok. 1400 px wysokości i są ucięte na wysokości ud, więc nie nadają się do druku ani do kadrów szerszych niż półpostać. Odbicia lustrzane nie rozwiązują problemu kierunku, bo przenoszą siwe pasmo i broszkę na złą stronę.

## Kim jest Wanda (w skrócie dla ilustratora)

Mądra, dojrzała przewodniczka, która tłumaczy prawo spokojnie i po ludzku. Rozmawia z osobami dorosłymi (18+), które są zwykle w stresie, wstydzą się sytuacji i nie znają języka prawa. Ma ich uspokoić, nie rozbawić i nie onieśmielić. Bliżej jej do mediatorki i nauczycielki niż do sędzi na sali rozpraw. Pełny opis wyglądu: sekcja „Postać Wandy”.

## Styl, którego się trzymamy

- Kredka i ołówek kolorowy, widoczne kreskowanie, faktura papieru.
- Cienki ciemnośliwkowy kontur o zmiennej grubości (`ill-plum-deep` #2E1530).
- Paleta z tokenów `ill-*`: #4B2449, #6A3C66, #2E1530 (żakiet, kontur), #EBDCC3, #F5E8DA (bluzka, papier), #F3D6C4 (karnacja), #D8603F, #E8805F (akcenty, rumieńce), #FBF7EE (obwódka naklejki).
- Proporcje, rysunek twarzy, grubość linii i gęstość kreskowania jak w pozach A i B przy tej samej skali.
- Przezroczyste tło, bez sceny, bez cienia rzucanego, bez tekstu.
- Strój i fryzura stałe w każdej pozie. Nie modernizujemy postaci.

**Referencje:** `wanda-a-stojaca`, `wanda-b-rozmowa`, `wanda-a-glowa`, `wanda-b-glowa`, `wanda-a-awatar` (grupa Wanda). Kadr `wanda-c-sedzia-kadr` pokazuje twarz w innym ujęciu, ale jego scena i strój sędziowski nie są wzorem.

## Lista póz

Priorytet P1 to pierwsza dostawa, P2 druga, P3 po decyzjach z sekcji „Otwarte decyzje”. Przypisanie póz do miejsc to ocena ekspercka, nie wynik badań z użytkownikami.

| Nr | Poza | Kadr | Gest i mimika | Gdzie trafi | Priorytet |
|---|---|---|---|---|---|
| 01 | Arkusz postaci | Głowa i popiersie | Głowa: przód, 3/4 w prawo, 3/4 w lewo, profil. Pięć wyrazów twarzy w 3/4: neutralny, ciepły uśmiech, uważne słuchanie, skupienie, spokojna powaga. | Wzorzec dla wszystkich kolejnych póz i dla animacji | P1 |
| 02 | Awatar do małych rozmiarów | Awatar 1:1 | Głowa i ramiona w 3/4, wzrok lekko w prawo (w stronę tekstu wiadomości). Uproszczone kreskowanie, nieco grubszy kontur, czytelny w 32 px. | Wątek rozmowy, wskaźnik „Wanda pisze”, favicon czatu | P1 |
| 03 | Powitanie | Półpostać | Jedna dłoń lekko uniesiona na wysokości ramienia, wnętrzem do widza (nie machanie). Druga swobodnie lub z książką z pozy A. Ciepły uśmiech, wzrok na widza. | Ekran startowy, landing (hero) | P1 |
| 04 | Słucha | Popiersie | Głowa lekko przechylona, dłonie złożone na wysokości piersi albo jedna dłoń przy brodzie. Uważne spojrzenie, lekki uśmiech. | Pusty stan „Napisz, co się stało”, onboarding | P1 |
| 05 | Wskazuje treść | Półpostać | Otwarta dłoń (nie palec) w stronę treści obok, wzrok na widza. **Dwie wersje: w prawo i w lewo, każda narysowana osobno.** | Karty „Od czego zacząć”, landing, zaproszenie do rozmowy | P1 |
| 06 | Spokojna powaga | Popiersie | Dłonie złożone, mina życzliwa bez uśmiechu, spojrzenie prosto. Postawa otwarta, nie zamknięta. | Arkusz „Czego Wanda nie zrobi”, prywatność, „Tu warto iść do prawnika”. **Nie tryb bezpieczeństwa.** | P1 |
| 07 | Z kartką | Półpostać | Jedna kartka lub krótka lista, trzymana lekko. Zerka na kartkę albo pokazuje ją widzowi. Bez stosu dokumentów. | „Co przygotować”, lista dokumentów, podsumowanie rozmowy | P2 |
| 08 | Prowadzi | Półpostać | Ciało w 3/4 zwrócone w prawo (kierunek czytania), dłoń zapraszająco w bok („tędy”), wzrok przez ramię na widza. | Prowadzenie krok po kroku, ścieżka kroków (dekoracja 14) | P2 |
| 09 | Sprawdza w źródłach | Popiersie | Otwarta książka z pozy A, wzrok w książce, lekkie skupienie, bez zmarszczonych brwi. | Strona „Skąd Wanda wie”, pusty stan wyszukiwania | P3 |
| 10 | Pełna postać | Cała postać | Stoi swobodnie, ciężar na jednej nodze, dłonie jak w pozie B. Wymaga dorysowania nóg, butów i dołu spódnicy w stylu epoki. | Landing, materiały drukowane, plakat | P3, warunkowo |

### Teksty alternatywne

Na ekranie startowym i w pustych stanach ilustracja stoi obok tekstu, który mówi to samo, więc dostaje `alt=""`. Tekst alternatywny potrzebny jest tam, gdzie postać niesie treść (landing, „O Wandzie”, materiały):

- 03: „Wanda, ilustrowana przewodniczka, wita się lekko uniesioną dłonią.”
- 05: „Wanda wskazuje dłonią treść obok.”
- 06: „Wanda ze złożonymi dłońmi, spokojna i poważna.”
- 07: „Wanda trzyma kartkę z listą.”
- 08: „Wanda zaprasza gestem, żeby pójść dalej.”
- 10: „Wanda w całej postaci, w śliwkowym żakiecie i kremowej bluzce.”

## Czego nie rysujemy

- Toga, sala sądowa, biurko, gabinet, młotek, stos akt, aureola, podpis nad głową.
- Smutek, płacz, złość, przestrach, karcący palec wskazujący, ręce na biodrach, skrzyżowane ręce.
- Mrugnięcie, kciuk w górę, gest „brawo”, serduszka, konfetti, iskry wokół głowy. Wanda nie jest maskotką.
- Dzieci, rodzice i inne postaci. Produkt nie pokazuje stron konfliktu rodzinnego.
- Zmiany stroju, fryzury i kolorów, nowoczesne dodatki.
- Odbicia lustrzane podane jako nowa poza.
- Podobizna historycznej Wandy Grabińskiej. Postać jest inspiracją, nie portretem; nie odtwarzamy zdjęć archiwalnych.

## Co dostarczasz

| Element | Wymaganie |
|---|---|
| Pliki źródłowe | PSD z warstwami (lub Procreate z eksportem PSD). RGB, profil sRGB. |
| Rozdzielczość | Półpostać min. 3000 px wysokości, popiersie i głowa min. 2048 px boku. |
| Warstwy | Osobno: kontur, kolor, faktura i kreskowanie, rekwizyt, obwódka naklejki. Przy pozach 03, 05 i 08 dłoń z przedramieniem na osobnej warstwie (pod przyszłą animację). |
| Eksport | PNG z kanałem alfa, każda poza w dwóch wariantach: bez obwódki i z obwódką (`-naklejka`, ok. 1,5% wysokości postaci, kolor #FBF7EE). |
| Kadry | Według komponentu `SiatkaKadrow`: awatar 1:1, głowa 1:1, popiersie 1:1, półpostać 2:3. Ta sama linia oczu w tym samym typie kadru we wszystkich pozach. |
| Nazwy plików | `wanda-<nr>-<poza>-<kadr>[-naklejka].png`, ASCII bez polskich znaków, np. `wanda-05-wskazuje-prawo-polpostac-naklejka.png`. |
| Podgląd | Arkusz zbiorczy wszystkich póz na tle #F4EFE6 (PNG lub PDF). |

## Etapy i odbiory

1. **Start.** Dostajesz link do tego systemu, pliki PNG póz A i B oraz odpowiedzi na otwarte decyzje.
2. **Etap 1: szkice.** Arkusz postaci (01) i szkice ołówkowe póz 02–06. Odbiór: zgodność z kartą postaci, awatar sprawdzony w 32 px na makiecie czatu.
3. **Etap 2: kolor P1.** Pozy 01–06 w kolorze. Odbiór według listy kontrolnej poniżej.
4. **Etap 3: P2 i P3.** Szkice, potem kolor póz 07–10 (10 tylko po decyzji o pełnej postaci).
5. **Etap 4: eksport.** Kadry, warianty, nazwy. Sprawdzamy pliki w makietach: ekran startowy, pusty stan, arkusz, landing.

Odbierają: zespół projektowy i osoba odpowiedzialna za personę. Zgodność z rysem historycznym ocenia zespół merytoryczny (persona 1.1). Terminy, budżet i warunki licencji ustalamy przed startem; ten brief ich nie zakłada.

## Lista kontrolna odbioru

- [ ] Siwe pasmo nad prawą skronią postaci (po lewej z perspektywy widza).
- [ ] Owalna broszka z ametystem w złotej oprawie, centralnie pod stójką.
- [ ] Perłowe kolczyki, stójka z falbanką, pionowe zakładki bluzki.
- [ ] Śliwkowy żakiet z miedzianymi przeszyciami, guziki jak w pozach A i B.
- [ ] Proporcje głowy i twarzy zgodne z A i B (sprawdzone nakładką w tej samej skali).
- [ ] Kontur i kreskowanie tej samej grubości i gęstości co w referencjach.
- [ ] Kolory w obrębie palety `ill-*`.
- [ ] Dłonie naturalne, pięć palców, gest otwarty.
- [ ] Mina pasuje do miejsca z tabeli póz.
- [ ] Przezroczyste tło, brak tekstu, równa obwódka w wariancie `-naklejka`.
- [ ] Awatar (02) czytelny w 32 i 40 px na `canvas` i `surface`.
- [ ] Nic z listy „Czego nie rysujemy”.

## Otwarte decyzje

1. **Pełna postać.** `design-principles.md` wymienia twarz, popiersie i półpostać. Czy dopuszczamy całą postać na landing i w druku? Od tego zależy poza 10.
2. **Przerysowanie A i B.** Czy zamawiamy pozy A i B w nowej rozdzielczości, żeby cały zestaw miał jedną jakość?
3. **Prawa do ilustracji.** Zakres licencji, użycie w druku i u partnerów: do ustalenia z prawnikiem projektu.
4. **Tryb bezpieczeństwa.** Rekomendacja z kierunku UX: bez postaci. Do potwierdzenia przez zespół.
5. **Animacja.** Czy pozy 02–05 mają być przygotowane pod animację (Rive) już teraz, czy w kolejnej iteracji?
6. **Zatwierdzanie persony.** Kto ma ostatnie słowo w sprawie wyglądu i mimiki.

## Co sprawdzimy z użytkownikami

To hipotezy, nie wyniki badań: czytelność awatara 02 w 32 px, odbiór miny „spokojna powaga” (czy nie czyta się jako chłód), oraz czy postać na ekranie startowym nie odciąga uwagi od pola rozmowy. Plan testu jest w raporcie UX czatu.
