# Benchmark UX: interfejsy AI, LegalTech i usług publicznych dla „Sędzi Wandy”

Data researchu: 2026-12-16. Autor: desk research (agent).

## Metodologia i ograniczenia

- **Narzędzia:** tylko WebSearch (tryb standard). **WebFetch nie działał** w tej sesji: hosty insidegovuk.blog.gov.uk i support.google.com zwróciły błąd DNS (poza dozwoloną siecią). Wszystkie obserwacje pochodzą więc z fragmentów wyników wyszukiwania (snippety i streszczenia stron), nie z pełnej lektury.
- **Brak testów na żywo:** nie logowaliśmy się do żadnego produktu, nie robiliśmy zrzutów ekranu ani nie sprawdzaliśmy aktualnej wersji aplikacji. Przy każdym produkcie status „sprawdzone w źródle” znaczy tylko tyle, że fakt występuje w pierwotnym źródle (help center, blog producenta, dokument urzędowy) widocznym w wynikach wyszukiwania.
- **Rozdzielenie:** sekcja **Obserwacje** zawiera tylko to, co znalazłem w źródłach. Sekcje **Co działa / Ryzyko / Adaptować / Unikać** to **moje hipotezy projektowe** dla Wandy.
- Statusy: **[S]** sprawdzone w źródle pierwotnym · **[W]** niezweryfikowane, tylko opis wtórny · **[N]** nie udało się sprawdzić.

---

## A. Konwersacyjne AI

### 1. ChatGPT (OpenAI)
**Obserwacje:** Czat tymczasowy nie trafia do historii i nie tworzy wspomnień. Personalizację wybiera się przed pierwszą wiadomością, a kopia może być przechowywana do 30 dni ze względów bezpieczeństwa [S]. Pamięć można włączać i wyłączać w Ustawienia > Personalizacja > Pamięć [S]. Kciuk w dół otwiera okno z gotowymi powodami i polem tekstowym; jest też osobna opcja „Report” [S/W]. W rozmowach z ostrym kryzysem OpenAI kieruje do 988 (USA), Samaritans (UK) albo findahelpline.com i zapowiadało przekierowywanie wrażliwych rozmów do modelu „reasoning” (2025) [S]. W 2026 doszła funkcja „Trusted Contact” dla dorosłych [S].
**Co działa:** czat tymczasowy jako jasno nazwany tryb prywatny; kryzys rozwiązany lokalnymi infoliniami, a nie ogólnikiem.
**Ryzyko dla Wandy:** wzorzec „Trusted Contact” i powiadamianie innych wymagają konta, którego Wanda nie ma.
**Adaptować:** feedback dwustopniowy (kciuk, potem opcjonalne powody); przy kryzysie numery właściwe dla danego kraju.
**Unikać:** binarnego kciuka bez cofnięcia (użytkownicy skarżą się na przypadkowe kliknięcia, źródło: forum OpenAI).
**Linki:** https://help.openai.com/en/articles/8914046 · https://help.openai.com/en/articles/8590148-memory-storage-and-retrieval-in-chatgpt · https://openai.com/index/introducing-trusted-contact-in-chatgpt · https://openai.com/form/model-behavior-feedback · https://community.openai.com/t/suggestion-for-improving-thumbs-up-thumbs-down-feedback-system/1228407
**Status:** prywatność i kryzys [S]; wygląd okna feedbacku [W]; dokładnego brzmienia stopki „ChatGPT can make mistakes…” nie potwierdziłem [N].

### 2. Claude (Anthropic)
**Obserwacje:** Czaty incognito nie są zapisywane w historii ani pamięci i są przechowywane 30 dni [S]. Pamięć wyłącza się dla pojedynczej rozmowy w menu „+” [S]. Przy wyszukiwaniu w sieci każda odpowiedź ma klikalne cytaty inline [S]. Klasyfikator samobójstw i samookaleczeń wyświetla baner z pomocą ludzi (zasoby ThroughLine, 170+ krajów). Baner nie pokazuje się ponownie przez ok. 2 godziny, a pod claude.findahelpline.com jest stały dostęp; infolinie nie widzą treści rozmów [S]. Anthropic deklaruje egzekwowanie wymogu 18+ (XII 2025) [S/W]. Studium designu (Pratt, 2026) opisuje duże, wyśrodkowane powitanie zależne od pory dnia [W].
**Co działa:** baner kryzysowy, który nie przerywa rozmowy, ma limit powtórzeń i komunikat o prywatności („infolinia nie widzi rozmowy”).
**Ryzyko:** typografia redakcyjna (szeryfowa, bez dymków) jest opisana tylko w źródłach nieoficjalnych.
**Adaptować:** baner kryzysowy z limitem częstotliwości i stałym linkiem do pomocy w stopce.
**Unikać:** ukrywania informacji o retencji. Wanda powinna jasno napisać, że historia żyje tylko w przeglądarce.
**Linki:** https://support.claude.com/en/articles/12260368-incognito-chats · https://support.claude.com/en/articles/13171706-crisis-helpline-support-in-claude · https://anthropic.com/news/protecting-well-being-of-users · https://support.claude.com/en/articles/10684626-enable-and-use-web-search · https://ixd.prattsi.org/2026/02/design-critique-claude-mobile-app/
**Status:** incognito, cytaty i kryzys [S]; empty state [W].

