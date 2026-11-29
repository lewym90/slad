# Sprawa 008 „Cień w galerii” — miejsca, wnioski do prokuratora, zagadki, raport, zakończenia, bazy (część skryptu build_008.py)
from b008_evidence import T, D, N
from b008_db import KW_MAL, PLATE

def spot(id, name, text, gives, requires=None, lockedText=None):
    d = {'id': id, 'name': name, 'text': text, 'gives': gives}
    if requires: d['requires'] = requires; d['lockedText'] = lockedText
    return d

# Położenia śladów na zdjęciach (x, y, r — względem szerokości i wysokości obrazu) ustawiane po wygenerowaniu grafik.
locations = [
 {'id': 'studio', 'name': 'Pracownia na zapleczu', 'kind': 'Galeria Lessar, ul. Wodna 12 — korytarz zaplecza',
  'desc': 'Jasne pomieszczenie bez okien: sztaluga z pejzażem pod lampą UV, spektrometr na statywie, biurko, regał z ramami pod sufit. Ciało zabrano rano. Na podłodze został obrys kredą obok przewróconej drabiny.',
  'spots': [
   spot('sp-ladder', 'Drabina i regał', 'Drabina na podłodze obok obrysu, nad nią regał z ramami.', ['e06']),
   spot('sp-xrf', 'Spektrometr', 'Urządzenie na statywie przed sztalugą.', ['e07']),
   spot('sp-easel', 'Sztaluga z obrazem', 'Pejzaż pod lampą UV, przypięta kalka.', ['e11']),
   spot('sp-boots', 'Pod biurkiem', 'Para botków, na wieszaku kurtka.', ['e09']),
   spot('sp-bag', 'Torba na krześle', 'Skórzana torba pokrzywdzonej.', ['e10']),
  ],
  'search': {'aspect': 1.5, 'spots': {'sp-ladder': [0.22, 0.74, 0.08], 'sp-xrf': [0.495, 0.35, 0.045], 'sp-easel': [0.61, 0.32, 0.07],
                                      'sp-boots': [0.735, 0.64, 0.045], 'sp-bag': [0.89, 0.555, 0.045]}}},
 {'id': 'hall', 'name': 'Sala wystawowa', 'kind': 'Galeria Lessar — parter od ulicy',
  'desc': 'Długa sala z oknem wystawowym na ulicę Wodną. Wystawa „Brąz i światło”: rzeźby na podświetlanych cokołach. W głębi łuk na korytarz zaplecza.',
  'spots': [
   spot('sp-dancer', 'Cokół przy łuku', 'Brązowa statuetka na podświetlanym cokole przy przejściu na zaplecze.', ['e12']),
   spot('sp-cam', 'Kamera pod sufitem', 'Kopułka w rogu przy wejściu.', ['e13']),
   spot('sp-catalog', 'Lada przy wejściu', 'Stos katalogów wystawy.', ['e14']),
  ],
  'search': {'aspect': 1.5, 'spots': {'sp-dancer': [0.93, 0.46, 0.06], 'sp-cam': [0.16, 0.045, 0.035], 'sp-catalog': [0.155, 0.73, 0.06]}}},
 {'id': 'back', 'name': 'Korytarz zaplecza', 'kind': 'Galeria Lessar — od tylnych drzwi do pracowni',
  'desc': 'Wąski korytarz z szarym linoleum i lampą pod sufitem. Z jednej strony tylne drzwi na podwórze, z drugiej łuk do sali wystawowej. Po drodze drzwi do pracowni i biura.',
  'spots': [
   spot('sp-print', 'Linoleum', 'Zaschnięte ślady na podłodze.', ['e15']),
   spot('sp-door', 'Tylne drzwi', 'Stalowe drzwi na podwórze.', ['e16']),
  ]},
 {'id': 'office', 'name': 'Biuro galerii', 'kind': 'Galeria Lessar — przy korytarzu zaplecza',
  'desc': 'Małe biuro: biurko z komputerem, szafa z segregatorami, regał z albumami i oprawionymi zdjęciami.',
  'spots': [
   spot('sp-contract', 'Segregator „Sprzedaż 2026”', 'Na półce nad biurkiem.', ['e17']),
   spot('sp-vesper', 'Teczka obrazu', 'W szafie biurowej, z napisem „Szreniawa”.', ['e18']),
   spot('sp-photo', 'Regał za biurkiem', 'Oprawione zdjęcia.', ['e19']),
   spot('sp-cards', 'Biurko kierowniczki sali', 'Zeszyt i szuflada z kartami.', ['e20']),
  ]},
 {'id': 'hotel', 'name': 'Hotel Atrium Warta', 'kind': 'ul. Ogrodowa 7 — sala balowa i boczne wejście',
  'desc': 'Sala balowa po czwartkowej gali: zwinięte obrusy, scena z pulpitem, stoliki z numerami. Za drzwiami dla personelu korytarz gospodarczy do bocznego wejścia od Ogrodowej.',
  'spots': [
   spot('sp-program', 'Scena i stoliki', 'Program gali i plan sali.', ['e21']),
   spot('sp-side', 'Boczne wejście', 'Korytarz gospodarczy i drzwi na Ogrodową. Mierzycie drogę do galerii.', ['e22']),
   spot('sp-photos', 'Fotograf fundacji', 'Pliki z aparatu z czwartkowego wieczoru.', ['e23']),
   spot('sp-route', 'Wyliczenie drogi', 'Wasze wyliczenie z kroków i pomiaru trasy.', ['e29'], requires={'puzzle': 'p-route'},
        lockedText='Telefon Malewskiego policzył jego kroki. Policzcie, ile przeszedł — zagadka „Kroki”.'),
  ]},
 {'id': 'home', 'name': 'Dom Malewskich', 'kind': 'ul. Wołyńska 14, Sołacz',
  'desc': 'Przedwojenna willa z ogrodem. W przedpokoju garderoba, szafa z płaszczami, stolik na klucze. Pies szczeka zza drzwi kuchni.',
  'spots': [
   spot('sp-shoes', 'Garderoba przy wejściu', 'Półka z obuwiem.', ['e24'], requires={'all': ['w:home']},
        lockedText='Bez postanowienia prokuratora nie wejdziecie do domu Malewskich. Złóżcie wniosek: Analiza → Prokurator.'),
   spot('sp-hat', 'Szafa w przedpokoju', 'Kapelusze i marynarki.', ['e25'], requires={'all': ['w:home']},
        lockedText='Bez postanowienia prokuratora nie wejdziecie do domu Malewskich. Złóżcie wniosek: Analiza → Prokurator.'),
   spot('sp-phone', 'Stolik na klucze', 'Telefon właściciela domu.', ['e26'], requires={'all': ['w:home']},
        lockedText='Bez postanowienia prokuratora nie wejdziecie do domu Malewskich. Złóżcie wniosek: Analiza → Prokurator.'),
  ]},
 {'id': 'lab', 'name': 'Laboratorium kryminalistyczne', 'kind': 'Komenda Wojewódzka Policji w Poznaniu',
  'desc': 'Biegli czekają na zlecenia. Zbadają to, co przyniesiecie, jeśli będą wiedzieć, czego szukać i z czym porównać.',
  'spots': [
   spot('sp-lab-xrf', 'Pamięć spektrometru', 'Zlecacie odczyt pamięci urządzenia z pracowni.', ['e08'], requires={'all': ['e07', 'show:ku-s2']},
        lockedText='Spektrometr jest zablokowany hasłem serwisowym. Laboratorium go otworzy, ale musi wiedzieć, czego szukać. Kto zna to urządzenie?'),
   spot('sp-lab-shoe', 'Porównanie obuwia', 'Zlecacie porównanie śladów z korytarza z zabezpieczonym obuwiem.', ['e27'], requires={'all': ['e15', 'e24']},
        lockedText='Macie ślady z korytarza galerii. Do porównania potrzebne jest obuwie, które mogło je zostawić.'),
   spot('sp-lab-shadow', 'Analiza kadru', 'Zlecacie analizę cienia z kamery w sali wystawowej.', ['e28'], requires={'all': ['x6', 'e25']},
        lockedText='Biegli mogą przeanalizować cień z kamery w sali, ale potrzebują kadru i przedmiotu do porównania.'),
  ]},
]

