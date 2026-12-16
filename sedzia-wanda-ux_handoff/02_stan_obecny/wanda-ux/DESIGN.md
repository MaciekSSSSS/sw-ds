# DESIGN.md · Sędzia Wanda (czat)

> Szkic do repozytorium aplikacji. Plik czytają ludzie i agenci kodujący (Claude Code, Cursor, Codex) przed każdą zmianą UI.
> Zasada: każda ręczna poprawka wyglądu kończy się nową regułą w sekcji 5 („Dziennik korekt”).
> Wersja robocza 0.1 · grudzień 2026 · źródła: `docs/brand/*`, `design-system/tokens.css`, analiza UX czatu.

## 1. Tożsamość i ton

- Produkt: edukacja prawna o alimentach dla osób 18+. Użytkownik jest zwykle w stresie, wstydzi się sytuacji i nie zna języka prawa.
- Wanda to przewodniczka, nie bohaterka ekranu. Bohaterem jest problem użytkownika.
- Charakter wizualny: spokój aplikacji dobrostanowej, powaga instytucji, ciepło rozmowy. Płaskie powierzchnie, jeden krój, dużo powietrza.
- Claim „Jesteś wśród przyjaciół.” pojawia się raz: na ekranie startowym.

### Czego nie robimy (anti-patterns)

- Gradienty, cienie pod kartami, glassmorphism, neon, ciemny motyw jako domyślny.
- Animowanie każdej sekcji przy przewijaniu. Animacje zapętlone dłużej niż 5 s (oprócz wskaźnika generowania).
- Maskotka: pełna postać Wandy w wątku, naklejki, emocjonalne miny, konfetti, „brawo!”.
- Emoji jako ikony. Mieszanie zestawów ikon.
- Koral `#C9614B` pod zwykłym tekstem. Kolor kryzysowy `#3E6B63` gdziekolwiek poza aktywnym trybem bezpieczeństwa.
- Toga, sala sądowa, młotek, stos akt jako motyw w czacie.
- Tiki czatbotowe w copy: „Świetne pytanie!”, „Oczywiście!”, „Mam nadzieję, że pomogłam!”.
- Formy nacechowane płcią w zwrotach do użytkownika („zrobiłeś”, „jesteś sam”). Używamy form neutralnych.
- Pauza „—” w tekstach interfejsu.
- Placeholdery typu „Lorem ipsum”, „[numer]”. Brak treści oznaczamy wprost: „numer potwierdzi zespół merytoryczny”.

## 2. Tokeny i hierarchia

Źródło prawdy: `design-system/tokens.json` (format DTCG) → generowane `tokens.css`. Wartości wpisane „z palca” w komponencie są błędem.

| Rola | Token | Wartość |
|---|---|---|
| Płótno | `--color-canvas` | `#F4EFE6` |
| Powierzchnia | `--color-surface` | `#FCFAF6` |
| Tekst, struktura | `--color-structure` | `#3D2B3E` (11,36:1 na płótnie) |
| Tekst drugorzędny | `--text-secondary` | `#6B5A6C` (5,55:1) |
| Akcja, link, akcent tekstowy | `--color-warm-text` | `#A84330` (5,74:1 z białym) |
| Akcent dekoracyjny, duże elementy | `--color-warm` | `#C9614B` (tylko UI ≥ 3:1) |
| Tryb bezpieczeństwa | `--color-crisis` | `#3E6B63` |
| Dymek użytkownika (propozycja) | `--bubble-user` | `#EFE0D6`, tekst śliwkowy 10,1:1 |
| Karta kroku, aktywny krok (propozycja) | `--surface-warm` | `#F7E6DF` |
| Obrysy | `--line` / `--line-strong` | `rgba(61,43,62,.12)` / `.20` |

