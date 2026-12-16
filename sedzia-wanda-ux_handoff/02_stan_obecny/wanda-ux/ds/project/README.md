# Sędzia Wanda Design System

Sędzia Wanda to asystentka AI, która tłumaczy alimenty osobom dorosłym (18+), zwykle młodym, często w stresie. Ten system zbiera w jednym miejscu to, z czego zbudowany jest produkt: tokeny, typografię, logo, postać Wandy, ilustracje, ikony i dekoracje. Zawiera też **brief dla ilustratora na nowe pozy Wandy** (sekcja „Brief dla ilustratora”).

> „Jesteś wśród przyjaciół.”

Wersja robocza 0.1, grudzień 2026. Źródła: katalog `design-system/` w repo (tokens.json 1.0, logo, ikony, fonty), `docs/brand/design-principles.md` 1.2, `docs/brand/persona-wanda.md` 1.1, `docs/brand/design-system.md`, analiza UX czatu (DESIGN.md 0.1) oraz postać wycięta z grafik pliku Landing Page 3. Wszystko oznaczone **(propozycja)** pochodzi z analizy UX i nie jest jeszcze przyjęte w repo.

## Jak korzystać z systemu

- **Sekcje:** „Postać Wandy” (karta postaci i zasady użycia istniejących póz), „Brief dla ilustratora” (nowe pozy do zamówienia), „Ruch”.
- **Komponenty:** `BriefIlustratora` (zamówienie na nowe pozy w jednym widoku), `AwatarWandy` (jedyna forma Wandy w wątku rozmowy), `MapaPoz` (co mamy, czego brakuje, gdzie to trafi), `SiatkaKadrow` (kadry, w których dostarczamy postać).
- **Assety:** grupy Wanda, Ilustracje, Logo, Ikony, Dekoracje. Każda grupa ma własny opis użycia.
- Kolory, typografia, odstępy, promienie i czasy ruchu bierz z tokenów (`var(--canvas)`, `var(--warm-text)`, `.answer`...). Wartość wpisana ręcznie w komponencie jest błędem.

## Charakter

- Wanda jest przewodniczką, nie bohaterką ekranu. Bohaterem jest problem użytkownika.
- Spokój aplikacji dobrostanowej, powaga instytucji, ciepło rozmowy.
- Płaskie powierzchnie, jeden krój, dużo powietrza. Głębia z kontrastu powierzchni, nie z cieni.
- Postać inspirowana Wandą Grabińską, pierwszą kobietą-sędzią w Polsce. Rys biograficzny jest inspiracją, nie faktografią. Zakres faktów do potwierdzenia z zespołem merytorycznym (persona 1.1).

## Głos i treść

| Robimy | Nie robimy |
|---|---|
| Najpierw obniżamy napięcie, potem dajemy prostą instrukcję. | Wykład z przepisów zanim padnie odpowiedź. |
| Odpowiedź wprost w pierwszym zdaniu: „Tak, możesz złożyć pozew samodzielnie.” | „Świetne pytanie!”, „Oczywiście!”, „Mam nadzieję, że to pomoże”. |
| Formy neutralne płciowo: „Napisz, co się stało”, „Czy to już za Tobą?” | „Zrobiłeś/zrobiłaś”, „drogi użytkowniku”. |
| Prosty polski, krótkie zdania, terminy prawne z wyjaśnieniem. | Żargon bez tłumaczenia, kumpelski luz odbierający wiarygodność. |
| Mówimy, czego nie wiemy i kiedy warto iść do prawnika. | Gwarancje wyniku, opowiadanie się po stronie rodzica. |

Zasady pisowni z `pisz-jak-maciej.md`: bez długiej pauzy w zdaniach, półpauza tylko w zakresach (2–3 lata). Claim „Jesteś wśród przyjaciół.” pojawia się raz, na ekranie startowym.

## Kolor