warrants = [
 {'id': 'bts', 'kind': 'Postanowienie o danych telekomunikacyjnych', 'title': 'Dane telefonu Olgi Rudnickiej',
  'desc': 'Wykaz połączeń, wiadomości i logowań do stacji bazowych telefonu pokrzywdzonej od czwartku 18:00.',
  'groups': [{'label': 'telefon pokrzywdzonej', 'any': ['e10', 'e05'], 'refuse': 'Na jakiej podstawie? Z akt nie wynika, żeby z telefonem pokrzywdzonej było coś nie tak.'}],
  'okText': 'Operator przysłał wykaz połączeń, wiadomości i logowań telefonu pokrzywdzonej.', 'gives': ['b2']},
 {'id': 'bill', 'kind': 'Postanowienie o danych telekomunikacyjnych', 'title': 'Billing i logowania telefonu Konrada Malewskiego',
  'desc': 'Wykaz połączeń, wiadomości i logowań do stacji bazowych telefonu Konrada Malewskiego od czwartku 18:00 do piątku 9:00.',
  'groups': [{'label': 'związek z pokrzywdzoną i jej badaniami', 'any': ['e17', 'b2', 'p1', 't7', 'e05'],
              'refuse': 'To, że ktoś jest właścicielem galerii, nie wystarczy. Pokażcie mi, co łączy tego człowieka z pokrzywdzoną i jej badaniami.'},
             {'label': 'wątpliwości co do alibi', 'any': ['x3', 'e23', 't3', 't8', 't11'],
              'refuse': 'Ten człowiek ma stu pięćdziesięciu świadków. Pokażcie mi, że coś się w jego alibi nie zgadza.'}],
  'okText': 'Operator przysłał billing i logowania telefonu Konrada Malewskiego.', 'gives': ['b1']},
 {'id': 'bank', 'kind': 'Postanowienie o zwolnieniu z tajemnicy bankowej', 'title': 'Rachunek Galerii Lessar',
  'desc': 'Historia rachunku firmowego Galerii Lessar sp. z o.o. od 2025 roku.',
  'groups': [{'label': 'transakcja, której dotyczy sprawa', 'any': ['e17', 'e18'],
              'refuse': 'Jakiej transakcji miałby dotyczyć ten wniosek? Nie widzę w nim żadnej konkretnej sprzedaży ani zapłaty.'},
             {'label': 'związek pieniędzy z zabójstwem', 'any': ['e05', 'b2', 'p1', 't7', 't9'],
              'refuse': 'Na razie to zwykła sprzedaż obrazu. Pokażcie, że badanie tego obrazu ma związek ze śmiercią rzeczoznawczyni.'}],
  'okText': 'Bank przysłał historię rachunku Galerii Lessar.', 'gives': ['b3']},
 {'id': 'home', 'kind': 'Postanowienie o przeszukaniu', 'title': 'Przeszukanie domu Konrada Malewskiego',
  'desc': 'Przeszukanie domu przy ul. Wołyńskiej 14 i zatrzymanie rzeczy, które mogą być dowodem: obuwia, odzieży, telefonu.',
  'groups': [{'label': 'ślad sprawcy do porównania', 'any': ['e15', 'x6'],
              'refuse': 'Czego chcecie tam szukać? Bez śladu z miejsca zdarzenia, który da się z czymś porównać, to wyprawa na ryby.'},
             {'label': 'osoba poza hotelem w czasie zdarzenia', 'any': ['x3', 'e23', 't3', 't4', 't8', 't11', 'b1'],
              'refuse': 'Przeszukanie domu człowieka ze stu pięćdziesięcioma świadkami na alibi? Najpierw pokażcie, że w czasie zdarzenia nie było go w hotelu.'}],
  'okText': 'Prokurator podpisała postanowienie o przeszukaniu domu Malewskich. Możecie wejść do domu przy Wołyńskiej i zatrzymać to, co znajdziecie.', 'gives': []},
 {'id': 'kal', 'kind': 'Postanowienie o przeszukaniu', 'title': 'Przeszukanie mieszkania Ryszarda Kaliszana',
  'desc': 'Przeszukanie mieszkania kupującego obraz przy ul. Grunwaldzkiej i jego billing.', 'decoy': True,
  'decoyText': 'Pan Kaliszan na negatywnej opinii zyskiwał: według umowy dostałby zadatek w podwójnej wysokości. W aktach nie ma niczego, co łączyłoby go z galerią w czwartek wieczorem. Tego nie podpiszę.'},
]