Typografia: Source Sans 3 (self-hosted, 400–700).
- Treść odpowiedzi 17 px / 1.55 na wszystkich szerokościach (propozycja: +1 px wobec DS dla czytania w stresie). Minimum 16 px dla treści i pól tekstowych (iOS nie powiększa wtedy strony).
- Odpowiedź wprost: 19 px / 600. H1 startu: 30 px mobile, 40 px desktop, 600, `letter-spacing:-.02em`.
- Metadane i podpisy: 14 px. Teksty prawne i przypisy: 13 px, nigdy mniej.
- Kolumna rozmowy: max 680 px (ok. 65–70 znaków).

Kształt: promienie 8 / 16 / 20 / 24 px, przyciski wyboru jako pigułki. Promienie koncentryczne: wewnętrzny = zewnętrzny − padding (karta 18 px z paddingiem 14 px → cytat w środku 8 px, nie 18 px).

Głębia: tylko kontrast powierzchni (płótno → powierzchnia) i obrysy `rgba`. Zero cieni pod kartami. Jedyny wyjątek: arkusz i dialog dostają przyciemnienie tła `rgba(61,43,62,.32)`.

Cele dotykowe: min. 44 × 44 px, także dla przypisów i ikon w pasku działań (obszar przez padding, ikona może mieć 18 px).

## 3. Ruch i interakcja

Ruch służy orientacji i potwierdzeniu akcji. Nie jest „kinowy”. Każda wartość poniżej to token; agent nie wpisuje czasów ani krzywych z palca.

### Krzywe

| Token | Wartość | Kiedy |
|---|---|---|
| `--ease-out` | `cubic-bezier(.22,1,.36,1)` | Wejście elementu: szybki start, miękkie wyhamowanie |
| `--ease-in` | `cubic-bezier(.4,0,1,1)` | Wyjście: element ustępuje szybko i dyskretnie (często wystarczy samo `opacity`) |
| `--ease-io` | `cubic-bezier(.45,0,.55,1)` | Zmiana w miejscu: przesunięcie, przełącznik, zmiana stanu |
| sprężyna „wskaźnik” | `stiffness 480, damping 38, mass .8` | `layoutId`: wskaźnik przełącznika Zwykła / Prostsza, portret → awatar |
| sprężyna „panel” | `stiffness 420, damping 36` | Arkusz źródeł, historia, panel boczny, przeciąganie |

Sprężyny są niemal krytycznie tłumione: bez odbić „jak zabawka”.

### Czasy

| Token | Wartość | Kiedy |
|---|---|---|
| `--dur-micro` | 120 ms (zakres 90–160) | Naciśnięcie, przełącznik, pole wyboru, kciuk oceny |
| `--dur-pop` | 160 ms (120–180) | Objaśnienie pojęcia, tooltip, menu, tło arkusza |
| `--dur-exit` | 110 ms | Każde zamknięcie: ok. 0,7 czasu wejścia, `--ease-in` |
| `--dur-panel` | 240 ms (180–280) | Arkusz, panel boczny, panel bezpieczeństwa, zmiana widoku |
| `--dur-page` | 320 ms (maks. 400) | Pierwsze wejście na start, start → rozmowa |
| `--stagger` | 30 ms (25–40) | Kaskada elementów startu; maks. 5 kroków, łącznie do 150 ms opóźnienia |

Powyżej 200 ms mikrointerakcja wydaje się ospała. Panele powyżej 280 ms tylko jako sprężyna sterowana gestem.

### Reguły dla agenta

