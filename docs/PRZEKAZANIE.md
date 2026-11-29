# ŚLAD — przekazanie projektu (stan na 29.11.2026, wersja 2.19.1)

Ten dokument pozwala kontynuować pracę **dokładnie od tego miejsca** na dowolnym koncie Claude. Bez spoilerów — rozwiązania spraw i ukryty wątek są w osobnym pliku `docs/PRZEKAZANIE_DLA_CLAUDE_SPOILERY.md`, którego **autor gry nie czyta** (sam o to prosi: „staram się wiedzieć jak najmniej”).

---

## 1. Pierwsza wiadomość na nowym koncie (do skopiowania przez autora)

```
Kontynuujemy projekt gry detektywistycznej ŚLAD. Repozytorium GitHub: lewym90/slad (gra: https://lewym90.github.io/slad/).
Podłącz repozytorium (add_repo z prawem zapisu), sklonuj je, a potem przeczytaj w całości:
1) docs/PRZEKAZANIE.md — zasady współpracy, stan prac i lista zadań,
2) docs/PRZEKAZANIE_DLA_CLAUDE_SPOILERY.md — tylko dla Ciebie, mi nie streszczaj i nie cytuj,
3) docs/ROZWOJ_UNIWERSUM.md — wszystkie decyzje projektowe,
4) README.md.
Pracuj dokładnie według tych dokumentów. Zacznij od krótkiego potwierdzenia (bez spoilerów), na czym skończyliśmy i co jest następne.
```

---

## 2. Kim jest autor i jak z nim pracować (obowiązuje zawsze)

- Autor pisze po polsku; odpowiedzi po polsku, zwięźle, często czyta z telefonu.
- **Żadnych spoilerów.** Autor gra w sprawy. Nie zdradzać fabuły, sprawców, rozwiązań, zarysów, opisów treści mediów. W raportach z pracy pisać ogólnie („poprawiłem daty w dokumentach 006”, a nie „faktura faksymile”).
- **Prompty mediów** podaje się w czacie jako bloki kodu do skopiowania, oznaczone **wyłącznie cyframi**, pogrupowane w sekcje **GRAFIKI / VIDEO / DŹWIĘK**. W każdym prompcie wpisana najwyższa jakość i rozdzielczość (grafiki ≥4K, najlepiej 6144×4096 lub 8K; wideo 4K; audio WAV 48 kHz 24-bit) — autor niczego nie zmienia, tylko kopiuje. Przy głosach postaci uprzedzić: „kopiuj przyciskiem, nie czytaj treści”.
- Gdy trzeba coś wygenerować ponownie — podawać **tylko** te prompty, które trzeba zrobić od nowa (nie całą listę; autora to zdezorientowało).
- Gdy autor pisze „nie przerywaj / nic nie rób, póki nie napiszę, że to już wszystko” — tylko potwierdzać odbiór i czekać na „to już wszystko”.
- Gdy autor prosi o omówienie — **najpierw omówić i dostać zgodę**, potem budować. Propozycje w formie numerowanej listy z rekomendacją; autor odpowiada np. „1. Zgoda, 2. …”.
- Każdy plik mediów od autora **audytować pod kątem zgodności z fabułą** (np. coś mokre, gdy nie powinno — dla gracza to dowód). Niezgodne → poprawić tekst gry albo dać nowy prompt.
- „Pilnuj wszystkiego jak oka w głowie”: logika i dedukcja bez luk, niespójności tylko celowe (kłamstwo, pomyłka świadka), walidator bez błędów, przejścia testowe na wszystkich urządzeniach.
- Push **bezpośrednio na `main`** (bez PR). Commit kończyć linijkami atrybucji wymaganymi przez aktualną sesję.
- Adres e-mail autora (z kontekstu konta) jest prywatny — nigdzie go nie wpisywać.
- Autor gra we dwoje z partnerką, czasem więcej osób; gra musi działać dla 1–6 graczy (jedna osoba tylko w trybie „Wspólny stół”).

---

## 3. Projekt w skrócie