puzzles = [
 {'id': 'p-route', 'kind': 'Obliczenie', 'title': 'Kroki',
  'prompt': 'Telefon Malewskiego zliczał jego kroki. Ile metrów przeszedł od chwili, gdy wyszedł z sali, do powrotu? Porównajcie to z drogą do galerii.',
  'requires': ['p3', 'e22'], 'input': 'number', 'answers': ['2150-2320'],
  'hints': ['Zsumujcie kroki z trzech odcinków od 20:40 do 21:14, a potem pomnóżcie przez długość kroku z ustawień aplikacji.',
            'Kroki: 1 512 + 46 + 1 466 = 3 024. Długość kroku: 74 cm.',
            '3 024 × 0,74 m to około 2 240 m. Droga z hotelu do galerii ma 1 090 m — tam i z powrotem prawie dokładnie tyle.'],
  'solution': 'Między 20:40 a 21:14 Malewski zrobił 3 024 kroki po 74 cm, czyli przeszedł około 2 240 metrów. Droga z bocznego wejścia hotelu do tylnych drzwi galerii i z powrotem to 2 180 metrów. Pierwszy odcinek kończy się o 20:52 około 1 120 m od hotelu, potem przez osiem minut prawie stoi w miejscu.',
  'reward': {'search': True, 'spots': ['sp-route']}},
]