### 3. Gemini (Google)
**Obserwacje:** Funkcja „Double-check response” sprawdza twierdzenia w Google Search i koloruje je: zielony oznacza treść podobną, inny kolor treść rozbieżną. Link nie musi być źródłem, z którego model faktycznie korzystał [S]. Google zastrzega, że nawet ze źródłami odpowiedź może być błędna [S]. Ekran startowy przeszedł w latach 2024–2026 drogę od „Hello, [imię]” z chipami sugestii, przez „How can I help?” (web, VII 2025) i pionową listę chipów („Where should we start?”, XI 2025), do większego, zmiennego powitania bez chipów (Android, V 2026) [W].
**Co działa:** weryfikacja na poziomie zdania; uczciwe zastrzeżenie, że link ≠ źródło generacji.
**Ryzyko:** kolorowe podświetlenia mogą wyglądać jak „ocena prawdy”, co dla laika jest mylące. Częste zmiany ekranu startowego pokazują, że chipy nie są oczywistym wyborem.
**Adaptować:** przypisanie źródła do konkretnego akapitu lub zdania (u Wandy z korpusu, nie z wyszukiwarki).
**Unikać:** kodowania wiarygodności samym kolorem (dostępność, WCAG).
**Linki:** https://support.google.com/gemini/answer/14143489 · https://9to5google.com/2025/07/23/gemini-web-redesign/ · https://9to5google.com/2025/11/14/gemini-android-homepage-redesign/ · https://androidauthority.com/gemini-app-android-redesign-3668250
**Status:** double-check [S]; ekran startowy [W] (prasa branżowa).

### 4. Le Chat (Mistral)
**Obserwacje:** Pamięć można wyłączyć, jest tryb incognito, a wspomnienia da się edytować lub usuwać z logu. Mistral deklaruje, że Le Chat pokazuje, kiedy coś przywołuje, skąd i dlaczego („klikalne pokwitowania”) [S]. Wyszukiwanie w sieci ma cytaty inline od XI 2024 [S]. Według heise i TechRadar interfejs przemianowano w 2026 na „Vibe” (Chat/Work/Code) [W].
**Co działa:** „pokwitowanie” przy każdym przywołaniu kontekstu, czyli przejrzystość tego, *dlaczego* AI coś wie.
**Ryzyko:** Wanda nie ma pamięci po stronie serwera, więc wzorzec pasuje tylko w wersji lokalnej.
**Adaptować:** gdy Wanda korzysta z wcześniejszej wypowiedzi użytkownika („wspomniałeś, że masz 19 lat”), pokazać to wprost.
**Unikać:** ukrytej personalizacji.
**Linki:** https://mistral.ai/news/memory/ · https://mistral.ai/news/le-chat-mcp-connectors-memories · https://techcrunch.com/2025/02/06/mistral-releases-its-ai-assistant-on-ios-and-android · https://heise.de/-11312502
**Status:** pamięć i incognito [S]; rebranding [W]; wygląd UI [N].

---

## B. Odpowiedzi ze źródłami

### 5. Perplexity
**Obserwacje (teardowny, nie dokumentacja):** Odpowiedź ma nagłówki, punktory i numerowane cytaty przy twierdzeniach. Pasek akcji zawiera stos favikon z liczbą źródeł („10 sources”). Kliknięcie otwiera boczny panel, a odpowiedź pozostaje widoczna. Po odpowiedzi pojawiają się pytania powiązane [W]. Według opisów wtórnych help center wspomina etykiety domen „Government/Academic/Trusted” [W].
**Co działa:** kolejność odpowiedź → źródła → pytania uzupełniające; panel źródeł, który nie zasłania treści.
**Ryzyko:** NN/g: użytkownicy rzadko klikają cytaty i nadmiernie ufają odpowiedziom, które *wyglądają* na dobrze udokumentowane.
**Adaptować:** licznik źródeł plus panel lub arkusz (bottom sheet na mobile) z fragmentem przepisu.
**Unikać:** favikon i domen jako jedynego sygnału jakości; u Wandy źródła to akty prawne, więc liczy się nazwa i artykuł.
**Linki:** https://aiuxplayground.com/teardowns/perplexity/citations · https://ai-design-patterns.pages.dev/teardowns/perplexity/output · https://nngroup.com/articles/explainable-ai/
**Status:** [W]. Help center Perplexity nie pojawił się w wynikach [N].

### 6. NotebookLM (w 2026 możliwy rebranding na „Gemini Notebook”)
**Obserwacje:** Cytaty to bezpośrednie cytaty ze źródeł. Najechanie kursorem pokazuje pełny fragment, a kliknięcie przenosi do miejsca w dokumencie [S]. System sugeruje pytania na podstawie rozmowy i źródeł, a startowe propozycje stoją pod polem czatu [S]. Odpowiedź można „Zapisać do notatki” z zachowaniem klikalnych cytatów [S]. Rozmowy nie są zapisywane automatycznie [S/W]. Kciuki oceniają odpowiedź, a kciuk w dół ma ścieżkę „Offensive/unsafe” [S/W].
**Co działa:** cytat = dosłowny fragment źródła; to najsilniejszy wzorzec dla korpusu Wandy.
**Ryzyko:** hover nie działa na dotyku; na mobile potrzebny jest tap i arkusz.
**Adaptować:** tap w przypis otwiera arkusz z dosłownym brzmieniem przepisu, nazwą aktu, artykułem i datą „stan prawny na”. Do tego „zapisz odpowiedź” lokalnie (PDF lub notatka).
**Unikać:** parafrazy udającej cytat.
**Linki:** https://support.google.com/notebooklm/answer/14276569?hl=en · https://support.google.com/notebooklm/answer/16179559?hl=en · https://www.computerworld.com/article/3712691/google-notebooklm-generative-ai-notes-app.html
**Status:** [S] (help center przez snippety); rebranding [W].

---

## C. Przyjazne konwersacyjne

### 7. Pi (Inflection)
**Obserwacje:** Aplikacja nadal jest dostępna [S, App Store]. Recenzje opisują ciepłe kolory, czystą typografię, minimalizm i kilka głosów do wyboru; ich liczba różni się między źródłami (4/6/8) [W]. Użytkownicy chwalą ciepły ton, ale część krytykuje „przesłodzone” potakiwanie [W]. Od 2024, po odejściu zespołu do Microsoftu, Pi ma limity użycia, a firma przesunęła się w stronę enterprise [S/W].
**Co działa:** interfejs, w którym jest tylko rozmowa.
**Ryzyko:** walidacja emocji bez treści; dla Wandy ciepło nie może zastępować konkretów prawnych.
**Adaptować:** spokojna, ciepła paleta i oszczędny chrome UI.
**Unikać:** sykofancji („masz całkowitą rację”) w sprawach prawnych.
**Linki:** https://apps.apple.com/us/app/pi-your-personal-ai/id6445815935 · https://inflection.ai/the-future-of-pi · https://www.techradar.com/computing/artificial-intelligence/pi-is-a-friendlier-cosier-alternative-to-chatgpt-whether-thats-a-good-thing-depends-on-you
**Status:** [W]. Układu (dymki czy otwarta typografia) nie sprawdziłem [N].