1. **Zero `transition: all`.** Zawsze jawna lista właściwości, np. `transition: transform 120ms var(--ease-out), background-color 140ms var(--ease-out)`.
2. **Tylko `transform` i `opacity` na ścieżce krytycznej.** Nie animujemy `width`, `height`, `top`, `left`, `margin`, `padding`. Rozwijanie źródeł i zmiana wysokości przez Motion `layout`, nie przez `height`.
3. **Przerywalność.** Zamknięcie w trakcie otwierania przejmuje bieżący stan. Arkusz puszczony w połowie gestu wraca albo zamyka się według położenia i prędkości (np. przesunięcie > 120 px lub prędkość > 600 px/s).
4. **Brak ruchu tam, gdzie liczy się natychmiastowość:** skróty klawiszowe, przejście między sąsiednimi tooltipami, przełączanie wersji odpowiedzi z klawiatury, przewijanie do nowej wiadomości.
5. **Obowiązkowe `prefers-reduced-motion`:** w CSS `@media (prefers-reduced-motion: reduce)` (bez przesunięć i skalowania, zostaje krótkie `opacity` 80 ms), w React `<MotionConfig reducedMotion="user">`.
6. **Strumień tekstu bez animacji słów.** Wskaźnik generowania to tekst statusu z SSE i obracający się pierścień przy awatarze (jedyna pętla w czacie, tylko podczas generowania).
7. **Ozdobne assety animowane** (`decor/`) tylko na landingu, w pustych stanach i w arkuszu „Jak działa Wanda”. Nigdy w trakcie odpowiedzi i nigdy w trybie bezpieczeństwa. Pętla maks. 3 powtórzenia albo pauza dłuższa niż ruch.
8. Hover tylko w `@media (hover:hover)`. Naciśnięcie: `scale(.97)` przez 120 ms.
9. Wysokość aplikacji `100dvh`, dolny pasek z `env(safe-area-inset-bottom)`, viewport `interactive-widget=resizes-content`.

### Wzorce

```css
.action-btn{transition:transform 120ms var(--ease-out),background-color 140ms var(--ease-out)}
.action-btn:active{transform:scale(.97)}
.popover[data-state="open"]{animation:pop 160ms var(--ease-out) both}
.popover[data-state="closed"]{opacity:0;transform:translate3d(0,-4px,0) scale(.98);
  transition:transform 110ms var(--ease-in),opacity 110ms var(--ease-in)}
@keyframes pop{from{opacity:0;transform:translate3d(0,-4px,0) scale(.98)}}
@media (prefers-reduced-motion:reduce){
  .action-btn{transition:background-color 100ms linear}.action-btn:active{transform:none}
  .popover{animation:none;transform:none;transition:opacity 80ms linear}}
```

```tsx
// Przełącznik Zwykła / Prostsza
<MotionConfig reducedMotion="user">
  {active && <motion.span layoutId="versionPill"
    transition={{ type: "spring", stiffness: 480, damping: 38, mass: 0.8 }} />}
</MotionConfig>

// Arkusz źródeł (mobile: oś y, desktop: oś x)
<motion.aside role="dialog" aria-modal="true" drag="y"
  initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
  transition={{ type: "spring", stiffness: 420, damping: 36 }}
  dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0, bottom: 0.45 }}
  onDragEnd={(_, i) => (i.offset.y > 120 || i.velocity.y > 600) && onClose()} />
```

## 4. Zasady rozmowy w UI

- Odpowiedź Wandy: otwarta typografia bez dymka. Użytkownik: dymek `--bubble-user`, wyrównany do prawej, max 85% szerokości.
- Awatar Wandy 26 px raz na turę, z podpisem „Wanda · asystentka AI”. Portret tylko na ekranie startowym.
- Kolejność bloków odpowiedzi: zrozumienie (opcjonalne) → odpowiedź wprost → wyjaśnienie → karta kroku → źródła → dalsze pytania → działania.
- Na odpowiedź przypada jedna akcja główna (koral). Maks. 3 propozycje dalszych pytań.
- Podstawa prawna nigdy w pierwszym zdaniu. Źródła to dosłowny cytat z korpusu, nazwa aktu, artykuł, data „stan prawny na”.
- Po wysłaniu pytania jego dymek przewija się na górę ekranu; strumień nie ciągnie widoku w dół.
- Tryb bezpieczeństwa przerywa zwykłą odpowiedź, nie blokuje pola wiadomości i dodaje w nagłówku „Szybkie wyjście”.

## 5. Zachowanie czatu (design i frontend)

Reguły z researchu wzorców czatów AI (grudzień 2026). Każda ma kryterium, które da się sprawdzić testem.