hintTrail = [
 {'unless': ['sp-ladder'], 'text': 'Zacznijcie od pracowni. Rozpocznijcie oględziny zdjęcia i przyjrzyjcie się drabinie — czy ktoś na nią w ogóle wchodził?'},
 {'unless': ['m-q1'], 'when': ['sp-ladder'], 'text': 'Właściciel galerii ma alibi. Niech je sam opowie — przesłuchajcie Konrada Malewskiego.'},
 {'unless': ['ku-q1'], 'when': ['m-q1'], 'text': 'Ofiara podobno pisała do asystenta o 22:05. Zapytajcie Jakuba Sarnę o te wiadomości.'},
 {'unless': ['show:ku-s1'], 'when': ['e05'], 'text': 'Porównajcie dwie wiadomości od Olgi na zrzucie ekranu. Pokażcie go Jakubowi Sarnie — on zna jej zwyczaje.'},
 {'unless': ['gr-q1'], 'when': ['m-q1'], 'text': 'W hotelu ktoś pilnował sali przez cały wieczór. Zapytajcie szefa sali, czy pan Malewski wychodził.'},
 {'unless': ['lie:m-l1'], 'when': ['st:gr-c1'], 'text': 'Szef sali widział Malewskiego wracającego od bocznego wejścia, mokrego od śniegu. Skonfrontujcie to z jego wersją.'},
 {'unless': ['w:bts'], 'when': ['e10'], 'text': 'Telefonu ofiary nie ma w galerii. Poproście prokuratora o dane od operatora (Analiza → Prokurator).'},
 {'unless': ['sp-print'], 'when': ['m-q1'], 'text': 'Kto przyszedł do galerii z zewnątrz, wszedł tylnymi drzwiami. Obejrzyjcie korytarz zaplecza.'},
 {'unless': ['w:home'], 'when': ['e15', 'lie:m-l1'], 'text': 'Macie ślady butów w korytarzu i dowód, że Malewski wychodził z hotelu. To wystarczy prokuratorowi na przeszukanie jego domu.'},
 {'unless': ['ph:e26'], 'when': ['e26'], 'text': 'Telefon Malewskiego jest zablokowany. Może ktoś w galerii wie, jakich kodów używa szef? Albo oddajcie telefon biegłemu.'},
 {'unless': ['p-route'], 'when': ['p3', 'e22'], 'text': 'Aplikacja w telefonie liczy kroki. Policzcie, ile metrów przeszedł Malewski, i porównajcie z drogą do galerii (zagadka „Kroki”).'},
 {'unless': ['show:ku-s2'], 'when': ['e07'], 'text': 'Spektrometr w pracowni może pamiętać więcej niż notatnik. Pokażcie go asystentowi.'},
 {'unless': ['m-q2'], 'when': ['m-q1'], 'text': 'Zapytajcie Malewskiego, co wie o śmierci rzeczoznawczyni. Słuchajcie uważnie każdego słowa.'},
 {'unless': ['n-q3'], 'when': ['m-q2'], 'text': 'Malewski coś wie. Ustalcie, co właściwie powiedziała mu przez telefon kierowniczka sali.'},
 {'text': 'Sprawdźcie każdą rubrykę aktu oskarżenia: motyw, możliwość, sposób, alibi. Do każdej potrzebujecie dowodu, którego Malewski nie wytłumaczy.'},
]