### 8. Wysa
**Obserwacje:** Przycisk SOS jest na ekranie głównym. Prowadzi do lokalnych infolinii, zachęca do kontaktu, potem dopytuje, czy użytkownik zadzwonił; oferuje też plan bezpieczeństwa i ćwiczenia uziemiające [S, materiały firmy]. Eskalację uruchamia wykrycie w rozmowie, badania przesiewowe, nastrój albo przycisk [S]. Według badania Wysa (ok. 19 tys. osób) AI wykryło 82% przypadków kryzysu, ale tylko 2,4% osób zadzwoniło na infolinię [S, dane własne firmy]. Awatar pingwina ma być „empatyczny jak przyjaciel”, neutralny płciowo i nie kojarzyć się z robotem [W].
**Co działa:** stale widoczne wyjście kryzysowe niezależne od AI; follow-up po skierowaniu.
**Ryzyko:** pingwin to maskotka, czyli sprzeczność z personą Wandy. Niska skuteczność samego odsyłania do infolinii.
**Adaptować:** stały przycisk „Potrzebuję pomocy teraz” poza czatem plus kroki uziemiające i jedno pytanie kontrolne.
**Unikać:** zwierzęcej maskotki; polegania wyłącznie na numerze telefonu.
**Linki:** https://www.wysa.com/role-of-ai-in-sos · https://blogs.wysa.io/blog/wysa-news/ai-detects-82-of-mental-health-app-users-in-crisis-finds-wysas-global-study-released-on-the-role-of-ai-to-detect-and-manage-distress · https://appshunter.io/editorials/1614514977
**Status:** SOS [S] (źródło firmowe); uzasadnienie pingwina [W].

### 9. Woebot (aplikacja konsumencka wycofana)
**Obserwacje:** **Potwierdzone:** aplikację wyłączono 30.06.2025. Historię można było pobrać do 30.06, a dane zanonimizowano do 31.07. Powód według założycielki: koszt i trudność ścieżki FDA. Woebot działa dalej tylko przez organizacje z kodem dostępu [S, prasa branżowa]. Historyczny design: robot, który podkreśla, że jest robotem; odpowiedzi głównie przyciskami; treści w pełni skryptowane i zatwierdzane przez klinicystów [W].
**Co działa:** przyciski szybkiej odpowiedzi obniżają wysiłek u zestresowanych osób; jawna „nieludzkość”.
**Ryzyko:** zamknięcie pokazuje ryzyko regulacyjne produktów wrażliwych. Skrypty bywały przewidywalne.
**Adaptować:** quick replies jako opcja obok wolnego tekstu; możliwość eksportu historii przed usunięciem.
**Unikać:** obietnic „terapii”.
**Linki:** https://www.statnews.com/2025/07/02/woebot-mental-health-chatbot-shuts-down-founder-says-ai-moving-faster-than-regulators/ · https://www.mobihealthnews.com/news/woebot-health-shutting-down-its-app · https://uxwritinghub.com/woebot-case-study-in-conversation-design-for-mental-health-products/
**Status:** zamknięcie [S]; design [W] (historyczny).

---

## D. LegalTech

### 10. Harvey
**Obserwacje:** Panel źródeł przeprojektowano w XI 2025: ikony typów źródeł, wyszukiwarka, synchronizacja z wątkiem (zmiana tylko wizualna) [S, release notes]. W 2026 doszły cytaty w dokumencie (Word) oraz Brief Cite Check: sprawdzanie każdego cytatu w piśmie z orzeczeniem i propozycja korekty [S]. Blog Harveya argumentuje, że „same cytaty nie wystarczą”, i proponuje ścieżkę audytu [S].
**Co działa:** ikony typu źródła; cytat prowadzi do konkretnego fragmentu.
**Ryzyko:** produkt dla prawników, o dużej gęstości informacji; nieprzenośny do 1:1 dla 18-latka.
**Adaptować:** ikona typu źródła (ustawa / rozporządzenie / orzeczenie / poradnik urzędowy); wewnętrzna kontrola, czy cytat faktycznie występuje w korpusie.
**Unikać:** profesjonalnej gęstości UI.
**Linki:** https://eu.help.harvey.ai/release-notes/improved-sources-experience · https://help.harvey.ai/release-notes/in-document-citations · https://www.harvey.ai/blog/us-case-law-citator-and-brief-cite-check
**Status:** [S] (materiały producenta; UI niewidziane).

### 11. Legal Aid NSW / LawAccess NSW
**Obserwacje:** **Nie znalazłem publicznego chatbota „Ask” Legal Aid NSW.** Znalazłem: BetterSearch (I 2025), czyli AI dla pracowników LawAccess, a nie dla publiczności; webchat LawAccess z pracownikami (2026); nową stronę łączącą Legal Aid NSW i LawAccess; portal klienta planowany na koniec 2025 [S/W]. Chatbot NALA to projekt Marrickville Legal Centre (2020), nie Legal Aid NSW [W].
**Co działa:** AI jako kopilot ludzi, a nie bezpośredni doradca; to ostrożny wzorzec instytucji pomocy prawnej.
**Ryzyko:** brak publicznego wzorca do benchmarku.
**Adaptować:** wyraźna ścieżka „porozmawiaj z człowiekiem” (u Wandy: lista bezpłatnych punktów nieodpłatnej pomocy prawnej).
**Unikać:** sugerowania, że istnieje „Ask Legal Aid NSW”.
**Linki:** https://www.legalaid.nsw.gov.au/about-us/news/media-releases/2026-03-06-lawaccess-25-year-anniversary · https://www.legalaid.nsw.gov.au/about-us/news/other-news/legal-aid-nsw-launches-new-website · https://clcnsw.org.au/marrickville-legal-centre-pioneering-ai-innovate-access-justice
**Status:** [N] dla chatbota; reszta [S/W].