### Pole wiadomości
- Desktop: Enter wysyła, Shift+Enter dodaje linię. Telefon: Enter dodaje linię, wysyła przycisk.
- Pole rośnie do 5 linii, potem przewija się w środku: `field-sizing: content` + `max-height`, z JS jako zapasem (wsparcie w Firefoksie niepewne).
- Treść pola znika dopiero po potwierdzeniu przez serwer. Przy błędzie pytanie zostaje w polu albo wraca do niego.
- W trakcie generowania można pisać kolejne pytanie, ale przycisk wysyłania jest „Zatrzymaj”. Enter niczego nie wysyła, dopóki odpowiedź trwa.
- Czcionka pola min. 16 px (u nas 17 px), żeby iOS nie powiększał strony.

### Wysłanie, strumień, zatrzymanie
- Dymek pytania pojawia się od razu (optymistycznie). Jednocześnie powstaje pusta wiadomość Wandy ze stabilnym ID, a kolejne fragmenty dopisujemy po tym ID.
- Zamiast samego spinnera pokazujemy status z etapem z backendu (`status` w SSE).
- Strumień czytamy przez `fetch` + parser SSE, bo endpoint to POST (`EventSource` obsługuje tylko GET).
- „Zatrzymaj” zmienia stan, a nie tylko przerywa połączenie: wiadomość zostaje zamrożona, późne zdarzenia są ignorowane, `AbortController` przerywa `fetch`, a backend przerywa wywołanie modelu (inaczej płacimy za tokeny, których nikt nie przeczyta). Częściowy tekst zostaje z dopiskiem „Zatrzymano”.
- Błąd w trakcie: częściowy tekst zostaje oznaczony, przy tej turze pojawia się „Spróbuj ponownie”. Ponowienie zastępuje wiadomość, nie dokleja drugiej. Wznowienie od miejsca przerwania (`Last-Event-ID`) tylko wtedy, gdy serwer buforuje odpowiedź; w MVP ponawiamy całość.
- Komunikat błędu mówi, co się stało i co zrobić.
- Edycja pytania i ponowna odpowiedź obcinają wątek po tej wiadomości i wymagają stabilnych ID. Poprzednia wersja dostępna jako „1 z 2”.
- Gdy model jest niedostępny, pokazujemy gotowe odpowiedzi z bazy treści (pytania ALI), a nie pusty błąd.

### Przewijanie
- Po wysłaniu pytanie przewija się na górę widoku, a odpowiedź rośnie pod nim. Widok nie podąża za strumieniem (świadomy wybór zamiast „przyklejania do dołu”: osoba w stresie czyta od początku).
- Przewinięcie przez użytkownika (kółko, dotyk, klawiatura) nigdy nie jest nadpisywane. Gest powiększania (pinch, `ctrlKey`) nie zmienia trybu przewijania.
- Gdy dół wątku jest poza widokiem, pokazujemy „Najnowsza wiadomość”. Progi z histerezą (np. 24 px, żeby uznać „jestem na dole”, i 160 px, żeby to utrzymać), co zapobiega migotaniu.
- Bez `flex-direction: column-reverse` i ręcznego `scrollTop += delta`. Klucze wiadomości to ID, nigdy indeksy.
- Wirtualizacja listy niepotrzebna w MVP (rozmowy są krótkie). Po ok. 6 turach proponujemy podsumowanie.

### Renderowanie
- Treść rośnie tylko w dół; nic nad strumieniem się nie przesuwa. Blok strukturalny (karta kroku, źródła) dostaje miejsce z `min-height`, gdy przychodzi jego zdarzenie, a nie na końcu.
- Markdown: ukończone bloki są memoizowane, parsujemy tylko ostatni, aktualizacje paczkujemy do `requestAnimationFrame`. Parser przyrostowy tylko po pomiarze.
- HTML od modelu zawsze przez sanitizer. Linki do przepisów pochodzą z metadanych korpusu, nigdy z tekstu wygenerowanego przez model.