CH = lambda id, q, desc, strong, weak: {'id': id, 'q': q, 'type': 'charge', 'points': 15, 'count': 3, 'desc': desc, 'strong': strong, 'weak': weak}
report = {'questions': [
 CH('r-motive', 'Motyw', 'Dlaczego Konrad Malewski musiał zabić Olgę Rudnicką właśnie w czwartek wieczorem? Dołączcie do trzech dowodów.',
    ['p1', 't7', 'b3', 'e17', 'd03'], ['b1', 'b2', 'e05', 't9', 'e18', 'x5']),
 CH('r-chance', 'Możliwość', 'Że Konrad Malewski był w galerii w czasie zdarzenia. Dołączcie do trzech dowodów.',
    ['e27', 'b1', 't6', 'e29'], ['x5', 'x6', 'e28', 'e25', 'e15', 't5', 't2', 'p3', 'e24']),
 CH('r-method', 'Sposób', 'Jak zabił i jak upozorował wypadek oraz to, że ofiara żyła po 22:00. Dołączcie do trzech dowodów.',
    ['x2', 'e12', 'b2', 'e08', 't10'], ['e06', 'e10', 'e14', 'e05', 'p1', 't2', 'e09']),
 CH('r-alibi', 'Obalenie alibi', 'Że Konrada Malewskiego nie było w hotelu, kiedy twierdził, że był. Dołączcie do trzech dowodów.',
    ['x3', 'p3', 'e23', 't8', 't4', 'p2', 'b1', 't11'], ['x4', 't3', 'x1', 'e22', 'e29', 'p4', 'e21']),
 {'id': 'r-sms', 'q': 'Co dowodzi, że SMS z 22:05 nie wysłała Olga Rudnicka?', 'type': 'multi', 'points': 12,
  'hint': 'Zaznaczcie wszystkie właściwe odpowiedzi. Każda błędna odejmuje punkty za trafną.',
  'options': [['diak', 'Wiadomość ma polskie znaki, których Olga Rudnicka nigdy nie używała'], ['bts', 'Telefon ofiary logował się wtedy do nadajnika przy hotelu, nie przy galerii'],
              ['xrf', 'Spektrometr zamilkł o 20:49, w połowie serii pomiarów'], ['door', 'Po 21:00 nikt nie otwierał tylnych drzwi galerii'],
              ['temp', 'Lekarz ustalił czas zgonu na 20:00–21:00'], ['sign', 'Wiadomość jest podpisana inicjałem, a Olga zawsze podpisywała się imieniem']],
  'correct': ['diak', 'bts', 'xrf']},
 {'id': 'r-slip', 'q': 'Co Konrad Malewski wiedział o śmierci Olgi, czego nie mógł wiedzieć niewinny?', 'type': 'single', 'points': 8,
  'options': [['ladder', 'Że ciało leżało przy drabinie, choć nikt mu tego nie powiedział'], ['statue', 'Że cios zadano statuetką'],
              ['time', 'Że Olga zginęła przed dziewiątą'], ['phone', 'Że telefon ofiary zniknął']],
  'correct': 'ladder'},
 {'id': 'r-liars', 'q': 'Kto, oprócz Konrada Malewskiego, skłamał w zeznaniach?', 'type': 'multi', 'points': 8,
  'hint': 'Zaznaczcie wszystkie właściwe osoby. Każda błędna odejmuje punkty za trafną.',
  'options': [['ewe', 'Ewelina Malewska'], ['kal', 'Ryszard Kaliszan'], ['nat', 'Natalia Wierzbińska'], ['kuba', 'Jakub Sarna'], ['gru', 'Tadeusz Gruszka']],
  'correct': ['ewe', 'kal']},
 {'id': 'r-order', 'q': 'Ułóżcie wydarzenia czwartku we właściwej kolejności.', 'type': 'order', 'points': 12,
  'items': [['call', 'Olga Rudnicka dzwoni do Konrada Malewskiego'], ['leave', 'Mężczyzna w kapeluszu wychodzi bocznym wejściem hotelu'],
            ['xrf', 'Spektrometr zapisuje ostatni pomiar serii'], ['in', 'Ktoś otwiera od środka tylne drzwi galerii'],
            ['shadow', 'Kamera w sali zapisuje cień postaci przy cokole'], ['out', 'Tylne drzwi galerii otwierają się od środka po raz drugi'],
            ['back', 'Malewski wraca do hotelu mokry od śniegu'], ['speech', 'Malewski przemawia na gali'], ['fake', 'Z telefonu Olgi wychodzi SMS do asystenta']],
  'correct': ['call', 'leave', 'xrf', 'in', 'shadow', 'out', 'back', 'speech', 'fake']},
]}

