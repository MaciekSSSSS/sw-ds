# Prompt: założenie repozytorium na GitHubie

**Status:** gotowy, jeszcze nie użyty. Przekazany użytkownikowi w czacie; jedyna różnica: w czacie było „16 ekranów HTML”, poprawione tu na 14 (tyle jest plików w `mockups/`).
Wklej go do nowej sesji Claude Code (albo innego agenta z `gh`), w folderze z wypakowanymi częściami 1–4 paczki.

Uwaga dla wykonującego: ścieżki w kroku 3 odnoszą się do tej paczki. Raport leży w `02_stan_obecny/wanda-ux/`, design system w `02_stan_obecny/wanda-ux/ds/project/`, statyczne WebP dekoracji w `02_stan_obecny/wanda-ux/ds/decor-webp/`, skrypty w `02_stan_obecny/skrypty/`.

````markdown
# Zadanie: załóż repozytorium GitHub na materiały UX czatu Sędzia Wanda

## Kontekst
Masz rozpakowaną paczkę `sedzia-wanda-ux_handoff/` (części ZIP 1–4 wypakowane do jednego folderu).
To analiza UX i kierunek wizualny czatu Sędzia Wanda: raport HTML, makiety, DESIGN.md,
design system (tokeny, sekcje, komponenty), postać Wandy (PNG/WebP), 20 dekoracji, skrypty.
Najpierw przeczytaj `README.md` w paczce. Tam jest stan prac, decyzje i to, czego paczka nie zawiera.

Główne repo produktu to `MaciekSSSSS/sedzia-wanda`. **Nie zmieniaj go.** Materiały UX trafiają do nowego,
osobnego repo. Do głównego repo przeniesiemy je później, osobnym PR-em, po decyzjach zespołu.

## Co zrobić
1. Sprawdź `gh auth status`. Jeśli nie ma uprawnień do tworzenia repo, zatrzymaj się i powiedz, czego brakuje.
2. Utwórz **prywatne** repo `MaciekSSSSS/sedzia-wanda-ux` z opisem:
   „Analiza UX, kierunek wizualny i design system czatu Sędzia Wanda (materiały robocze)”.
   Jeśli repo o tej nazwie już istnieje, nie nadpisuj go. Zapytaj, co dalej.
3. Ułóż pliki w tej strukturze (przenieś z paczki, nie zmieniaj treści):
   ```
   README.md                 ← nowy, krótki: czym jest repo, jak otworzyć raport, link do DESIGN.md
   DESIGN.md                 ← z 02_stan_obecny/wanda-ux/DESIGN.md
   docs/
     raport/index.html       ← raport główny + benchmark.html, design-md.html, audyt-makieta.html, benchmark.md
     handoff/                ← README.md, 00_kontekst.md, 01_zlecenia/, 03_decyzje/, 04_kolejne_kroki/ z paczki
   mockups/                  ← 14 ekranów HTML + m.css, m.js, assets/
   design-system/            ← zawartość ds/project (tokens.json, README.md, sekcje *.md, components/, fonts/, assets/*/README.md)
   assets/
     wanda/                  ← PNG + webp/
     decor/                  ← SVG 01–20, png/, index.html (galeria)
     decor-webp/             ← statyczne WebP dekoracji
   tools/
     wanda/                  ← wytnij-naklejke.py, usun-obrys.py, oddziel-postac.py
     generatory/             ← skrypty z 02_stan_obecny/skrypty/
   ```
4. Raport i makiety używają ścieżek względnych (`mockups/...`, `decor/...`, `wanda/...`).
   Po przeniesieniu popraw ścieżki tak, żeby `docs/raport/index.html` otwarty lokalnie działał.
   Sprawdź to w przeglądarce (Playwright): zero błędów 404 w konsoli, iframe makiet się ładują.
5. Dodaj `.gitignore` (`.DS_Store`, `__pycache__/`, `node_modules/`). Nie dodawaj Git LFS:
   największy plik ma ok. 2 MB.
6. Dodaj `tools/requirements.txt` dla skryptów Pythona: `numpy`, `scipy`, `opencv-python-headless`, `Pillow`.
7. Jeden commit na gałęzi `main`: „Materiały UX czatu Sędzia Wanda: raport, makiety, design system, assety”.
   Wypchnij.
8. **Nie** włączaj GitHub Pages i **nie** zmieniaj widoczności na publiczną bez mojej zgody.
   Raport zawiera wewnętrzne oceny i otwarte decyzje.
9. Na koniec podaj: link do repo, drzewo katalogów (2 poziomy), listę poprawionych ścieżek
   i wynik sprawdzenia w przeglądarce.

## Zasady
- Nie wymyślaj treści, nie poprawiaj tekstów raportu. Przenosisz i porządkujesz.
- Nie dodawaj do plików adresów e-mail, tokenów ani danych osobowych.
- Pisz po polsku, bez długich pauz w zdaniach.
````

## Czego brakuje, żeby wykonać bez pytań

- Potwierdzenia właściciela i nazwy repo (`MaciekSSSSS/sedzia-wanda-ux` to założenie na podstawie nazwy repo produktu).
- Decyzji, czy repo ma być prywatne (założenie: tak).