| Rola | Token | Kontrast | Zasada |
|---|---|---|---|
| Płótno | `canvas` #F4EFE6 | | Tło strony i wątku. |
| Powierzchnia | `surface` #FCFAF6 | | Karty, arkusze, dymek Wandy. |
| Tekst, struktura | `structure` #3D2B3E | 11,36:1 na płótnie | Domyślny kolor tekstu i ikon. |
| Tekst drugorzędny | `text-secondary` #6B5A6C | 5,55:1 | Metadane, podpisy. |
| Akcja, link | `warm-text` #A84330 | 5,22:1 na płótnie | Jedyny koral dopuszczony do tekstu. |
| Akcent dekoracyjny | `warm` #C9614B | 3,46:1 | Tylko grafika i elementy UI od 24 px. |
| Tryb bezpieczeństwa | `crisis` #3E6B63 | 5,78:1 z `on-crisis` | Wyłącznie aktywny tryb bezpieczeństwa. |
| Dymek użytkownika | `bubble-user` #EFE0D6 | 10,1:1 | (propozycja) |
| Aktywny krok | `surface-warm` #F7E6DF | 10,75:1 | (propozycja) |

- Najwyżej jeden akcent chromatyczny na komponent.
- Tokeny `ill-*` to paleta ilustracji. Służą ilustratorowi i dekoracjom, nigdy kolorom UI.
- Jeden motyw (jasny). Ciemny motyw nie jest planowany jako domyślny.

## Typografia

Jeden krój: **Source Sans 3**, self-hosted, wagi 400–700, latin i latin-ext (pełne polskie znaki). Bez zapytań do Google Fonts.

- Odpowiedź Wandy: styl `answer` 17/1.55, pierwsze zdanie `answer-lead` 19/600 (propozycja).
- Minimum 16 px dla treści i pól tekstowych, 13 px dla tekstów prawnych.
- Kolumna rozmowy: maks. 680 px (ok. 65–70 znaków).

## Kształt i głębia

- Promienie 6 / 8 / 16 / 20 / 24 px i pigułka. Koncentrycznie: wewnętrzny = zewnętrzny minus padding.
- Zero cieni pod kartami. Jedyny wyjątek: `scrim` pod arkuszem i dialogiem.
- Cele dotykowe min. 44 × 44 px, także dla ikon w pasku działań.
- Focus: 2 px `warm-text`, odsunięty o 2 px, na każdym elemencie interaktywnym.

## Ilustracja i ikonografia

- **Postać Wandy:** zasady w sekcji „Postać Wandy”. W wątku rozmowy tylko awatar (komponent `AwatarWandy`). Pełna postać na landing page, ekranie startowym, w pustych stanach i w arkuszu „O Wandzie”.
- **Nowe pozy:** zamawiamy według sekcji „Brief dla ilustratora”. Do czasu dostawy używamy póz A i B.
- **Ikony UI:** jedna biblioteka liniowa (Lucide), grubość 1,75 px, kolor `structure`. Bez emoji jako ikon.
- **Ikony ilustrowane** (grupa Ikony): tylko landing page. `icon-mlotek` nie trafia do czatu.
- **Dekoracje** (grupa Dekoracje): landing page, puste stany, arkusz informacyjny. Nigdy w wątku rozmowy i nigdy w trybie bezpieczeństwa.
- Nigdy: aureola, toga, młotek, sala sądowa, biurko, stos akt jako motyw; konfetti, naklejki-maskotki, emocjonalne miny.

## Ruch

Spokojny i krótki. Animujemy tylko `transform` i `opacity`, każda animacja jest przerywalna, `prefers-reduced-motion` wyłącza ruch dekoracyjny. Czasy i krzywe w tokenach `duration` i `easing`, reguły w sekcji „Ruch”.

## Dostępność

WCAG 2.2 AA. Tekst 4,5:1 na swoim tle, elementy graficzne i obrysy kontrolek 3:1. Kolory, które trzeba odróżnić, różnią się jasnością, nie tylko odcieniem. Każda ilustracja z treścią ma tekst alternatywny; dekoracje mają `alt=""` i `aria-hidden`.