- **Czysta aplikacja PWA** bez serwera: `index.html`, `app.js`, `styles.css`, `sw.js`, `manifest.webmanifest`, `cases/*.json`, `cases/index.json` (lista spraw, `ready`), `data/baza/*.json` (ogólnopolska fikcyjna baza: tło + rekordy spraw + `uniwersum.json`), `assets/` (art, cases, people, places, evidence, video, audio, voice, print, plan).
- Wersja w dwóch miejscach: `VERSION` w `app.js` i `sw.js` (obecnie **2.19.1**), `BUILD` w `app.js` (data). Każda zmiana plików gry → podbić wersję.
- Tryby: „Wspólny stół” (jeden ekran/TV, Centrala wydziału zamiast tajnych akt) i „Telefony” (każdy gracz ma tajne akta i terminal baz). Role graczy z mocami, poziomy trudności, tropy, przełomy (filmy), tablica śledcza, kronika wydziału, raport końcowy z punktami.
- Mechaniki odblokowywane kampanijnie (zostają na zawsze): bazy danych PESEL/CEPiK/KRS/EKW (od 005), okazywanie dowodów (od 005), oględziny na zdjęciu (od 006). Od 008 na zawsze: wnioski do prokuratora (`warrants`, Analiza → Prokurator) i analiza zabezpieczonego telefonu (`evidence.phone`). Mechaniki per sprawa: podarty dokument, zeznania-pomyłki, materiały do druku (006), zegar w grze, mapa szlaków, dowód dźwiękowy (007), prolog i akt oskarżenia z rubrykami (`type: 'charge'`), pytania „jeszcze jedno pytanie” (`columbo`) (008).
- Szczegóły formatu danych: `README.md` (sekcje „Nowe mechaniki”) i walidator `tools/validate.js`.
- Tła bazy (`tools/gen_db.py`) **nie generować ponownie** — rekordy tła są stałe.

---

## 4. Narzędzia i polecenia (repo w `/home/claude/slad` albo gdzie sklonowano)

- Walidacja: `node tools/validate.js` (wszystkie gotowe sprawy) albo `node tools/validate.js cases/NNN.json`. Cel: **zero błędów i ostrzeżeń**.
- Budowa spraw skryptami (nie edytować JSON-ów ręcznie dla 003–007): `python3 tools/build_00N.py` (moduły `tools/b00N_*.py`; bazy: `python3 tools/b00N_db.py`). 001–002 nie mają skryptów — edycja bezpośrednio w `cases/001.json`, `cases/002.json`.
- Prompty: `python3 tools/prompts_00N.py` → `docs/PROMPTY_*_00N.md`, `tools/voice/00N-lines.json` (podział nagrań na części), `tools/voice/00N-media-order.json` / `00N-graphics-order.json` (kolejność plików).
- PDF-y do druku: `python3 tools/gen_print.py` → `assets/print/NNN.pdf` (dla spraw z `print` w `cases/index.json`).
- Przejścia testowe (Playwright): skopiować repo do `/tmp/run`, w kopii ustawić `ready: true` dla testowanej zapieczętowanej sprawy, uruchomić `cd /tmp/run && python3 -m http.server 8871` w tle, potem
  `CASE=NNN MODE=table|phones node tools/e2e.mjs http://localhost:8871/ phone|tablet|desktop` (zrzuty w `/home/claude/audit/e2e-NNN-urządzenie-tryb/`; Playwright: `/opt/npm-tools/node_modules/playwright/index.mjs`). Oczekiwane: `ERRORS none`, `missing evidence none`, komplet przełomów.
  Dla 007 bez grafik: w kopii testowej podstawić zastępcze obrazki `assets/places/007-dry.webp` i `007-shelter.webp` i dopisać je do `cases/007.json` (oględziny wymagają zdjęć).
- Pisownia: słownik LibreOffice `pl_PL.dic/.aff` + `spylls` (pip) — skrypt sprawdzający teksty spraw trzeba w razie potrzeby odtworzyć.
- Git: `git fetch -q && git rebase -q origin/main && git push -q origin HEAD:main`.
- Pułapki środowiska: z powłoki nie ma dostępu do github.io (allowlista; raw.githubusercontent.com działa); procesy w tle giną kilka minut po odpowiedzi — długie testy uruchamiać na pierwszym planie; nigdy `rm -rf` z globami (blokada bezpieczeństwa) — używać nowych katalogów.

---

## 5. Potok mediów (jak dotąd — autor generuje, Claude obrabia)

Autor generuje grafiki w **ChatGPT**, filmy i dźwięki w **Groku**, a potem powiększa grafiki ×4 w programie **Upscayl** (na swoim komputerze) i przysyła paczki ZIP.

