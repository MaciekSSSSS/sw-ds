# Postać Wandy

Karta postaci: jak Wanda wygląda, jak ją rysujemy i gdzie wolno jej się pojawić. Opis wyglądu to obserwacja istniejących ilustracji (pozy A, B i kadr C w grupie assetów Wanda). Reguły użycia pochodzą z `design-principles.md` 1.2 i analizy UX czatu.

## Kim jest na ekranie

Mądra, dojrzała osoba, która tłumaczy prawo spokojnie i po ludzku. Bliżej jej do mediatorki, bibliotekarki i nauczycielki niż do urzędniczki. Jest obecna, nie wykonuje czynności urzędowych. Wygląda jak narratorka z książki albo towarzyszka z aplikacji dobrostanowej, nie jak maskotka-logo.

## Wygląd (obserwacja istniejących póz)

| Element | Opis |
|---|---|
| Wiek, sylwetka | Dojrzała kobieta, na oko 45–55 lat (do potwierdzenia). Szczupła, wyprostowana, spokojna postawa. |
| Głowa i twarz | Lekko powiększona głowa względem realistycznych proporcji. Duże ciemnobrązowe oczy, wyraźne ciemne brwi, delikatne rumieńce, ciepła jasna karnacja. Uśmiech zamknięty albo lekko otwarty, nigdy szeroki. |
| Włosy | Bujne, kręcone, prawie czarne, do linii szczęki. **Siwe pasmo** nad prawą skronią postaci (po lewej stronie z perspektywy widza), zaczesane do tyłu. |
| Biżuteria | Perłowe kolczyki-sztyfty. **Owalna broszka z ametystem** w złotej oprawie, centralnie pod stójką. |
| Bluzka | Kremowa, wiktoriańska: wysoka stójka z koronkową falbanką, pionowe zakładki, drobne guziczki. |
| Żakiet | Dopasowany, śliwkowy, z widoczną fakturą wełny. Wyłogi, przeszycia konturowe w kolorze miedzi, guziki śliwkowe z miedzianym połyskiem. |
| Dół | Śliwkowa spódnica z paskiem. Istniejące pozy są ucięte na wysokości ud: **nóg, butów i dolnej części spódnicy nie ma w żadnej ilustracji.** |
| Rekwizyty | Poza A: śliwkowa książka z symbolem wagi. Poza B: brak, otwarte dłonie. |

## Styl rysunku

- Kredka i ołówek kolorowy, widoczne kreskowanie, faktura papieru w plamach koloru.
- Cienki, ciemnośliwkowy kontur (`ill-plum-deep` #2E1530) o zmiennej grubości.
- Paleta `ill-*` z tokenów: śliwki na ubraniu, kremy na bluzce, brzoskwinia na karnacji, koral na akcentach.
- Miękkie światło z góry, bez ostrych cieni rzucanych i bez gradientów cyfrowych.
- Postać wycięta jak naklejka: przezroczyste tło, opcjonalna obwódka `ill-rim` #FBF7EE o szerokości ok. 1,5% wysokości postaci (ok. 18–22 px przy 1400 px).
- Bez tekstu w ilustracji.

## Istniejące pozy

| Plik | Co to jest | Gdzie używać |
|---|---|---|
| `wanda-a-stojaca` | Półpostać, książka pod ręką, otwarta dłoń w stronę widza | Ekran startowy, landing, arkusz „O Wandzie” |
| `wanda-a-popiersie`, `-glowa` | Kadry z pozy A | Puste stany, nagłówek arkusza |
| `wanda-a-awatar` | Kadr 1:1 głowy z pozy A | **Zalecany awatar czatu** |
| `wanda-b-rozmowa` | Półpostać w 3/4, obie dłonie w geście tłumaczenia | Sekcja „Jak to działa”, onboarding |
| `wanda-b-popiersie`, `-glowa`, `-awatar` | Kadry z pozy B | Zapas, awatar alternatywny |
| `*-naklejka` | Wersje z obwódką | Landing, materiały drukowane |
| `*-lustro` | Odbicie lustrzane | Tylko szkice układu. Odbicie przenosi siwe pasmo i broszkę na złą stronę, więc nie trafia do produkcji. |
| `*-sylwetka` | Jednolita sylwetka | Maski, placeholdery, animacja wejścia |
| `wanda-c-sedzia-kadr` | Okrągły kadr ze sceny sądowej | Wyłącznie „O Wandzie” (kontekst historyczny) |

## Gdzie Wanda się pojawia

| Miejsce | Forma | Uwagi |
|---|---|---|
| Wątek rozmowy | Tylko awatar 32–40 px | Pełna postać w wątku konkuruje z treścią. |
| Ekran startowy | Półpostać lub popiersie | Obecna, ale nie centralna. Nagłówek mówi o pomocy, nie o biografii. |
| Puste stany, błędy łagodne | Popiersie | Jedna poza na ekran. |
| Arkusz „O Wandzie”, landing | Półpostać, scena | Tu dopuszczalny kontekst historyczny. |
| Tryb bezpieczeństwa | **Bez postaci** | Decyzja z kierunku UX: w kryzysie liczy się treść i kontakt, nie postać. |

## Zasady obowiązkowe

- Bez aureoli, bez podpisu nad głową w formie „świętego portretu”.
- Bez biurka, gabinetu, sali sądowej i togi jako motywu głównego (wyjątek: kadr C w „O Wandzie”).
- Bez stosu dokumentów jako rekwizytu tożsamości. Jedna kartka jest w porządku.
- Wanda w kontekście, nie jako wyizolowany portret do zawieszenia.
- Ilustracje empatyczne, nie kreskówkowe. Kolor i kształt mają uspokajać, nie bawić.
- Problem użytkownika jest wizualnie ważniejszy niż postać.