### 12. LawHelp Interactive + A2J Author
**Obserwacje:** LHI (Pro Bono Net) prowadzi przez wywiad i generuje pakiet dokumentów do zapisania lub druku; formularze projektują lokalne organizacje pomocy prawnej i sądy [S]. A2J Author: **awatar-przewodnik prowadzi użytkownika wirtualną ścieżką do budynku sądu i zadaje pytania jedno po drugim**; interfejs ma być „bardzo prosty” [S/W, CALI i artykuł naukowy]. CALI podaje ponad 7 mln użyć od 2005 [S].
**Co działa:** to najbliższy precedens Wandy, czyli postać-przewodnik + jedno pytanie na ekran + metafora drogi z widocznym celem.
**Ryzyko:** dosłowna grafika ścieżki może trącić infantylizmem.
**Adaptować:** pasek „gdzie jestem w drodze” (np. 1 Sytuacja → 2 Prawa → 3 Kroki → 4 Gdzie po pomoc) z Wandą jako przewodniczką.
**Unikać:** metafory sądu jako celu, bo budzi lęk; lepiej „plan działania”.
**Linki:** https://cali.org/faq/15690 · https://kentlaw.iit.edu/institutes-centers/center-for-access-to-justice-and-technology/a2j-author · https://support.lawhelpinteractive.org/hc/en-us/articles/221936468-About-Us · https://core.ac.uk/download/267161689.pdf
**Status:** [S/W]. Aktualnego wyglądu nie widziałem [N].

### 13. DoNotPay
**Obserwacje:** FTC przyjęła ostateczny nakaz (głosowanie 5-0, 16.01.2025, ogłoszony 11.02.2025): 193 000 USD i zakaz reklamowania, że usługa działa jak prawnik, bez dowodów. Wcześniej firma reklamowała się jako „pierwszy robot-prawnik na świecie” [S].
**Co działa:** nic do adaptacji w UI; to lekcja z obszaru claimów.
**Ryzyko:** sugerowanie, że AI = prawnik albo sędzia. **Persona „Sędzia” wymaga szczególnej ostrożności**, bo nazwa może sugerować władzę orzeczniczą.
**Adaptować:** stały mikrocopy: „Wanda to postać edukacyjna AI, nie sędzia i nie prawnik.”
**Unikać:** obietnic wyniku sprawy i języka „wygraj”.
**Linki:** https://ftc.gov/system/files/ftc_gov/pdf/2323042_donotpay_decision_and_order_0.pdf · https://www.ftc.gov/system/files/ftc_gov/pdf/2323042_donotpay_letters_to_commenters.pdf
**Status:** [S].

---

## E. Usługi publiczne

### 14. GOV.UK Design System
**Obserwacje:** Wzorzec „Step by step navigation” łączy wytyczne i transakcje w kroki z wyraźnym początkiem i końcem. Kodu nie ma w govuk-frontend, a design jest nieedytowalny [S]. Komponent „Warning text” służy do ostrzegania o ważnych rzeczach, np. konsekwencjach prawnych działania lub zaniechania [S]. Wytyczne wtórne radzą używać go oszczędnie, bo inaczej przestaje działać [W].
**Co działa:** sprawdzone, dostępne komponenty dla ścieżek prawnych.
**Ryzyko:** surowa estetyka urzędowa kłóci się z „Jesteś wśród przyjaciół”.
**Adaptować:** step-by-step jako „mapa sprawy” obok czatu; warning text wyłącznie dla terminów i skutków prawnych.
**Unikać:** nadużywania ostrzeżeń, które zwiększają lęk.
**Linki:** https://design-system.service.gov.uk/patterns/step-by-step-navigation · https://design-system.service.gov.uk/components/warning-text
**Status:** [S].

### 15. GOV.UK Chat
**Obserwacje:** Odpowiada wyłącznie na podstawie treści GOV.UK i przy każdej odpowiedzi linkuje użyte strony [S]. Regulamin: przed działaniem trzeba zweryfikować informację; nie należy wpisywać danych osobowych; automatyczny filtr usuwa część z nich, ale „nie jest kompletny” [S]. Projekt webowy (2024): testy wykazały przecenianie trafności z powodu zaufania do marki GOV.UK. Priorytetem stało się, by ostrzeżenia były *zauważone i zrozumiane*. Wprowadzono komponent „check this answer”, awatar, etykietę „experimental”, animacje i emoji w powitaniu; żółty kolor odbierano jako przyjazny [S, snippety]. Aplikacja (VIII 2026): **usunięto awatar**, by oszczędzić miejsce na mobile, a wiadomości rozróżnia kolor i kontrast; jest stan ładowania [S]. Pilotaże: 10 136 osób, 23 838 pytań; 73% uznało Chat za użyteczny; średnio 10,7 s na odpowiedź (priorytet trafności) [S].
**Co działa:** grounding w zamkniętym korpusie, linki do źródeł, testowanie rozumienia ostrzeżeń.
**Ryzyko:** ten sam efekt marki: ilustrowana „sędzia” może zwiększać nadmierne zaufanie.
**Adaptować:** komponent „Sprawdź tę odpowiedź”; filtr danych osobowych z jawnym komunikatem; na mobile mała postać w nagłówku zamiast awatara przy każdej wiadomości.
**Unikać:** długiego czekania bez informacji o postępie.
**Linki:** https://www.gov.uk/guidance/about-govuk-chat · https://www.gov.uk/guidance/govuk-chat-terms-and-conditions · https://insidegovuk.blog.gov.uk/2024/11/28/how-were-designing-gov-uk-chat/ · https://insidegovuk.blog.gov.uk/2026/08/19/designing-gov-uk-chat-for-the-gov-uk-app/ · https://insidegovuk.blog.gov.uk/2026/03/16/5-things-we-learned-testing-gov-uk-chat-an-ai-assistant-for-government · https://www.gov.uk/algorithmic-transparency-records/dsit-gov-dot-uk-chat
**Status:** [S] przez snippety; pełnych artykułów nie przeczytałem (fetch zablokowany).