solution = {
 'summary': 'Olgę Rudnicką zabił Konrad Malewski. Rzeczoznawczyni wykryła w pejzażu, który sprzedawał za 1,4 mln zł, biel tytanową — obraz nie mógł powstać w 1908 roku — i w czwartek o 18:10 powiedziała mu, że w piątek opinia trafi do kupującego. Galeria musiałaby oddać 400 tys. zł zadatku, a na rachunku był komornik. O 20:40 Malewski wyszedł z gali bocznym wejściem, doszedł pieszo do galerii, Rudnicka otworzyła mu tylne drzwi. Uderzył ją brązową statuetką, upozorował upadek z drabiny, zabrał jej telefon i notatnik i o 21:14 był z powrotem w hotelu. O 22:05 z hotelowej toalety wysłał z jej telefonu SMS do asystenta, żeby wyglądało, że żyła.',
 'steps': [
  {'h': 'Wypadek, którego nie było', 'p': 'Na szczeblach drabiny nienaruszony pył, na półce z ramami nietknięty kurz. Sekcja: jedno uderzenie od tyłu i z góry ciężkim odlewem, rana nie mogła powstać przy upadku. „Tancerka” stoi tyłem do sali, przesunięta na cokole, z krwią w zagłębieniach odlewu.'},
  {'h': 'Wiadomość, której nie napisała', 'p': 'Olga nigdy nie używała polskich znaków — wiadomość z 18:31 nie ma ani jednego ogonka. Ta z 22:05 ma „ę” i „ą”. Telefon wysłał ją ze stacji przy ulicy Ogrodowej, która nie obejmuje galerii, a dwie minuty później został wyłączony. Spektrometr zapisał ostatni pomiar o 20:49 i przerwał serię w połowie.'},
  {'h': 'Wpadka przy drabinie', 'p': 'Malewski powiedział o drabinie, zanim ktokolwiek mu o niej powiedział: kierowniczka sali przekazała mu tylko, że Olga nie żyje, a patrol nie udzielił mu informacji. Tę drabinę widział tylko sprawca.'},
  {'h': 'Alibi z dziurą', 'p': 'Szef sali, fotograf, monitoring bocznego wejścia i SMS-y od żony: od 20:40 do 21:14 Malewskiego nie było w hotelu. Telefonu z Nowego Jorku nie było — nie ma go ani w billingu, ani w rejestrze połączeń. Aplikacja liczyła kroki: 3 024, około 2 240 metrów, czyli dokładnie droga do galerii i z powrotem.'},
  {'h': 'Na miejscu', 'p': 'O 20:53 i 20:58 telefon Malewskiego logował się do stacji przy Starym Rynku. O 20:51 ktoś od środka otworzył tylne drzwi — bez karty da się wejść tylko wtedy, gdy ktoś otworzy. Ślady butów z błotem pośniegowym (śnieg zaczął padać o 20:45) prowadzą od tych drzwi do pracowni i pod cokół. Laboratorium: zostawiły je buty Malewskiego, z tym samym pęknięciem wstawki.'},
  {'h': 'Motyw', 'p': 'Usunięta o 23:41 wiadomość od Olgi: „Obraz nie mógł powstać w 1908 roku. Jutro o 10:00 przekazuję opinię panu Kaliszanowi”. Umowa: przy negatywnej opinii galeria oddaje zadatek w podwójnej wysokości — 400 tys. zł. Zadatek poszedł na zaległe raty kredytu, na rachunku zajęcie komornicze, na domu ostrzeżenie o egzekucji. W maju 2025 roku galeria zapłaciła 42 tys. zł za „obraz olejny z kolekcji prywatnej”, miesiąc przed ekspertyzą dokumentów we Wrocławiu.'},
  {'h': 'Fałszywe tropy', 'p': 'Ewelina Malewska kryła męża, mówiąc o „kilku minutach”. Ryszard Kaliszan ukrył, że wiedział o problemie — ale był w operze, a negatywna opinia dawała mu podwójny zadatek. Natalia Wierzbińska, Jakub Sarna i Tadeusz Gruszka mówili prawdę.'},
 ]}