### Dostępność
- Wątek to `role="log"` dla ukończonych wiadomości. Wiadomość w trakcie generowania ma `aria-busy="true"` i jest poza strefą `aria-live`.
- Osobny `role="status"` ogłasza stan: „Wanda sprawdza przepisy”, „Odpowiedź gotowa”, „Zatrzymano”, „Błąd, pytanie zostało w polu”. Treść odpowiedzi ogłaszamy raz, po zakończeniu.
- Fokus zostaje w polu wiadomości. Nie przenosimy go przy zmianach statusu. Esc w polu w trakcie generowania = Zatrzymaj.
- Każda tura ma ukryty nagłówek („Twoje pytanie”, „Odpowiedź Wandy”), żeby nawigować nagłówkami.
- Zachowanie czytników różni się (VoiceOver, NVDA, TalkBack). Test na prawdziwych czytnikach przed pilotażem.

### Telefon i klawiatura
- `interactive-widget=resizes-content` działa w Chrome na Androidzie. iOS go ignoruje, więc układ to kolumna flex o wysokości `100dvh`, z polem jako ostatnim dzieckiem.
- Bez ręcznego śledzenia `visualViewport` w JS; VirtualKeyboard API tylko jako ulepszenie.
- Test na prawdziwych urządzeniach: iPhone z Safari i Android z Chrome.

## 6. Dziennik korekt

Format: data · reguła · dlaczego.

- 2026-12 · Fonty ładujemy przez `@font-face` z `design-system/fonts`. · Pierwsza makieta renderowała się systemowym krojem, bo nie miała deklaracji.
- 2026-12 · Dymek użytkownika ma jasne tło `#EFE0D6`, nie koral. · Pełny koral dawał słowom użytkownika większą wagę niż odpowiedzi.
- 2026-12 · Etykieta „AI, edukacja, nie porada” stoi w stałym wierszu pod polem wiadomości, nie nad każdą odpowiedzią. · Powtarzana przy każdej wiadomości staje się szumem.
- 2026-12 · Przypis źródła to `<button>` z obszarem 44 px. · `span role="button"` 24 px był za mały i bez obsługi klawiszem Spacja.
- 2026-12 · Nagłówek trybu bezpieczeństwa bez form męskich („Nie jesteś z tym sam” → „Twoje bezpieczeństwo jest teraz najważniejsze”). · Użytkowniczki stanowią dużą część grupy docelowej.
- 2026-12 · Usunięty „oddech” awatara w pętli. · Ruch zapętlony rozprasza i łamie WCAG 2.2.2 przy dłuższym czasie.
- 2026-12 · Na 375 × 667 ilustracja kierunku B spycha tematy pod zgięcie. · Portret na starcie maks. 132 px wysokości na telefonach.
- 2026-12 · Krzywa `.2,.8,.2,1` i czas 360 ms dla arkusza zastąpione tokenami `--ease-out` (`.22,1,.36,1`), `--ease-in`, `--ease-io` i 240 ms. · Arkusz przy 360 ms był ospały, a wyjście z tą samą krzywą co wejście „ciągnęło się”.
- 2026-12 · Panel kryzysowy po pojawieniu się przewija się do góry ekranu. · Na małym telefonie jego treść była pod polem wiadomości.

## 7. Weryfikacja przed oddaniem zmiany

1. Zrzuty w Playwright: 390, 768, 1440 px (i 375 × 667 dla startu).
2. Test „na złamanie”: wiadomość 600 znaków, słowo 35 znaków bez spacji, tekst powiększony do 200%, pusty stan, wolne łącze (3G w DevTools).
3. `node --test tests/contrast.test.mjs tests/motion.test.mjs` oraz axe-core na każdym ekranie.
4. Brak przewijania w bok (`scrollWidth <= innerWidth`).
5. Testy zachowania czatu (Playwright, SSE z MSW): przewinięcie w górę w trakcie strumienia nie jest nadpisane; po „Zatrzymaj” nie przybywa znaków; błąd sieci zostawia pytanie w polu; ponowienie nie tworzy drugiej wiadomości; Enter w trakcie generowania nic nie wysyła; jedno ogłoszenie `role="status"` na odpowiedź.
6. Nowa poprawka wizualna = nowy wpis w sekcji 6.