### 16. mObywatel – wirtualny asystent
**Obserwacje:** Uruchomiony 31.12.2025 na polskim modelu PLLuM, po pilotażu na ok. 5% użytkowników [S/W]. Według ministerstwa odpowiada „szybko, automatycznie i ze źródłami” [S]. Baza wiedzy obejmuje wyłącznie oficjalne źródła (gov.pl, info.mobywatel.gov.pl), a odpowiedź zawiera link do źródła [W]. Asystent nie przechowuje historii czatu, nie ma dostępu do danych osobowych i ma wąski zakres (bez przepisów kulinarnych czy pogody) [S/W]. Test prasowy wskazał błędną odpowiedź opartą na nieadekwatnym artykule z 2020 roku [W].
**Co działa:** polski precedens: zamknięty korpus urzędowy, link do źródła, brak historii, jasno zawężony zakres.
**Ryzyko:** link do źródła nie chroni przed nietrafnym dopasowaniem; potrzebna data aktualności.
**Adaptować:** komunikat o zakresie („Rozmawiam tylko o alimentach…”) i grzeczne odmowy spoza tematu.
**Unikać:** cytowania nieaktualnych materiałów bez daty.
**Linki:** https://www.gov.pl/web/cyfryzacja/nowa-usluga-w-mobywatelu-wirtualny-asystent-ulatwi-korzystanie-z-uslug-publicznych · https://android.com.pl/tech/1009487-wirtualny-asystent-mobywatel-bledy/ · https://spidersweb.pl/2025/12/mobywatel-asystent-sztuczna-inteligencja-dla-wszystkich.html
**Status:** [S] dla komunikatu ministerstwa; UI (disclaimer, oceny) [N].

### 17. obywatel.gov.pl / gov.pl (karty usług)
**Obserwacje:** Strona porządkuje usługi według zdarzeń życiowych, a nie resortów, i stawia na prosty język: ile kosztuje, jakie dokumenty, gdzie się zgłosić [W, komunikat urzędu wojewódzkiego]. Istnieje „Standard opisu e-usługi” COI [S, sam dokument]. Strona „Uzyskaj świadczenia z funduszu alimentacyjnego” jest na gov.pl [S, tytuł]. Według lokalnego przewodnika wniosek można złożyć m.in. przez Emp@tię i mObywatela [W].
**Co działa:** struktura „kto / co przygotować / gdzie / ile kosztuje”.
**Ryzyko:** suchość; brak wsparcia emocjonalnego.
**Adaptować:** Wanda kończy odpowiedź linkiem „oficjalna karta usługi na gov.pl” jako kolejnym krokiem.
**Unikać:** dublowania treści urzędowych bez daty.
**Linki:** https://www.gov.pl/web/gov/uzyskaj-swiadczenia-z-funduszu-alimentacyjnego · https://www.gov.pl/documents/4142209/4143976/Standard_opisu_e_uslugi.pdf · https://www.kielce.uw.gov.pl/pl/biuro-prasowe/aktualnosci/9621,Nowa-inicjatywa-dla-obywateli.pdf
**Status:** [W]. Faktycznych nagłówków kart nie sprawdziłem [N].

---

## F. Redukcja stresu i edukacja

### 18. Headspace – Ebb
**Obserwacje:** Projektanci nie chcieli, by „AI było niewidoczne”, a testy sprawdzały, czy użytkownicy rozumieją, że rozmawiają z AI. Ton ma „słuchać, ale nie być zbyt wesoły” [S, blog Figmy]. Ebb nie zastępuje opieki ludzkiej, nie diagnozuje i nie daje porad klinicznych [S]. Rekomenduje treści z biblioteki Headspace i czeka na sygnał użytkownika [S/W]. Ma system bezpieczeństwa kierujący do dalszej pomocy przy ryzyku samobójczym, samookaleczeniach i przemocy [S]. Jest dostępny tylko dla 18+ (strony Headspace różnią się co do krajów) [S].
**Co działa:** postać bez maskotkowości, „spokojna, nie radosna”; jawność AI; przemoc jako wyzwalacz bezpieczeństwa.
**Ryzyko:** stonowany ton bez energii może wydać się chłodny.
**Adaptować:** zasada tonu Wandy: ciepło bez entuzjazmu; po odpowiedzi proponować materiał lub krok, ale nie narzucać.
**Unikać:** wykrzykników i emoji w trudnych tematach.
**Linki:** https://www.figma.com/blog/headspace-ebb-ai-companion/ · https://help.headspace.com/hc/en-us/articles/29918571453211-Can-Ebb-replace-my-therapist-or-mental-health-coach · https://headspace.com/ai · https://www.headspace.com/ebb
**Status:** [S] (źródła firmowe).

### 19. Calm
**Obserwacje:** **Nie znalazłem czatbota AI firmy Calm.** W 2025 wystartowała osobna aplikacja Calm Sleep (IX 2025), a w 2026 program dźwiękowy „Shift”. „Calm AI” na Product Hunt wygląda na produkt niezwiązany z firmą [S/W].
**Co działa:** krótkie, zamknięte programy „na teraz”.
**Ryzyko / Adaptować:** dla Wandy najwyżej ćwiczenie oddechowe w trybie kryzysowym lub przed trudną lekturą.
**Unikać:** mylenia z „CALM” (brytyjska organizacja charytatywna, krytyczna wobec czatbotów zdrowia psychicznego).
**Linki:** https://techcrunch.com/2025/09/16/calm-launches-standalone-ios-app-for-sleep-support · https://www.calm.com/blog/shift · https://www.techradar.com/ai-platforms-assistants/if-ai-is-the-only-place-people-feel-heard-thats-a-societal-problem-why-one-charity-is-pushing-back-on-mental-health-chatbots
**Status:** [S/W]; czat AI [N] (prawdopodobnie nie istnieje).

