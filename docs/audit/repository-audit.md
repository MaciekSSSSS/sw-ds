# Audyt repozytorium

Punkt odniesienia: `121b9edc39e9dfaceec176c112b9296e2797133d`. Zainwentaryzowano 164 plików źródłowych i archiwów; sumy SHA-256, rozmiary i wyniki porównania ZIP znajdują się w [inwentarzu](asset-inventory.json). Znaleziono 2 grup identycznych plików. Powielenia zachowano dla odtwarzalności.

- **P1**: historyczne podglądy komponentów odwołują się do `/_blob/` i nie działają samodzielnie w zwykłym serwerze. Oryginały zachowano; naprawa wymaga mapowania identyfikatorów.
- **P2**: zawartość jest paczką przekazania, nie gotową biblioteką.
- **P2**: pochodzenie i prawa do materiałów wymagają decyzji właściciela.
- **P2**: techniczne repo aplikacji zwróciło HTTP 403; nie zweryfikowano aktualnego kontraktu.

Archiwa przetestowano przez CRC i porównano plik po pliku z rozpakowaną treścią. Wyniki szczegółowe są w inwentarzu.
