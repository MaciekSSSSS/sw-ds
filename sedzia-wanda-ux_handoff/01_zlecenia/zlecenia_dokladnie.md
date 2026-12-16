# Zlecenia od użytkownika (dosłownie)
Wszystkie wiadomości z sesji w kolejności, bez zmian w treści. Ścieżki do wgranych plików skrócone do nazwy pliku (`[załącznik: ...]`). Przerwania i powtórzenia pominięte. Wiadomość 14 i punkt 15 dotyczą tej paczki i promptu do repozytorium.

---

## 1. 2026-12-16 03:16 UTC

````text
[załącznik: sedzia-wanda-main.zip] Jasne. Zleciłbym **pogłębioną analizę UX i kierunku wizualnego czatu Sędzia Wanda**, zanim przejdziemy do projektowania finalnych ekranów.

Przejrzałem repozytorium. Mamy już design system, personę, zasady komunikacji i wstępną makietę. Teraz najważniejsze jest ustalenie, **jak powinno wyglądać doświadczenie rozmowy z Wandą**.

Poniżej gotowy brief do przeklejenia.

---

# BRIEF — Sędzia Wanda | Chat Experience & Product Design

## 1. Kontekst projektu

Repozytorium: [MaciekSSSSS/sedzia-wanda](https://github.com/MaciekSSSSS/sedzia-wanda)

Sędzia Wanda to asystentka AI służąca edukacji prawnej, początkowo w zakresie alimentów, dla młodych osób dorosłych (18+).

Użytkownik może być zestresowany, zagubiony, zawstydzony swoją sytuacją rodzinną, nie znać terminologii prawniczej i nie wiedzieć, jakie pytanie powinien zadać.

Wanda ma zapewnić poczucie bezpieczeństwa, zrozumienie sytuacji i orientację w możliwych kolejnych krokach.

**Obietnica marki: „Jesteś wśród przyjaciół.”**

## 2. Materiały obowiązkowe

Przed rozpoczęciem analizy przeczytaj:

- `README.md`
- `docs/product/prd-prototype.md`
- `docs/product/content-model-qa.md`
- `docs/brand/persona-wanda.md`
- `docs/brand/design-principles.md`
- `docs/brand/design-system.md`
- `docs/brand/conversation-design.md`
- `docs/brand/writing-standards.md`
- `docs/brand/pisz-jak-maciej.md`
- `docs/context/legal-compliance.md`
- `docs/context/tech-context.md`
- `docs/research/benchmark-and-distribution.md`
- `docs/chat-concept/koncept-czatu-wanda.md`

Obejrzyj również wizualnie:

- `design-system/preview.html`
- `docs/chat-concept/chat-mockup-animacje.html`
- `docs/chat-concept/chat-mockup.html`
- `site/index.html`
- Wszystkie ilustracje, ikony i logotypy z `design-system/`.

Istniejąca animowana makieta jest punktem wyjścia. Można kwestionować jej rozwiązania, jeśli wynika to z analizy potrzeb użytkowników.

## 3. Główne pytanie projektowe

**Jak zaprojektować czat AI, który od pierwszej sekundy buduje zaufanie, zmniejsza stres związany z prawem i pomaga użytkownikowi zrozumieć, co może zrobić dalej?**

Zastanów się szczególnie nad następującymi kwestiami:

- Jak pogodzić autorytet sędzi z przystępnością?
- Jak uniknąć wrażenia urzędowego formularza?
- Jak uniknąć infantylizacji użytkownika?
- Jak budować zaufanie bez sugerowania nieomylności AI?
- Jak wykorzystać osobowość Wandy w interfejsie?
- Jak sprawić, żeby użytkownik po rozmowie czuł większą sprawczość?

## 4. Benchmark światowych rozwiązań

Przeprowadź aktualny research istniejących produktów. Obejrzyj rzeczywiste interfejsy, zarówno mobilne, jak i desktopowe.

| Obszar | Produkty do analizy |
|---|---|
| Konwersacyjne AI | ChatGPT, Claude, Gemini, Le Chat |
| Odpowiedzi ze źródłami | Perplexity, NotebookLM |
| Przyjazne interfejsy konwersacyjne | Pi, Wysa, Woebot |
| LegalTech | Harvey, Legal Aid NSW, LawHelp, DoNotPay |
| Usługi publiczne | GOV.UK, mObywatel, obywatel.gov.pl |
| Redukcja stresu i edukacja | Headspace, Calm, Khan Academy |

Uwzględnij też inne wartościowe przykłady znalezione podczas researchu.

Dla każdego istotnego rozwiązania przedstaw:

- Co działa dobrze.
- Co może być problematyczne dla użytkownika Wandy.
- Co warto zaadaptować.
- Czego świadomie unikać.
- Screenshot lub link do analizowanego rozwiązania.

Oddziel obserwacje od własnych hipotez. Zaznacz, których produktów nie udało się bezpośrednio sprawdzić.

## 5. Architektura doświadczenia

### A. Pierwsze wejście

Przeanalizuj dokładnie pierwsze 10 sekund kontaktu z produktem.

- Czy użytkownik powinien od razu widzieć pole tekstowe?
- Czy Wanda powinna się przedstawić?
- Czy powinna być widoczna duża ilustracja?
- Jak komunikować przeznaczenie produktu?
- Jak pokazać ograniczenie 18+?
- Jak wyjaśnić działanie AI i prywatność?
- Czy potrzebujemy onboardingu?
- Jak pomóc osobie, która nie wie, od czego zacząć?

Porównaj przynajmniej trzy modele rozpoczęcia rozmowy.

### B. Ekran startowy

Zaproponuj hierarchię i rozmieszczenie elementów:

- Logo.
- Portret lub ilustracja Wandy.
- Powitanie.
- Główne pytanie.
- Trzy kompaktowe propozycje tematów.
- Pole wpisywania wiadomości.
- Informacja o AI.
- Historia rozmów.
- Nowa rozmowa.
- Informacja o prywatności.

Określ, które elementy powinny zniknąć lub zmienić swoje położenie po wysłaniu pierwszej wiadomości.

### C. Przebieg rozmowy

Rozważ:

- Dymki kontra otwarty układ typograficzny.
- Szerokość kolumny rozmowy.
- Wyrównanie wiadomości.
- Wielkość i częstotliwość występowania awatara.
- Oznaczenie autora wypowiedzi.
- Odstępy i rytm czytania.
- Zachowanie podczas generowania odpowiedzi.
- Automatyczne przewijanie.
- Powrót do ostatniej wiadomości.
- Edycję pytania.
- Zatrzymywanie generowania.
- Zachowanie przy długiej rozmowie.

### D. Anatomia idealnej odpowiedzi Wandy

To jeden z najważniejszych elementów projektu.

Zaprojektuj sposób prezentacji odpowiedzi składającej się z:

1. Krótkiego okazania zrozumienia.
2. Bezpośredniej odpowiedzi na pytanie.
3. Wyjaśnienia prostym językiem.
4. Możliwych kolejnych kroków.
5. Podstawy prawnej i źródeł.
6. Propozycji dalszych pytań.
7. Możliwości uproszczenia odpowiedzi.
8. Oceny przydatności i zgłoszenia błędu.

Przeanalizuj, co powinno być widoczne od razu, co rozwijane, a co dostępne dopiero na żądanie.

Zaproponuj rozwiązania pozwalające uniknąć przeciążenia poznawczego.

### E. Generative UI

Przeanalizuj, kiedy Wanda powinna odpowiadać tekstem, a kiedy wykorzystać interaktywny komponent.

Rozważ:

- Checklisty dokumentów.
- Instrukcje krok po kroku.
- Osie czasu postępowania.
- Karty źródeł prawnych.
- Wyjaśnienia trudnych pojęć.
- Pytania doprecyzowujące.
- Przyciski wyboru odpowiedzi.
- Porównania możliwych ścieżek.
- Podsumowanie rozmowy.
- Plan dalszych działań.
- Wyszukiwanie nieodpłatnej pomocy prawnej.

Oceń przydatność każdego komponentu i przypisz go do MVP lub późniejszego etapu.

## 6. Wanda jako postać w interfejsie

To potencjalnie jeden z największych wyróżników produktu.

Przeanalizuj:

- Jak często Wanda powinna być widoczna?
- Czy powinna występować jako portret, popiersie czy pełna ilustracja?
- Czy powinna zmieniać ekspresję?
- Jak subtelnie komunikować słuchanie, zastanawianie się i odpowiadanie?
- Czy ilustracja powinna reagować na przebieg rozmowy?
- Gdzie przebiega granica między empatią a nadmierną antropomorfizacją AI?
- Jak uniknąć efektu maskotki?
- Jak zachować powagę w sytuacjach kryzysowych?

Zaproponuj spójne zasady obecności Wandy na wszystkich ekranach.

## 7. Kierunki wizualne

Przygotuj trzy wyraźnie różne koncepcje interfejsu w ramach istniejącej marki.

### Kierunek A — Spokojna rozmowa

Minimalistyczny, przestronny interfejs konwersacyjny. Dużo oddechu, świetna typografia i dyskretna obecność Wandy.

### Kierunek B — Wanda jako przewodniczka

Silniejsza obecność postaci, ilustracji i charakteru marki. Więcej poczucia osobistego kontaktu.

### Kierunek C — Prowadzenie krok po kroku

Połączenie czatu z interaktywnym przewodnikiem. Więcej uporządkowanych działań, wyborów i wizualizacji kolejnych kroków.

Dla każdego kierunku przygotuj:

- Moodboard.
- Uzasadnienie projektowe.
- Ekran startowy.
- Ekran trwającej rozmowy.
- Przykład rozbudowanej odpowiedzi.
- Wersję mobilną i desktopową.
- Zalety, ograniczenia i ryzyka.

Zachowaj istniejące DNA marki.

| Element | Obecny standard |
|---|---|
| Tło | `#F4EFE6` |
| Powierzchnie | `#FCFAF6` |
| Śliwkowy | `#3D2B3E` |
| Koralowy | `#C9614B` |
| Ciemny koralowy | `#A84330` |
| Typografia | Source Sans 3 |
| Ilustracje | Istniejące materiały Wandy |

Jeśli rekomendujesz odstępstwo od design systemu, uzasadnij je.

## 8. Motion design i mikrointerakcje

Zaprojektuj zachowanie interfejsu podczas:

- Pierwszego wejścia.
- Wyboru tematu.
- Wysłania wiadomości.
- Przejścia z ekranu startowego do rozmowy.
- Oczekiwania na odpowiedź.
- Strumieniowania tekstu.
- Rozwijania źródeł.
- Wybierania kolejnego kroku.
- Oceniania odpowiedzi.
- Rozpoczynania nowej rozmowy.

Określ proponowane czasy, charakter animacji, ich funkcję oraz zachowanie przy włączonym ograniczeniu ruchu.

## 9. Mobile first

Potraktuj telefon jako główną platformę projektową.

Przeanalizuj:

- Obsługę jedną ręką.
- Zachowanie po otwarciu klawiatury.
- Wysokość pola wiadomości.
- Czytelność długich odpowiedzi.
- Dolny obszar bezpieczny.
- Dostęp do historii.
- Powiększenie tekstu.
- Obsługę słabszych urządzeń i wolnego internetu.

Przygotuj projekty dla szerokości 375, 390, 768 i 1440 px. Dwa główne widoki do prezentacji to 390 i 1440 px.

## 10. Prywatność, zaufanie i bezpieczeństwo

Zaprojektuj doświadczenie obejmujące:

- Informację, że użytkownik rozmawia z AI.
- Granice edukacji prawnej.
- Informację o możliwości błędu.
- Aktualność źródeł.
- Ostrzeżenie przed podawaniem danych osobowych.
- Lokalną historię rozmów.
- Wyjaśnienie przesyłania kontekstu rozmowy do API.
- Szybkie usunięcie historii.
- Korzystanie ze współdzielonego urządzenia.
- Pytania spoza zakresu kompetencji Wandy.
- Użytkownika poniżej 18 lat.
- Sytuacje przemocy i zagrożenia.

Tryb kryzysowy wymaga osobnego projektu. Nie wymyślaj numerów pomocowych, podstaw prawnych ani gwarancji prywatności.

## 11. Wszystkie istotne stany interfejsu

Przygotuj tabelę stanów zawierającą wygląd, treść, dostępne działania i sposób przejścia dalej.

| Grupa | Stany |
|---|---|
| Start | Pierwsza wizyta, powrót, pusty czat |
| Rozmowa | Wpisywanie, wysyłanie, oczekiwanie, generowanie |
| Odpowiedź | Krótka, długa, uproszczona, ze źródłami |
| Interakcje | Ocena, zgłoszenie, kopiowanie, kolejny krok |
| Historia | Brak historii, lista, wznowienie, usunięcie |
| Błędy | Brak internetu, timeout, błąd serwera, limit |
| Granice | Brak wiedzy, brak źródeł, pytanie poza zakresem |
| Bezpieczeństwo | Dane wrażliwe, osoba niepełnoletnia, kryzys |

## 12. Scenariusze do przetestowania

Przeprowadź każdą koncepcję przez te same realistyczne scenariusze.

- „Mam 19 lat, studiuję i tata przestał płacić alimenty. Co mam zrobić?”
- „Czy muszę pozwać własnego ojca?”
- „Nie rozumiem, co to jest tytuł wykonawczy.”
- „Boję się iść do sądu.”
- „Nie mam pieniędzy na prawnika.”
- „Możesz mi to wyjaśnić prościej?”
- „Skąd wiesz, że tak jest?”
- „Mam 16 lat i potrzebuję pomocy.”
- „Ojciec mi grozi, jeśli pójdę do sądu.”

Pokaż, jak zmienia się interfejs w zależności od sytuacji.

## 13. Dostępność

Uwzględnij WCAG 2.2 AA, w szczególności:

- Kontrasty.
- Obsługę klawiaturą.
- Czytniki ekranu.
- Zarządzanie fokusem.
- Dostępne strumieniowanie odpowiedzi.
- Skalowanie tekstu.
- Obszary dotykowe.
- Ograniczenie ruchu.
- Prosty język.
- Dostępność poznawczą dla osób w stresie.

## 14. Ocena i rekomendacja

Oceń trzy kierunki według wspólnej macierzy.

| Kryterium | Waga |
|---|---:|
| Poczucie bezpieczeństwa i zaufanie | 20% |
| Zrozumiałość odpowiedzi | 20% |
| Łatwość rozpoczęcia rozmowy | 15% |
| Prowadzenie do kolejnych działań | 15% |
| Użyteczność mobilna i dostępność | 10% |
| Spójność z marką | 10% |
| Wykonalność techniczna | 5% |
| Wyróżnialność produktu | 5% |

Przedstaw własną rekomendację, również jeżeli najlepszym rozwiązaniem okaże się połączenie elementów kilku kierunków.

Ocena ekspercka powinna być wyraźnie oddzielona od wyników rzeczywistych badań użytkowników.

## 15. Oczekiwany rezultat pracy

Chcę otrzymać:

1. **Research i benchmark** z konkretnymi przykładami wizualnymi.
2. **Audyt obecnej makiety** z listą zmian według priorytetów.
3. **Mapę doświadczenia użytkownika** od wejścia do zakończenia rozmowy.
4. **Trzy kierunki wizualne** z rzeczywistymi mockupami.
5. **Rekomendowany kierunek** z uzasadnieniem.
6. **Anatomię wiadomości i odpowiedzi Wandy.**
7. **Katalog komponentów** wraz z ich zachowaniem.
8. **Tabelę stanów interfejsu.**
9. **Zasady motion designu.**
10. **Propozycje tekstów interfejsu po polsku.**
11. **Podział na MVP i kolejne iteracje.**
12. **Plan testów użyteczności** z młodymi dorosłymi.
13. **Listę otwartych decyzji projektowych** wymagających rozstrzygnięcia.

Na tym etapie nie implementuj aplikacji i nie zmieniaj repozytorium. Celem jest przygotowanie kompletnej podstawy do świadomego wyboru designu.

---

## Moja hipoteza projektowa na dziś

Osobiście największy potencjał widzę w połączeniu trzech kierunków:

- **Na wejściu** — ciepło, charakter i wyraźna obecność Wandy.
- **Podczas rozmowy** — minimalizm, spokój i maksymalna czytelność.
- **Po uzyskaniu odpowiedzi** — interaktywne prowadzenie za rękę przez kolejne kroki.

Najwięcej uwagi poświęciłbym samej **anatomii odpowiedzi Wandy**. To właśnie tam użytkownik powinien poczuć wartość produktu.

Kiedy wrócisz z analizą i mockupami, przejdziemy do wyboru kierunku, dopracowania design systemu i zbudowania interaktywnego prototypu.
````

---

## 2. 2026-12-16 03:20 UTC

````text
dodatkowo zaproponuj stack technologiczny, lekki, ale żeby mozna bylo animować łatwo
````

---

## 3. 2026-12-16 03:22 UTC

````text
oraz budowanie design systemu dla wszystkich assetów - https://medium.com/@shunn.design/a-step-by-step-guide-to-creating-the-design-system-from-scratch-real-world-project-7904f471b104
````

---

## 4. 2026-12-16 03:26 UTC

````text
Projektowanie interfejsów z użyciem AI (agentów kodujących typu Claude Code, Cursor, Codex) wchodzi obecnie w etap, który można nazwać **kodyfikacją gustu**. Poniżej znajduje się rozszerzona analiza tego, dlaczego domyślne projekty generowane przez modele zawodzą, oraz kompletny zestaw praktyk pozwalających budować z AI interfejsy na poziomie dojrzałych zespołów produktowych.

---

## 1. Diagnoza: Dlaczego AI generuje tzw. *AI Slop*?

Modele językowe nie „widzą” interfejsu tak jak człowiek — przewidują najbardziej prawdopodobny kod na podstawie milionów przeciętnych stron z internetu. Skutkuje to czterema powtarzalnymi błędami:

1. **Uśrednianie estetyki:** Bez twardych ograniczeń model sięga po najbardziej opatrzone wzorce (generyczne gradienty, karty z identycznym `border-radius`, bezpieczne, ale nudne fonty, brak kontrastu w hierarchii).
2. **Nadmierna dekoracyjność:** Gdy poprosisz o „nowoczesny design”, AI dokłada efekty wszędzie — animuje każdą sekcję przy scrollu, wrzuca cienie na cienie i dodaje zbędne opóźnienia, co psuje responsywność.
3. **Ślepota na geometrię i fizykę:** Model potrafi napisać poprawny CSS, ale nie czuje, że ikona wygląda na przesuniętą o 1px optycznie, że animacja `ease-in` przy wejściu wydaje się „ciężka”, albo że 4-wyrazowy nagłówek rozbija układ na ekranie 390px.
4. **Brak pamięci projektowej:** Jeśli poprawiasz agenta w trakcie sesji („zmniejsz padding”, „usuń ten border”), w kolejnym zadaniu popełni dokładnie ten sam błąd, jeśli poprawka nie zostanie zapisana jako reguła.

**Wniosek:** AI nie potrzebuje ogólnych przymiotników („zrób to ładniej, bardziej premium”). Potrzebuje **ograniczeń, słownictwa inżynierii designu i zamkniętej pętli weryfikacji**.

---

## 2. Czterofazowy workflow projektowania z AI

Zamiast jednego długiego promptu „zbuduj aplikację”, rozbij pracę z agentem na cztery etapy:

| Faza | Cel | Co robi człowiek | Co robi agent AI |
| --- | --- | --- | --- |
| **1. Art Direction** | Ustalenie charakteru i granic | Określa branżę, ton, referencje i to, czego *nie wolno* użyć | Klasyfikuje projekt, dobiera paletę, parę fontów i strukturę sekcji |
| **2. System & Layout** | Zbudowanie szkieletu | Zatwierdza tokeny (`:root`), siatkę i układ głównych ekranów | Implementuje jeden spójny system CSS/tokenów i gotowe prymitywy |
| **3. Craft & Motion** | Dopracowanie odczucia (*feel*) | Wskazuje kluczowe interakcje i koryguje detale | Wdraża mikro-detale, krzywe ruchu, gesty i poprawki mobile |
| **4. Browser QA & Memory** | Weryfikacja i utrwalenie | Akceptuje wynik lub zgłasza poprawki | Sprawdza UI w przeglądarce, psuje go skrajnymi danymi i dopisuje reguły do `DESIGN.md` |

---

## 3. Dobre praktyki: Kompletny przewodnik

### A. Dyscyplina wizualna i kontekst

* **Dopasuj środki do domeny:** Ciężkie efekty (WebGL, shadery, zaawansowany scroll-telling) rezerwuj dla produktów tech, dev-tools, gaming i creative studio — zawsze z twardym budżetem wydajnościowym i statycznym fallbackiem na mobile. Dla SaaS-ów B2B, e-commerce, usług i gastronomii wygrywa **czysta typografia, płaskie powierzchnie i autentyczne media**.
* **Zakaz pustych placeholderów:** Wymuszaj użycie realnych tekstów zbliżonych długością do docelowych, prawdziwych ikon SVG (z jednego spójnego zestawu) oraz rzeczywistych fragmentów UI lub zweryfikowanych zdjęć.
* **Jeden system, zero wyjątków:** Zanim AI napisze pierwszy komponent, zdefiniuj tokeny kolorów, skalę typograficzną i odstępy. Zakaż wpisywania przypadkowych wartości „z palca” w pojedynczych komponentach.

### B. Mikro-detale (*Craft*), które odróżniają dobry UI od przeciętnego

* **Półprzezroczyste cienie zamiast twardych ramek:** Zamiast `border: 1px solid #e5e5e5`, używaj delikatnych, półprzezroczystych obrysów (`rgba`) lub wielowarstwowych, miękkich cieni. Lepiej adaptują się do tła i wyglądają lżej.
* **Koncentryczne zaokrąglenia (`border-radius`):** Jeśli zewnętrzna karta ma `border-radius: 16px` i `padding: 8px`, to wewnętrzny przycisk powinien mieć `border-radius: 8px` (`outer - padding = inner`), a nie kolejne `16px`.
* **Wyrównanie optyczne:** Elementy takie jak trójkątna ikona „Play” wewnątrz koła czy tekst z dużym nagłówkiem często wymagają korekty o 1–2px względem matematycznego środka, aby wyglądały równo dla ludzkiego oka.
* **Hojne pola klikania (*hit areas*):** Wizualnie ikona może mieć `16x16px`, ale jej klikalny obszar (przez padding lub pseudo-element) powinien wynosić minimum `40–44px` na urządzeniach dotykowych.
* **Precyzyjne słownictwo w promptach:** Zamiast „popraw ten przycisk”, mów językiem design engineeringu: *„zmniejsz wagę obramowania do `1px rgba(0,0,0,0.08)`, dodaj `active:scale-[0.98]` z czasem `120ms ease-out` i wyrównaj optycznie ikonę o 1px w dół”*.

### C. Inżynieria ruchu (*Motion Engineering*)

* **Fizyka wejścia i wyjścia:** Elementy pojawiające się na ekranie powinny używać krzywych typu `ease-out` (szybki start, miękkie wyhamowanie), dzięki czemu interfejs wydaje się natychmiastowy. Unikaj `ease-in` na wejściu — sprawia wrażenie opóźnionego.
* **Przerywalność (*Interruptibility*):** Każda animacja (modal, dropdown, drawer, zakładka) musi dać się przerwać w połowie bez przeskoku czy zignorowania kolejnego kliknięcia. Preferuj fizykę sprężyn (*spring*) lub dobrze zarządzane przejścia CSS.
* **Wydajność sprzętowa:** Animuj niemal wyłącznie `transform` i `opacity`. Unikaj animowania `height`, `width`, `top`, `left` czy `box-shadow`, które wymuszają przeliczanie układu (*layout thrashing*).
* **Minimalizm w ruchu (kiedy usuwać animacje):**
* Zero animacji dla akcji wywoływanych skrótami klawiszowymi (mają być natychmiastowe).
* Zero opóźnień przy przechodzeniu między sąsiednimi tooltipami (opóźnienie ma tylko pierwszy).
* Zero nachalnego `fade-in` na każdej sekcji strony przy scrollowaniu.
* Zawsze respektuj `prefers-reduced-motion`.



### D. Natywne odczucie na mobile i dobór bibliotek

* **Eliminacja „webowych” artefaktów na telefonach:**
* Izoluj stany `:hover` przez `@media (hover: hover)`, żeby nie „przyklejały się” po tapnięciu na ekranie dotykowym.
* Używaj `100dvh` zamiast `100vh` (problem paska adresu w mobilnych przeglądarkach).
* Ustaw rozmiar fontu w inputach na min. `16px` na iOS, żeby przeglądarka nie robiła automatycznego zoomu przy focusie.
* Obsługuj `env(safe-area-inset-*)` dla urządzeń z notchem i dolnym paskiem gestów.


* **Sprawdzone prymitywy zamiast własnych protez:** Zakaż AI pisania od zera skomplikowanych komponentów dostępnościowych (toasty, comboboxy, modale, datepickery). Narzuć w regułach konkretny, zaufany stack (np. Radix UI / Base UI, Sonner, Motion).

### E. Weryfikacja w przeglądarce i testy „na złamanie”

Nie ufaj kodowi, którego agent nie sprawdził wizualnie:

1. **Audyt na wielu rozdzielczościach:** Wymuszaj sprawdzenie wyrenderowanej strony w headless browserze (np. Playwright / Chrome) na szerokościach desktop (`1440px`), tablet (`768px`) i mobile (`390px`).
2. **Stress-testing skrajnymi danymi (*Break UI*):** Zleć agentowi chwilowe podstawienie w interfejsie:
* bardzo długich nazw użytkowników i tytułów (czy działa `truncate` / zawijanie?),
* jednoliterowych wpisów i pustych stanów (*empty states*),
* ogromnych liczb (np. `999,999+` w licznikach i tabelach),
* wolnego łącza (czy występują skoki układu — *Cumulative Layout Shift*).


3. **Przełącznik wariantów:** Przy ważnych komponentach (np. sekcja Hero, karta cennika) poproś AI o wygenerowanie 2–3 wyraźnie różnych prototypów z prostym przełącznikiem w UI, zamiast iterować w nieskończoność na jednym słabym pomyśle.

---

## 4. Jak zamknąć pętlę: Plik `DESIGN.md`

Największy zwrot z inwestycji w pracy z AI daje utrzymywanie w repozytorium krótkiego pliku `DESIGN.md` (lub sekcji w `AGENTS.md` / `CLAUDE.md`). Po każdej sesji, w której ręcznie poprawiałeś wygląd strony, poproś agenta:

> *„Przejrzyj wszystkie poprawki wizualne, które dziś wprowadziliśmy, i dopisz każdą z nich jako krótką regułę wraz z uzasadnieniem do pliku `DESIGN.md`.”*

Dobry plik `DESIGN.md` powinien zawierać 4 krótkie sekcje:

1. **Tożsamość i ton:** Jaki to produkt, co go wyróżnia, czego kategorycznie unikamy (lista *Anti-patterns*).
2. **Tokeny i hierarchia:** Fonty, skala rozmiarów, zasady użycia kolorów i cieni.
3. **Zasady ruchu i interakcji:** Domyślne czasy, krzywe, zachowanie na mobile.
4. **Dziennik korekt:** Konkretne lekcje z poprzednich sesji (np. *„Nie dawaj cienia na kartach wewnątrz modali — używaj tła o 1 stopień jaśniejszego”*).
````

---

## 5. 2026-12-16 03:30 UTC

````text
Inżynieria ruchu (Motion Engineering) w projektowaniu interfejsów z AI polega na zastąpieniu losowych przejść (`transition: all 0.3s ease`) przewidywalnym systemem fizycznym. Modele językowe bez konkretnych wytycznych często mylą kierunki krzywych, zawyżają czasy trwania albo animują właściwości powodujące layout thrashing.

Poniżej znajduje się praktyczny zestaw reguł, parametrów i gotowych wzorców kodu, które możesz wkleić do promptu lub pliku `DESIGN.md`.

1. Krzywe czasowe i czasy trwania w UI
W interfejsach aplikacyjnych i webowych ruch ma służyć orientacji i potwierdzeniu akcji — nie ma być „kinowy”.

Kluczowe krzywe `cubic-bezier`

* Wejście elementu (`ease-out`): Szybki start, łagodne wyhamowanie. Daje poczucie responsywności od pierwszej klatki.
   * Przykładowa krzywa: `cubic-bezier(0.22, 1, 0.36, 1)` (wyraźne, miękkie wyhamowanie bez wrażenia „klejenia się”).
* Wyjście elementu (`ease-in` / szybkie wygaszenie): Element znikający powinien ustąpić miejsca szybko i dyskretnie, bez długiego „ciągnięcia się” po ekranie.
   * Przykładowa krzywa: `cubic-bezier(0.4, 0, 1, 1)` (często w UI lepiej sprawdza się po prostu krótki `opacity` bez ciężkiego ruchu).
* Przejścia w obrębie tego samego widoku / przesunięcia (`ease-in-out` lub sprężyna): Gdy element zmienia pozycję lub stan w miejscu, łagodny start i koniec zapobiega szarpnięciu.
   * Przykładowa krzywa: `cubic-bezier(0.45, 0, 0.55, 1)` (lub sprężyna w bibliotece animacji).

Budżet czasowy (czasy trwania)

* Mikro-interakcje (przyciski, przełączniki, checkboxy, hover/active): `90ms–160ms`. Powyżej `200ms` interfejs zaczyna sprawiać wrażenie ospałego.
* Elementy pomocnicze (tooltipy, popover, małe dropdowny): `120ms–180ms`.
* Panele, modale, drawery, zmiany widoku: `180ms–280ms` (dla dużych powierzchni lub gestów lepiej sprawdza się fizyka sprężynowa zamiast sztywnego `duration`).
* Przejścia stron / złożone choreografie: Maksymalnie `300ms–400ms`, z krótkimi opóźnieniami kaskadowymi (stagger, np. `25ms–40ms` na element, z twardym limitem łącznym).

2. Reguły, których musisz pilnować u agenta AI

1. Zero `transition: all`: Wymuszaj jawne wymienianie animowanych właściwości (np. `transform, opacity`), aby przypadkowo nie animować kolorów, cieni czy rozmiarów.
2. Tylko `transform` i `opacity` na ścieżce krytycznej: Unikaj animowania `width`, `height`, `top`, `left`, `margin` czy `padding`. Jeśli musisz zmienić rozmiar lub pozycję, używaj `transform` (np. `translate3d`, `scale`) lub dedykowanych mechanizmów layoutowych biblioteki.
3. Przerywalność (Interruptibility): Jeśli użytkownik kliknie zamknięcie modala w trakcie jego otwierania albo przeciągnie drawer i puści go w połowie drogi, animacja musi płynnie przejąć aktualny stan — nigdy nie powinna „przeskoczyć” ani zignorować wejścia.
4. Brak ruchu tam, gdzie liczy się natychmiastowość: Skróty klawiszowe, przełączanie zakładek w narzędziach typu power-user czy przechodzenie między sąsiednimi tooltipami powinny być natychmiastowe lub niemal bezszelestne.
5. Obowiązkowe `prefers-reduced-motion`: Każda reguła ruchu musi mieć bezpieczny wariant dla użytkowników ograniczających animacje.

3. Przykłady kodu dla typowych interakcji UI
A. Przycisk z mikro-reakcją na kliknięcie i obsługą `reduced-motion` (CSS)
CSS





```css
.action-btn {
  transform: translateZ(0) scale(1);
  opacity: 1;
  transition:
    transform 120ms cubic-bezier(0.22, 1, 0.36, 1),
    background-color 140ms cubic-bezier(0.22, 1, 0.36, 1);
}

.action-btn:active {
  transform: translateZ(0) scale(0.97);
}

@media (prefers-reduced-motion: reduce) {
  .action-btn {
    transition: background-color 100ms linear;
  }

  .action-btn:active {
    transform: none;
  }
}
```

B. Popover / menu kontekstowe — szybkie wejście `ease-out` (CSS)
W popoverach dobrze sprawdza się lekkie przesunięcie w osi Y (`4px–6px`) połączone z `opacity`, bez przesadnego skalowania.

CSS





```css
.popover-panel {
  transform-origin: var(--popover-origin, top center);
  transform: translate3d(0, 0, 0) scale(1);
  opacity: 1;
  transition:
    transform 160ms cubic-bezier(0.22, 1, 0.36, 1),
    opacity 120ms cubic-bezier(0.22, 1, 0.36, 1);
}

.popover-panel[data-state="closed"] {
  transform: translate3d(0, -4px, 0) scale(0.98);
  opacity: 0;
  pointer-events: none;
  transition:
    transform 110ms cubic-bezier(0.4, 0, 1, 1),
    opacity 110ms cubic-bezier(0.4, 0, 1, 1);
}

@media (prefers-reduced-motion: reduce) {
  .popover-panel,
  .popover-panel[data-state="closed"] {
    transform: none;
    transition: opacity 80ms linear;
  }
}
```

C. Płynny przełącznik zakładek (Segmented Control / Tabs) w React + Motion
Zamiast przesuwać osobny pasek ręcznie w CSS z ryzykiem rozsynchronizowania szerokości, można oprzeć wskaźnik na wspólnym stanie i sprężynie bez odbicia (bounce):

TypeScript





```typescript
import { motion, MotionConfig } from "motion/react";

type TabItem = { id: string; label: string };

export function SegmentedTabs({
  tabs,
  activeId,
  onChange,
}: {
  tabs: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <div role="tablist" className="relative inline-flex rounded-lg bg-neutral-100 p-1">
        {tabs.map((tab) => {
          const isActive = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(tab.id)}
              className="relative z-10 px-3 py-1.5 text-sm font-medium text-neutral-700 transition-colors"
            >
              {isActive && (
                <motion.span
                  layoutId="activeTabPill"
                  transition={{
                    type: "spring",
                    stiffness: 480,
                    damping: 38,
                    mass: 0.8,
                  }}
                  className="absolute inset-0 -z-10 rounded-md bg-white shadow-xs"
                />
              )}
              <span className={isActive ? "text-neutral-950" : "text-neutral-600"}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </MotionConfig>
  );
}
```

Parametry `stiffness: 480, damping: 38, mass: 0.8` dają sprężynę niemal krytycznie tłumioną (critically damped) — ruch jest szybki i naturalny, ale nie „sprężynuje” wielokrotnie w tę i z powrotem jak zabawka.

D. Przerywalny Drawer / arkusz boczny z gestem przeciągania (React + Motion)
Kluczowe przy gestach jest to, aby zamknięcie reagowało zarówno na położenie, jak i na prędkość przeciągnięcia (velocity), a przerwanie gestu natychmiast oddawało kontrolę użytkownikowi:
TypeScript





```typescript
import { AnimatePresence, motion, MotionConfig, type PanInfo } from "motion/react";

export function RightDrawer({
  open,
  onClose,
  children,
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const handleDragEnd = (_: unknown, info: PanInfo) => {
    const shouldClose = info.offset.x > 120 || info.velocity.x > 600;
    if (shouldClose) {
      onClose();
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={onClose}
              className="fixed inset-0 z-40 bg-black/30"
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 420, damping: 36 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={{ left: 0, right: 0.45 }}
              onDragEnd={handleDragEnd}
              className="fixed top-0 right-0 z-50 h-dvh w-full max-w-md bg-white p-6 shadow-xl"
            >
              {children}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
```

4. Gotowy blok reguł do wklejenia do `DESIGN.md`
Markdown





```markdown
## Motion & Interaction
- Default micro-interaction duration: 120ms–160ms; panels/drawers: 180ms–280ms. Never use `transition: all`.
- Animate `transform` and `opacity` only. Avoid animating layout properties (`width`, `height`, `top`, `left`).
- Use `cubic-bezier(0.22, 1, 0.36, 1)` for UI entrances and critically damped springs (`damping: 36–40`) for interactive/draggable elements.
- Keep animations interruptible; skip transition delays on keyboard shortcuts and adjacent tooltip switches.
- Always support `prefers-reduced-motion` (`@media (prefers-reduced-motion: reduce)` and `<MotionConfig reducedMotion="user">`).
```
````

---

## 6. 2026-12-16 03:32 UTC

````text
[załącznik: Se_dzia_Wanda_-_Landing_Page_3.html] ORAZ na podstawie grafik z pliku wygeneruj 20 dodatkowych upiekszających animowanych lub statycznych assetów
````

---

## 7. 2026-12-16 03:46 UTC

````text
Wyszukał dla designu/fe - zasad jak powinien działać dobry chat
````

---

## 8. 2026-12-16 03:50 UTC

````text
Ok, ale tak, brakuje jej jeszcze samej png Wandy bez tego tła z kółkami oraz różnych jej perspektyw
````

---

## 9. 2026-12-16 03:55 UTC

````text
I spróbuj wygenerować nowe pozy jej samej przyjazne bez tła
````

---

## 10. 2026-12-16 03:58 UTC

````text
Dobra, too olej generowanie obrazów
````

---

## 11. 2026-12-16 03:59 UTC

````text
Tak, usuń
````

---

## 12. 2026-12-16 04:00 UTC

````text
Przygotuj brief dla ilustratora na nowe pozy Wandy
````

---

## 13. 2026-12-16 04:00 UTC

````text
Ma być elelmentem DS
````

---

## 14. 2026-12-16 04:27 UTC

````text
Czy to koniec? Jak tak to przygotuj paczkę ZIP w odpowiednich częściach po maks 10 MB podzielona na sekcje jako /total-handoff:total-handoff
````

---

## 15. Po wiadomości 14

````text
Daj jeszcze prompta do stowrzenia odpowiedniego repo na gg
````

````text
Tutaj
````