### 20. Khan Academy – Khanmigo
**Obserwacje:** Tutor prowadzi wskazówkami, pytaniami i wyjaśnieniami [S]. Moderacja flaguje wulgaryzmy, przemoc lub groźby („nawet żartem”), treści seksualne, samookaleczenia i nękanie; łączy LLM z przeglądem ludzkim [S]. Alerty dwustopniowe: zwykłe trafiają do nauczyciela, poważne do administratorów. Khan przyznaje, że system czasem flaguje treści niewinne [S].
**Co działa:** sokratejskie prowadzenie zamiast gotowca, czyli edukacja, a nie porada; jawne przyznanie fałszywych alarmów.
**Ryzyko:** nadzór dorosłych nie pasuje do 18+ bez kont; fałszywy alarm kryzysowy może zawstydzić.
**Adaptować:** pytania doprecyzowujące przed odpowiedzią; łagodny komunikat przy fałszywym alarmie („Jeśli źle zrozumiałam, wróćmy do tematu”).
**Unikać:** karzącego tonu moderacji.
**Linki:** https://support.khanacademy.org/hc/en-us/sections/13860244474893-Safety-and-Best-Practices · https://www.commonsensemedia.org/ai-ratings/khanmigo
**Status:** [S] (help center przez snippety); wygląd UI [N].

---

## G. Dodatkowe przykłady

### 21. Civil Resolution Tribunal – Solution Explorer (Kolumbia Brytyjska)
**Obserwacje:** To pierwszy krok procedury: proste pytania i spersonalizowane informacje prawne oraz opcje działania; „guided pathway”, plain English, szablony; treści przeglądają członkowie trybunału, a zmiany wynikają z feedbacku i analityki [W, głównie opisy z lat 2016–2018].
**Adaptować:** kończyć „opcjami” (rozmowa, mediacja, wniosek, sąd), a nie jedną rekomendacją; przegląd treści przez prawników z datą.
**Unikać:** drzew decyzyjnych bez wyjścia „nie wiem”.
**Linki:** https://info.legalaid.bc.ca/links/solution-explorer-civil-resolution-tribunal · https://cbabc.org/BarTalk/Articles/2018/April/Features/What-is-the-Solution-Explorer
**Status:** [W].

### 22. Beagle+ (People’s Law School, Kanada)
**Obserwacje:** RAG na własnych treściach organizacji. Publiczny start w II 2024 dopiero po osiągnięciu 99% trafności w testach (70% w IV 2023) [S, blog organizacji]. Prawnicy przeglądali każdą rozmowę. W 2025 opublikowano zestaw 42 pytań testowych; zastosowano rubryki Stanford Legal Design Lab [S].
**Adaptować:** publiczny zestaw testowy i próg jakości przed startem; to argument zaufania do pokazania w „O Wandzie”.
**Unikać:** startu bez mierzalnego progu.
**Linki:** https://peopleslawschool.ca/news/beagle-fetches-access-to-justice · https://www.peopleslawschool.ca/news/testing-genai-chatbot/ · https://www.peopleslawschool.ca/about/beagle/
**Status:** [S] (UI niewidziany).

### 23. Citizens Advice – Caddy
**Obserwacje:** Kopilot dla doradców, a nie dla publiczności. Korzysta tylko z GOV.UK i bazy Citizens Advice; każdą odpowiedź zatwierdza superwizor [W/S]. Wstępne RCT: 80% odpowiedzi nadawało się do przekazania bez poprawek [W, liczby od twórców].
**Adaptować:** „human in the loop” przy aktualizacji korpusu Wandy.
**Unikać:** przenoszenia wyników kopilota na kontekst B2C.
**Linki:** https://scvo.scot/p/97562/2025/03/10/building-caddy-an-ai-support-tool-for-advisor-teams · https://justiceinnovation.law.stanford.edu/tag/caddy/
**Status:** [W].

### 24. Duolingo – Lily i obsada postaci
**Obserwacje:** Postacie mają zróżnicowany wiek, pochodzenie i osobowość oraz wspólny język wizualny z Duo [S, blog Duolingo]. Zespół pytał, „jak bardzo deadpan może być Lily, nie szkodząc nauce” [S].
**Adaptować:** spisana „biblia postaci” Wandy z granicami tonu (ile humoru, kiedy wcale).
**Unikać:** grywalizacji i presji (serie, poczucie winy), bo nie pasują do tematu.
**Linki:** https://blog.duolingo.com/building-character/ · https://blog.duolingo.com/character-voices · https://blog.duolingo.com/duolingo-female-character-origin-stories
**Status:** [S].

### 25. Ada Health
**Obserwacje:** Format czatu pytanie–odpowiedź; ton „przyjazny, a zarazem autorytatywny”. **Jeśli użytkownik zgłosi poważny objaw, ocena natychmiast się zatrzymuje** i pojawia się informacja o konieczności pomocy [S, instrukcja użytkowania]. Wynikiem jest raport [S].
**Adaptować:** „twarde przerwanie” flow edukacyjnego przy sygnałach przemocy lub gróźb; podsumowanie rozmowy do zapisania lokalnie.
**Unikać:** kontynuowania quizu po sygnale zagrożenia.
**Linki:** https://ada.com/ifu/ada-assess/1/ · https://www.mobihealthnews.com/news/emea/ada-healths-chief-medical-officer-ai-and-building-trust-digital-health-tools
**Status:** [S]; tempo „jedno pytanie na ekran” [N].

---

## Wzorce przekrojowe (hipotezy dla Wandy)