endings = {
 'correct': {'title': 'Cień w galerii', 'text': 'Prokurator Kurek podpisuje akt oskarżenia w poniedziałek rano. Konrad Malewski do końca nie mówi ani słowa bez adwokata, ale sąd nie potrzebuje jego słów: ma kroki, nadajniki, buty i wiadomość z polskimi literami. „Pejzaż z Kazimierza” trafia do depozytu prokuratury jako dowód rzeczowy. Ryszard Kaliszan odzyskuje zadatek dopiero z masy upadłości galerii. Jakub Sarna kończy serię pomiarów od punktu P19.',
  'decision': {'q': 'Akt przyjęty. Co jeszcze zrobicie w tej sprawie?', 'options': [
   {'id': 'gallery', 'label': 'Wnioskować o zbadanie wszystkich obrazów sprzedanych przez Galerię Lessar od 2015 roku', 'text': 'Biegli badają czternaście obrazów. W trzech znajdują pigmenty, których malarze nie mogli znać. Wszystkie trzy miały „pełną dokumentację”. Sprawa Malewskiego rozrasta się o oszustwa na ponad cztery miliony złotych.'},
   {'id': 'olga', 'label': 'Przekazać niedokończoną opinię dr Rudnickiej do druku, z nazwiskiem autorki', 'text': 'Jakub Sarna kończy pomiary i składa opinię tak, jak zrobiłaby to Olga. Na pierwszej stronie, zamiast podpisu, wpisuje: „dr Olga Rudnicka (1979–2027), badania dokończył zespół jej pracowni”. Opinia trafia do akt sądowych jako dowód.'},
   {'id': 'vesper', 'label': 'Ustalić, kto we Wrocławiu uwierzytelnił dokumenty proweniencyjne obrazu', 'text': 'Pracownia VESPER odpowiada uprzejmym pismem: ekspertyza dotyczyła wyłącznie papieru i atramentu, które są „zgodne z epoką”, a za treść dokumentów pracownia nie odpowiada. Pismo podpisuje prezes, Teodor Ancel. W załączniku przesyła cennik usług na rok 2027.'},
  ]}},
 'wrong': {'charge': {'title': 'Odesłany akt', 'text': 'Konrad Malewski wychodzi z prokuratury z adwokatem i uprzejmym uśmiechem. Do sprzedaży pejzażu nie dojdzie, ale on sam pozostaje na wolności.'}},
 'partial': 'Akt przyjęto, ale część rubryk opiera się na poszlakach. Obrona będzie miała o co walczyć.',
}