1. **Portrety** (plansza 3×2): `python3 tools/cut_sheet.py plansza.png 3 2 assets/people/NNN-a.webp … --ratio 4:5`.
2. **Dowody** (plansza 3×2, kwadraty): `cut_sheet.py … 3 2 assets/evidence/…`.
3. **Miejsca**: pojedyncze 3:2 → `assets/places/NNN-id.webp` (po Upscaylu szer. ok. 3072 px). Dla oględzin na zdjęciu po wstawieniu grafiki **ustawić pozycje śladów** (`search.spots: {spotId: [x, y, r]}` w module `b00N_rest.py`; względne współrzędne), sprawdzić podglądem, że każdy ślad trafia w wyraźny przedmiot.
4. **Filmy**: ffmpeg → `assets/video/NNN-intro.mp4` (pętla ping-pong, bez dźwięku, libx264 veryfast crf 20) i `NNN-bt-*.mp4` (przełomy), plakaty `.webp` z pierwszej klatki.
5. **Dźwięk tła**: pętla z przenikaniem 4 s (osobne pliki głowa/ciało, `acrossfade`), `loudnorm I=-28 TP=-6` + `alimiter 0.35` (średnio ok. −29 dB jak w 005) → `assets/audio/case-NNN.mp3` (007 ma też `case-007-storm.mp3` — tło po śnieżycy).
6. **Głosy**: `python3 tools/cut_voices.py NNN katalog_z_wav` — tnie po ciszy (`silencedetect -45 dB, d=2`), `loudnorm I=-17`, mp3 112k → `assets/voice/NNN/<id>.mp3` (identyfikatory: pytania, odpowiedzi po konfrontacji, reakcje `show`, `<osoba>-deflect-i`, `<osoba>-show-i`); narrator → `assets/voice/NNN-brief.mp3`. Liczba kwestii musi się zgadzać z `tools/voice/NNN-lines.json` (nagrania podzielone na części po maks. 5 kwestii, bo generator gubił kwestie w długich plikach). Walidator porównuje teksty z nagraniami (bez interpunkcji).
7. **Powiększone grafiki**: `python3 tools/import_upscaled.py paczka.zip` (podgląd `/tmp/up-sheet.jpg`, kontrola skali i kompozycji), potem `--apply`.
8. Przebudować sprawę (`build_00N.py` dopisuje pola mediów tylko dla istniejących plików), dopisać pliki sprawy do precache w `sw.js`, walidacja, przejścia testowe, `ready: true` w `cases/index.json`, PDF druku, podbicie wersji, commit, push.