1. **Zamknięty korpus + link do źródła przy każdej odpowiedzi:** GOV.UK Chat, mObywatel, Beagle+, Caddy, NotebookLM.
2. **Cytat = dosłowny fragment, otwierany tapnięciem:** NotebookLM (hover/klik), Harvey (fragment dokumentu), Perplexity (panel boczny). Na mobile: arkusz z przepisem, artykułem i datą „stan prawny na”.
3. **Ostrzeżenie o błędach musi być zauważone i zrozumiane, nie tylko obecne:** GOV.UK Chat („check this answer”), Gemini (double-check), NN/g (nadmierne zaufanie do cytatów).
4. **Efekt marki zwiększa nadmierne zaufanie:** GOV.UK Chat, DoNotPay (FTC). Dla „Sędzi” Wandy potrzebny stały mikrocopy „postać AI, nie sędzia, nie prawnik”.
5. **Jawność AI zaprojektowana, nie ukryta:** Ebb („nie chcieliśmy, by AI było niewidoczne”), Woebot (robot mówi, że jest robotem), GOV.UK Chat („experimental”). Spełnia też art. 50 AI Act.
6. **Postać bez maskotkowości:** Ebb (spokój, nie radość), A2J Author (przewodnik na ścieżce), Duolingo (biblia postaci). Kontrprzykład: pingwin Wysa.
7. **Na mobile postać schodzi z dymków:** GOV.UK Chat usunął awatar i zastąpił go kolorem i kontrastem. Wanda: obecność w nagłówku lub ekranie startowym, nie przy każdej wiadomości.
8. **Prowadzenie krok po kroku z widocznym celem:** GOV.UK step-by-step, A2J Author, CRT Solution Explorer, LawHelp Interactive.
9. **Stałe wyjście kryzysowe poza AI:** Wysa (SOS na ekranie głównym), Claude (baner + stały link + limit powtórzeń), ChatGPT (lokalne infolinie). Dla Polski: 112 i lokalne telefony zaufania (do zweryfikowania osobno).
10. **Twarde przerwanie flow przy sygnale zagrożenia:** Ada (stop oceny), Ebb (routing przy przemocy), Khanmigo (przemoc i groźby „nawet żartem”).
11. **Kryzys to więcej niż numer telefonu:** Wysa (plan bezpieczeństwa, uziemienie, follow-up; tylko 2,4% dzwoni).
12. **Tryb prywatny nazwany wprost, z informacją o retencji:** ChatGPT (czat tymczasowy), Claude (incognito, 30 dni), Le Chat (incognito), mObywatel (bez historii). Wanda: „Historia tylko na tym urządzeniu · Usuń wszystko” jednym tapnięciem.
13. **Ostrzeżenie przed wpisywaniem danych osobowych + filtr:** GOV.UK Chat (filtr „niekompletny”), mObywatel (brak dostępu do danych).
14. **Feedback dwustopniowy:** ChatGPT, NotebookLM (kciuk, potem powód lub „unsafe”). Dodać cofnięcie oceny.
15. **Sugestie startowe i follow-upy, ale nie jako jedyna droga:** ChatGPT/Claude/Gemini (prompt starters), NotebookLM (sugestie z kontekstu), Perplexity (pytania powiązane). Gemini usuwa i przywraca chipy, czyli wartość zależy od kontekstu; dla nieznających żargonu raczej wartościowe.

---

## Fakty do sprawdzenia

- Pełna treść postów GOV.UK (XI 2024, III 2026, VIII 2026): czytałem tylko snippety, a WebFetch był zablokowany. Do sprawdzenia: wygląd stanu ładowania, brzmienie powitania, komponent „check this answer”.
- Dokładne brzmienie stopek „może popełniać błędy” w ChatGPT, Claude, Gemini, mObywatelu: nie potwierdziłem.
- mObywatel: czy UI ma oceny odpowiedzi, disclaimer AI, datę aktualności; czy linki do źródeł są przy każdej odpowiedzi (opis wtórny).
- Rebranding Le Chat → „Vibe” (V 2026) oraz NotebookLM → „Gemini Notebook” (2026): po jednym źródle wtórnym każdy.
- Czy Legal Aid NSW ma jakiekolwiek publiczne narzędzie AI typu „Ask”: nie znalazłem.
- Czy Calm ma czatbota AI: nie znalazłem; prawdopodobnie nie ma.
- Pi: liczba głosów (4/6/8), układ wiadomości, aktualna dostępność w sklepach.
- Typografia Claude (szeryf w treści czatu): tylko źródła nieoficjalne.
- Perplexity: brzmienie help center o etykietach „Government/Academic/Trusted” (tylko cytaty wtórne).
- Ebb: kraje dostępności (strony Headspace są sprzeczne: tylko USA vs USA/UK/AU/CA).
- Liczby z badań firmowych (Wysa 82% i 2,4%, Ebb 64%, Caddy 80%, Beagle+ 99%) to dane własne producentów.
- Aktualna struktura kart usług na obywatel.gov.pl / gov.pl i aktualny limit świadczenia z funduszu alimentacyjnego (nie dotyczy UI, ale korpusu).
- Status „Trusted Contact” ChatGPT i przekierowywania rozmów kryzysowych: tylko zapowiedzi OpenAI.

---

## Źródła

