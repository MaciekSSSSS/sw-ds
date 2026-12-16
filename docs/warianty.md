# Warianty i motywy

Podgląd: [examples/variants/](../examples/variants/). Wartości pochodzą z `packages/tokens/source.json`. Motyw ciemny nie dodaje barw spoza istniejących prymitywów i nie jest domyślny.

## Warianty

| Element | Wariant | Zapis |
| --- | --- | --- |
| Przycisk | główny | `sw-button` |
| Przycisk | drugorzędny | `sw-button sw-button--secondary` |
| Przycisk | wyłączony | atrybut `disabled` |
| Przycisk | wciśnięty | `:active`, skala `transform` |
| Pole | zwykłe | `sw-input` |
| Pole | błąd | `aria-invalid="true"` i `sw-error` |
| Pole | wyłączone | atrybut `disabled` |
| Komunikat | informacja | `sw-alert` |
| Komunikat | błąd | `sw-alert sw-alert--error` |
| Komunikat | powodzenie | `sw-alert sw-alert--success` |
| Tekst | drugorzędny | `sw-hint` |
| Tekst | błąd | `sw-error` |
| Odnośnik | domyślny | `sw-link` |

Komunikat o błędzie, który pojawia się po czynności, powinien dostać `role="alert"`. W statycznym podglądzie wszystkie komunikaty mają `role="status"`, żeby nie ogłaszać ich przy każdym otwarciu strony.

W motywie jasnym informacja i powodzenie dzielą barwę `crisis`. Wariant rozpoznaje się po podpisie, nie tylko po kolorze.

## Motyw ciemny

Atrybut `data-theme="dark"` podmienia zmienne semantyczne i komponentowe. `data-theme="light"` przywraca wartości domyślne. Bez atrybutu obowiązuje motyw jasny.

Na tle `structure` barwy `warm`, `warm-text`, `crisis` i `muted` nie osiągają progu 4,5:1 dla tekstu. Dlatego tekst ciemnego motywu korzysta z `surface`, `canvas`, `white` i `warm-light`.

| Token | Motyw ciemny | Zastosowanie |
| --- | --- | --- |
| tło strony, powierzchni i karty | `structure` | wspólne tło; kartę odcina obrys |
| tekst główny | `surface` | akapity, etykiety, pola |
| tekst drugorzędny | `canvas` | podpowiedzi |
| akcja i odnośnik | `white` | tekst drugorzędnego przycisku i odnośnika |
| tekst błędu | `warm-light` | `sw-error` |
| obrys błędu | `warm` | pole z błędem i komunikat błędu; to nie jest kolor tekstu |
| obrys informacji | `white` | `crisis` jest zbyt bliski `structure` |
| obrys powodzenia | `canvas` | w jasnym motywie ten token zostaje `crisis` |
| przycisk główny | `warm-text` / `surface` | bez zmian względem motywu jasnego |
| fokus | `white` | obrys klawiatury |

`feedback-error` w motywie ciemnym wskazuje na `warm` i służy do obrysu. Do tekstu błędu służy `field-error` (`warm-light`).

## Ruch

Wciśnięcie przycisku zmienia wyłącznie `transform`. Przejście obejmuje `transform` i `opacity`. Przy `prefers-reduced-motion: reduce` tej zmiany nie ma.

## Kontrast

Test Node sprawdza pary tekstu i tła, które występują w tych wariantach, w obu motywach, progiem 4,5:1. To nie jest orzeczenie zgodności WCAG.