breakthroughs = [
 {'id': 'b-sms', 'when': 'show:ku-s1', 'title': 'Polskie litery', 'text': 'Olga Rudnicka nigdy nie pisała polskich znaków. Wiadomość z 22:05 ma je wszystkie. O tej godzinie jej telefon trzymał w ręku ktoś inny.'},
 {'id': 'b-bts', 'when': 'b2', 'title': 'Nadajnik przy hotelu', 'text': 'O 22:05 telefon Olgi Rudnickiej logował się do stacji przy ulicy Ogrodowej, kilkadziesiąt metrów od sali, w której bawili się goście gali. Galerii ten nadajnik nie obejmuje.'},
 {'id': 'b-route', 'when': 'p-route', 'title': 'Ponad dwa kilometry', 'text': 'Przez trzydzieści cztery minuty „rozmowy z Nowym Jorkiem” Konrad Malewski przeszedł ponad dwa kilometry — dokładnie tyle, ile wynosi droga z hotelu do galerii i z powrotem.'},
 {'id': 'b-shoe', 'when': 'e27', 'title': 'Podkowa na obcasie', 'text': 'Ślady w korytarzu galerii zostawiły buty Konrada Malewskiego, razem z błotem pośniegowym z czwartkowego wieczoru.'},
]

tableMode = {'parBonus': 6, 'locations': [
 {'id': 'hq', 'name': 'Centrala wydziału', 'kind': 'Zapytania przez telefon i e-mail',
  'desc': 'Biurko w komendzie przy Kochanowskiego. Każde zapytanie to jeden ruch, odpowiedzi przychodzą od razu.',
  'img': 'assets/places/001-hq.webp',
  'spots': [
   spot('sp-hq-imgw', 'IMGW', 'Prosicie o dane o opadach w centrum Poznania.', ['x1']),
   spot('sp-hq-zms', 'Zakład Medycyny Sądowej', 'Prosicie o wnioski z sekcji zwłok.', ['x2']),
   spot('sp-hq-hotel', 'Ochrona hotelu Atrium Warta', 'Żądacie wydania nagrań z monitoringu hotelu.', ['x3']),
   spot('sp-hq-anpr', 'Parking hotelu', 'Prosicie o zapis kamery przy szlabanie garażu.', ['x4']),
   spot('sp-hq-access', 'Firma ochrony galerii — zamki', 'Prosicie o dziennik kontroli dostępu Galerii Lessar.', ['x5']),
   spot('sp-hq-cam', 'Firma ochrony galerii — kamera', 'Prosicie o zdarzenia i kadry z kamery w sali wystawowej.', ['x6']),
  ]}], 'questions': {}}

db = {'date': N, 'bases': ['osoby', 'pojazdy', 'firmy', 'ksiegi'], 'attach': [
 {'rec': 'O-008-mal', 'ev': 'd01', 'paths': [{'q': {'nazwisko': 'Malewski', 'imie': 'Konrad'}, 'from': ['e04']}]},
 {'rec': 'F-008-lessar', 'ev': 'd02', 'paths': [{'q': {'nazwa': 'Galeria Lessar'}, 'from': ['e17']}]},
 {'rec': 'K-008-mal', 'ev': 'd03', 'paths': [{'q': {'nr': KW_MAL}, 'from': ['b3']}]},
 {'rec': 'V-008-mal', 'ev': 'd04', 'paths': [{'q': {'nr': PLATE}, 'from': ['x4']}]},
]}