- https://help.openai.com/en/articles/8914046
- https://help.openai.com/en/articles/8590148-memory-storage-and-retrieval-in-chatgpt
- https://openai.com/index/introducing-trusted-contact-in-chatgpt
- https://openai.com/form/model-behavior-feedback
- https://community.openai.com/t/suggestion-for-improving-thumbs-up-thumbs-down-feedback-system/1228407
- https://support.claude.com/en/articles/12260368-incognito-chats
- https://support.claude.com/en/articles/13171706-crisis-helpline-support-in-claude
- https://anthropic.com/news/protecting-well-being-of-users
- https://support.claude.com/en/articles/10684626-enable-and-use-web-search
- https://ixd.prattsi.org/2026/02/design-critique-claude-mobile-app/
- https://support.google.com/gemini/answer/14143489
- https://9to5google.com/2025/07/23/gemini-web-redesign/
- https://9to5google.com/2025/11/14/gemini-android-homepage-redesign/
- https://androidauthority.com/gemini-app-android-redesign-3668250
- https://mistral.ai/news/memory/
- https://mistral.ai/news/le-chat-mcp-connectors-memories
- https://techcrunch.com/2025/02/06/mistral-releases-its-ai-assistant-on-ios-and-android
- https://heise.de/-11312502
- https://aiuxplayground.com/teardowns/perplexity/citations
- https://ai-design-patterns.pages.dev/teardowns/perplexity/output
- https://aiuxplayground.com/pattern/prompt-starters
- https://nngroup.com/articles/explainable-ai/
- https://www.nngroup.com/articles/prompt-suggestions/
- https://support.google.com/notebooklm/answer/14276569?hl=en
- https://support.google.com/notebooklm/answer/16179559?hl=en
- https://www.computerworld.com/article/3712691/google-notebooklm-generative-ai-notes-app.html
- https://apps.apple.com/us/app/pi-your-personal-ai/id6445815935
- https://inflection.ai/the-future-of-pi
- https://www.techradar.com/computing/artificial-intelligence/pi-is-a-friendlier-cosier-alternative-to-chatgpt-whether-thats-a-good-thing-depends-on-you
- https://www.wysa.com/role-of-ai-in-sos
- https://blogs.wysa.io/blog/wysa-news/ai-detects-82-of-mental-health-app-users-in-crisis-finds-wysas-global-study-released-on-the-role-of-ai-to-detect-and-manage-distress
- https://appshunter.io/editorials/1614514977
- https://www.statnews.com/2025/07/02/woebot-mental-health-chatbot-shuts-down-founder-says-ai-moving-faster-than-regulators/
- https://www.mobihealthnews.com/news/woebot-health-shutting-down-its-app
- https://uxwritinghub.com/woebot-case-study-in-conversation-design-for-mental-health-products/
- https://eu.help.harvey.ai/release-notes/improved-sources-experience
- https://help.harvey.ai/release-notes/in-document-citations
- https://www.harvey.ai/blog/us-case-law-citator-and-brief-cite-check
- https://www.legalaid.nsw.gov.au/about-us/news/media-releases/2026-03-06-lawaccess-25-year-anniversary
- https://www.legalaid.nsw.gov.au/about-us/news/other-news/legal-aid-nsw-launches-new-website
- https://clcnsw.org.au/marrickville-legal-centre-pioneering-ai-innovate-access-justice
- https://cali.org/faq/15690
- https://kentlaw.iit.edu/institutes-centers/center-for-access-to-justice-and-technology/a2j-author
- https://support.lawhelpinteractive.org/hc/en-us/articles/221936468-About-Us
- https://core.ac.uk/download/267161689.pdf
- https://ftc.gov/system/files/ftc_gov/pdf/2323042_donotpay_decision_and_order_0.pdf
- https://www.ftc.gov/system/files/ftc_gov/pdf/2323042_donotpay_letters_to_commenters.pdf
- https://design-system.service.gov.uk/patterns/step-by-step-navigation
- https://design-system.service.gov.uk/components/warning-text
- https://www.gov.uk/guidance/about-govuk-chat
- https://www.gov.uk/guidance/govuk-chat-terms-and-conditions
- https://www.gov.uk/algorithmic-transparency-records/dsit-gov-dot-uk-chat
- https://insidegovuk.blog.gov.uk/2024/11/28/how-were-designing-gov-uk-chat/
- https://insidegovuk.blog.gov.uk/2026/08/19/designing-gov-uk-chat-for-the-gov-uk-app/
- https://insidegovuk.blog.gov.uk/2026/03/16/5-things-we-learned-testing-gov-uk-chat-an-ai-assistant-for-government
- https://www.gov.pl/web/cyfryzacja/nowa-usluga-w-mobywatelu-wirtualny-asystent-ulatwi-korzystanie-z-uslug-publicznych
- https://android.com.pl/tech/1009487-wirtualny-asystent-mobywatel-bledy/
- https://spidersweb.pl/2025/12/mobywatel-asystent-sztuczna-inteligencja-dla-wszystkich.html
- https://www.gov.pl/web/gov/uzyskaj-swiadczenia-z-funduszu-alimentacyjnego
- https://www.gov.pl/documents/4142209/4143976/Standard_opisu_e_uslugi.pdf
- https://www.kielce.uw.gov.pl/pl/biuro-prasowe/aktualnosci/9621,Nowa-inicjatywa-dla-obywateli.pdf
- https://www.figma.com/blog/headspace-ebb-ai-companion/
- https://help.headspace.com/hc/en-us/articles/29918571453211-Can-Ebb-replace-my-therapist-or-mental-health-coach
- https://headspace.com/ai
- https://www.headspace.com/ebb
- https://techcrunch.com/2025/09/16/calm-launches-standalone-ios-app-for-sleep-support
- https://www.calm.com/blog/shift
- https://www.techradar.com/ai-platforms-assistants/if-ai-is-the-only-place-people-feel-heard-thats-a-societal-problem-why-one-charity-is-pushing-back-on-mental-health-chatbots
- https://support.khanacademy.org/hc/en-us/sections/13860244474893-Safety-and-Best-Practices
- https://www.commonsensemedia.org/ai-ratings/khanmigo
- https://info.legalaid.bc.ca/links/solution-explorer-civil-resolution-tribunal
- https://cbabc.org/BarTalk/Articles/2018/April/Features/What-is-the-Solution-Explorer
- https://peopleslawschool.ca/news/beagle-fetches-access-to-justice
- https://www.peopleslawschool.ca/news/testing-genai-chatbot/
- https://www.peopleslawschool.ca/about/beagle/
- https://scvo.scot/p/97562/2025/03/10/building-caddy-an-ai-support-tool-for-advisor-teams
- https://justiceinnovation.law.stanford.edu/tag/caddy/
- https://blog.duolingo.com/building-character/
- https://blog.duolingo.com/character-voices
- https://blog.duolingo.com/duolingo-female-character-origin-stories
- https://ada.com/ifu/ada-assess/1/
- https://www.mobihealthnews.com/news/emea/ada-healths-chief-medical-officer-ai-and-building-trust-digital-health-tools
