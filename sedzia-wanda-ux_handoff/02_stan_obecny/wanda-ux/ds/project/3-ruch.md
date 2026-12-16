# Ruch

Ruch w produkcie ma uspokajać i tłumaczyć zmianę stanu. Nie zdobi. Czasy i krzywe są w tokenach `duration` i `easing`.

## Reguły

1. Animujemy tylko `transform` i `opacity`. Nigdy `transition: all`.
2. Wejście krótsze niż 320 ms, wyjście krótsze od wejścia (`dur-exit` 110 ms).
3. Wejścia na `ease-out`, wyjścia na `ease-in`, ruch elementu już widocznego na `ease-io`.
4. Każda animacja jest przerywalna: kliknięcie w trakcie nie czeka na koniec.
5. Wciśnięcie przycisku: `scale(.97)` w `dur-micro`.
6. Lista: najwyżej 5 elementów z przesunięciem `stagger` 30 ms, reszta bez opóźnienia.
7. Strumień odpowiedzi nie animuje każdego słowa. Bloki tekstu pojawiają się bez ruchu, wskaźnik generowania jest jedyną pętlą.
8. `prefers-reduced-motion: reduce` wyłącza przesunięcia i skalowanie, zostawia zmianę przezroczystości do 120 ms.
9. Pętle dłuższe niż 5 s tylko dla wskaźnika generowania.

## Postać i dekoracje w ruchu

- Awatar Wandy w wątku stoi w miejscu. Stan „Wanda pisze” pokazuje wskaźnik obok, nie animację twarzy.
- Pełna postać wchodzi raz, na ekranie startowym: `opacity` 0 → 1 i `translateY(8px)` → 0 w `dur-page`.
- Animowane dekoracje (11–20) tylko na landing page i w pustych stanach, jedna na ekran, odtwarzana raz.
- W trybie bezpieczeństwa brak ruchu poza pojawieniem się panelu.