**Automatyzacja generowania — DZIAŁA (sprawdzone 14.11.2026 przy sprawie 007):**
- Krea i Higgsfield odrzucone (za drogie). Claude obsługuje **ChatGPT i Groka w Chrome autora** przez rozszerzenie **Claude in Chrome** (konta i abonamenty autora). Wbudowana przeglądarka aplikacji Claude odpada do pobierania — przy każdym pliku otwiera okno „Zapisz jako”, którego Claude nie może kliknąć.
- Warunki: autor przy komputerze, Chrome z rozszerzeniem Claude zalogowanym na to samo konto, zalogowany w chatgpt.com i grok.com; w Chrome wyłączone „Pytaj, gdzie zapisać…” i **dozwolone automatyczne pobieranie wielu plików** dla chatgpt.com i grok.com (chrome://settings/content/automaticDownloads); jednorazowa zgoda autora: „Pobieraj wszystkie pliki wygenerowane dla gry”. Folder Pobrane udostępniony aplikacji Claude (device_bash ma do niego dostęp).
- **Zasada autora: wszystko w JEDNYM czacie** (wszystkie grafiki po kolei w jednym czacie ChatGPT, wszystkie dźwięki w jednym czacie Groka), żadnych nowych kart/okien/czatów dla każdego pliku, Upscayl otwarty raz.
- ChatGPT: tekst wstawiać JS-em (`document.execCommand('insertText')` w `.ProseMirror`) i wysyłać klawiszem Enter; pobieranie: kliknięcie w obraz (prawdziwe kliknięcie), potem JS-em przycisk „Pobierz” w oknie podglądu. Pliki z Pobranych kopiować do `Pobrane\SLAD-NNN\oryginaly` / `plansze` (device_bash).
- Grok (czat, model Ekspert): dźwięki generuje kodem/TTS; do promptu dopisać „attach it as an MP3, 320 kbps, 48 kHz” (duży WAV się nie wyświetla). Pobieranie: `fetch(audio.src)` → link z `download` (JS). Lista `<audio>` jest wirtualizowana — gotowość sprawdzać po zmianie adresu ostatniego `<audio>`, nie po liczbie.
- **Po wysłaniu tekstów głosów sprawdzić sumy kontrolne** (hash tekstu wiadomości w Groku vs źródło) — przy przepisywaniu w wywołaniach zdarzały się literówki.
- **Grok Imagine (filmy) nie przyjmował promptów z automatu** (wysyłka znikała bez efektu) — filmy generuje autor, Claude podaje prompty i audytuje klatki.
- Upscayl przez sterowanie komputerem (dostęp: Upscayl + Eksplorator plików w trybie „click”): tryb **Batch**, folder `oryginaly` (lokacje i grafika tytułowa **×2**) i `plansze` (portrety, dowody **×4**), wynik do `powiekszone`. Okna wyboru folderu: nawigacja klikaniem (strzałka „w górę”, zaznaczenie folderu, „Wybierz folder”), pisanie w polu jest zablokowane. Dostęp do aplikacji wygasa po 30 min bezczynności.

---

## 6. Stan prac (27.11.2026)

| Sprawa | Stan |
|---|---|
| 001 „Dom, który pamięta” | gotowa, otwarta |
| 002 „Ostatni pociąg” | gotowa |
| 003 „Cisza w sanatorium” | gotowa |
| 004 „Martwy kanał” | gotowa |
| 005 „Pokój bez okien” | gotowa (debiut baz danych i okazywania dowodów) |
| 006 „Ostatni seans” | gotowa (oględziny na zdjęciu, podarty list, świadek-pomyłka, PDF do druku), wszystkie grafiki po Upscaylu |
| 007 „Biała cisza” | gotowa, otwarta w 2.18.2 (komplet mediów, mapa w PDF-ie do druku) |
| 008 „Cień w galerii” | gotowa, otwarta w 2.19.1 (komplet mediów, PDF do druku) |
| 009 „Czarna skrzynka” | w archiwum jako zapieczętowana, do zbudowania |
| 010 „Palimpsest” | finał kampanii 1, okładka jest, do zaprojektowania |

Ostatnie wersje: 2.19.1 (komplet mediów 008, sprawa otwarta), 2.19.0 (silnik: wnioski do prokuratora, zabezpieczony telefon, akt z rubrykami, prolog, „jeszcze jedno pytanie”; sprawa 008), 2.17.9 (pełny audyt: poprawki językowe, gra w pojedynkę przy wspólnym stole, czytelniejszy podarty list, porządki), 2.18.0 (silnik: zegar, mapa szlaków, dowód dźwiękowy, nowości sprawy; sprawa 007).

### Sprawa 008 — stan
- Odwrócony kryminał (prolog widzą tylko gracze), 6 osób, 7 miejsc (dom podejrzanego za nakazem, laboratorium z odblokowaniami), 5 wniosków do prokuratora (jeden zawsze odrzucany), telefon z kodem albo biegłym (4 ruchy), zagadka liczbowa, 4 przełomy, akt oskarżenia: 4 rubryki po 15 pkt + 4 pytania.
- Testy (z zastępczymi zdjęciami pracowni i sali): walidator zero błędów; przejścia stół/telefon, stół/tablet, stół/komputer (biegły), telefony/telefon, telefony/komputer — komplet dowodów, 9 podważonych kłamstw, wszystkie wnioski, wynik 97–99. Pisownia sprawdzona (słownik pl_PL).
- Norma 86 ruchów (+6 przy wspólnym stole) = pełne przejście bez zbędnych ruchów.
- Komplet mediów (29.11.2026): grafiki ChatGPT po Upscaylu (5 poprawionych po audycie: sala, korytarz, laboratorium, portret Gruszki, kadr z cieniem; statuetka na zbliżeniu dorobiona, żeby była tą samą co w sali), filmy z Grok Imagine (film butów poprawiony), tło i głosy z Groka (głosy: narrator Orion, Malewski Atlas, Ewelina Celeste, Natalia Luna, Kuba Leo, Kaliszan Kepler, Gruszka Zenith). Okładka `assets/cases/008-cover.webp` = kadr z grafiki tytułowej.
- Audyt głosów: każdy z 81 plików przepisany automatycznie (faster-whisper) i porównany z tekstem — wszystkie kwestie kompletne, granice cięcia poprawne. Jedna zmiana tekstu pod nagranie: Gruszka „kelnerzy wynoszą tędy kartony” (było „tamtędy”).
- `cut_voices.py`: gdy Grok skróci pauzy, skrypt próbuje krótszych przerw (1,5 / 1 / 0,7 / 0,5 s), ale tylko gdy liczba odcinków się zgadza.
- Testy z prawdziwymi zdjęciami: walidator zero błędów; stół/telefon 98, stół/komputer 98, stół/tablet z biegłym 97, telefony/telefon 99, telefony/komputer 98; regresja 006 (100) i 007 (99). Pozycje śladów `studio` i `hall` ustawione i sprawdzone na zdjęciach.

### Sprawa 007 — stan
- Komplet mediów (14.11.2026): grafiki ChatGPT po Upscaylu, głosy i dźwięki z Groka, filmy z Grok Imagine (3 filmy poprawione po audycie). Nagranie łączności zmontowane (`tools/mix_call_007.py`; znaczniki `tools/voice/007-call-marks.json` pasują). Tła: zapętlone, średnio ok. −29 dB (highpass 30 Hz, bo tła z Groka mają dużo energii poniżej 60 Hz).
- Testy: walidator zero błędów i ostrzeżeń; przejścia: stół/telefon 99, telefony/komputer 98, stół/tablet 100; komplet dowodów i przełomów.
- Do sprawdzenia przez autora na słuch: tła i nagranie łączności.

---

## 7. Lista zadań (kolejność)

1. ~~Media 007~~ — zrobione (2.18.2). Dawny opis zadania: test automatyzacji (ChatGPT/Grok w przeglądarce autora) albo czekanie na pliki od autora. Potem obróbka wg §5, w tym:
   - pocięcie plansz (portrety: adam, weronika, igor, natalia, hampel, kuznik; dowody: kolejność w `build_007.py` → `EVIMG`: ash, stove, frame, ladder, skins, body — patrz prompt GRAFIKI 2),
   - miejsca `assets/places/007-{office,dry,terrace,dining,room6,fork,shelter,rock,garage,notes}.webp`, grafika tytułowa `assets/art/007-keyart.webp`,
   - **pozycje śladów** dla oględzin `dry` i `shelter` (w `b007_rest.py`, teraz są wartości tymczasowe),
   - filmy `007-intro`, `007-bt-voice`, `007-bt-skis`, `007-bt-window`, `007-bt-cold`,
   - tła `case-007.mp3` i `case-007-storm.mp3`,
   - **montaż nagrania łączności** z DŹWIĘK 3–6 + syntetyczny sygnał cofania i trzaski radiowe, filtr radiowy, czasy znaczników zgodne z `tools/voice/007-call-marks.json` (lub poprawić znaczniki do nagrania), przebudowa (`build_007.py` liczy falę dźwięku),
   - głosy: `cut_voices.py 007 …` (części wg `tools/voice/007-lines.json`; kwestia Igora „Mam.” idzie do montażu nagrania, nie do gry),
   - audyt zgodności wszystkich plików z fabułą,
   - **strona z mapą w PDF-ie do druku** (`tools/gen_print.py` — obiecane autorowi, jeszcze niezrobione), `print` dla 007 w `cases/index.json`,
   - precache w `sw.js`, wersja 2.18.x, odpieczętowanie, testy, push.
2. ~~Media 008~~ — zrobione (2.19.1). Dawny opis (sprawa zbudowana 27.11.2026): grafiki 1–11, filmy 1–5, dźwięki z `docs/PROMPTY_008.md`; obróbka wg §5: portrety (mal, ewe, nat, kuba, kal, gru), dowody (`EVIMG` w `build_008.py`: e12 dancer, e15 print, e24 shoes, e25 hat, e19 wedding, e11 painting), kadr `x6` → `assets/evidence/008-shadow.webp`, miejsca `assets/places/008-{studio,hall,back,office,hotel,home,lab}.webp`, `assets/art/008-keyart.webp`; **pozycje śladów** oględzin `studio` i `hall` w `b008_rest.py` (teraz tymczasowe); filmy `008-intro`, `008-bt-{sms,bts,route,shoe}`; tło `case-008.mp3`; głosy `cut_voices.py 008 …`; audyt mediów; precache w `sw.js`, PDF druku, `ready: true`, wersja 2.19.x, testy, push.
   Dawny opis: sprawca znany od początku (#29), nakazy prokuratora (#3), telefon podejrzanego (#6). Omówione z autorem 27.11.2026: „Zgoda na wszystko, co polecasz”.
3. **Sprawa 009 „Czarna skrzynka”** (ok. 2,5–3 h): 48 godzin zatrzymania (#21), presja i adwokat (#16), finał w sądzie (#27). Najpierw omówienie.
4. **Sprawa 010 „Palimpsest”** — finał kampanii 1 (4–5 h, akty, zapis postępu): wszystkie uprawnienia naraz, powroty postaci i miejsc, baza pokazuje skutki rozwiązanych spraw. Kandydaci na nowości (**do omówienia przed budową**): role w zespole i wspólne wnioski, decyzje nieodwracalne, powiadomienia dla ról, akty z raportami cząstkowymi i jednym końcowym.
5. Po finale: **planowanie kampanii 2 (011–020)**.

Zasady planowania kolejnych spraw: patrz `docs/ROZWOJ_UNIWERSUM.md` §0, §1 (lista pomysłów i decyzji), §8 (tempo nowości), §10 (1–6 graczy, ogólnopolska baza, druk), §12 (uprawnienia zostają na zawsze; od 005 każda sprawa ma `db` i `showDefault`).

---

## 8. Ostatnie rozmowy (dla pewności kontekstu)

- 14.11 rano: autor zlecił pełny audyt i poprawki → wersja 2.17.9.
- 14.11: omówienie 007 (zegar zamiast ruchów, mapa z pozycją zespołu, dowód dźwiękowy z analizą technika jako podpowiedzią, bazy przez radio za czas, 1–6 graczy) — autor: „Zgoda na wszystko. Działaj” → wersja 2.18.0 i prompty 007.
- 14.11 po południu: rozmowa o automatyzacji mediów (§5) — Krea odrzucona (koszt), plan: obsługa ChatGPT/Groka w przeglądarce autora, test przy komputerze.
- 14.11, 14:04: autor poprosił o ten dokument przekazania.
- 14.11 wieczór: automatyzacja mediów działa (Chrome + Claude in Chrome, Upscayl przez sterowanie komputerem), 007 skończona i otwarta (2.18.2). Następne: omówienie mechanik 008.
- 15.11 (2.18.3): PDF-y do druku na telefonie/tablecie otwierają systemowe menu udostępniania (Drukuj / Zapisz w Plikach) zamiast wczytywać PDF w aplikacji bez drogi powrotu (na iPhonie w trybie aplikacji nie dało się wyjść); na komputerze zwykłe pobranie. Tabela „Podejrzani” w PDF-ach wypełnia całą stronę, wiersze równo. 2.18.4: PDF-y w service workerze „sieć najpierw” (wcześniej cache podawał starą wersję) + `?v=wersja` w adresie.
- 27.11 (2.19.0): omówienie mechanik 008 — autor zgodził się na wszystkie rekomendacje: prolog pokazuje kto i jak (bez błędów sprawcy), akt oskarżenia z rubrykami (motyw, możliwość, sposób, obalenie alibi; mocne i słabe dowody; rubryka bez dowodu = odesłanie aktu), wnioski do prokuratora z 1–3 dowodami (odmowa kosztuje ruch, bez „ostrzegania podejrzanego”), telefon: kod do wydedukowania albo biegły, „jeszcze jedno pytanie”. Sprawa zbudowana, przetestowana, prompty gotowe. Autor prosi o bardzo dokładne testy i brak spoilerów.
- 29.11 (2.19.1): autor przysłał grafiki i filmy, resztę zrobiłem sam w nocy (Upscayl, dźwięki i głosy z Groka, cięcie, audyt, testy) — 008 otwarta.
- 16.11 (2.18.5): odblokowanie punktu przeszukania przez `requires.all` (nakaz/zgoda prokuratora po podważeniu zeznań itp.) pokazuje pełnoekranowy przełom „Przełom w śledztwie” z przyciskiem „Przejdź do miejsca” (wcześniej punkt odblokowywał się po cichu i gracz tego nie zauważał). Teksty: pola `unlockTitle`/`unlockText` w punkcie, trzymane w `tools/unlock_texts.py` i dokładane przez buildy; bez nich jest tekst domyślny. Punkty z tym samym `unlockText` (jeden nakaz na kilka punktów) dają jeden komunikat. Stan w `g.unl`; stare zapisy inicjalizowane po cichu.
