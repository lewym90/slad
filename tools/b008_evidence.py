# Sprawa 008 „Cień w galerii” — dowody (część skryptu build_008.py)
D = '2027-02-11'; N = '2027-02-12'
from b008_db import KW_MAL, KRS_LES, PLATE

def ev(id, type, title, summary, body, **kw):
    d = {'id': id, 'type': type, 'title': title, 'summary': summary, 'body': body}
    d.update({k: v for k, v in kw.items() if v is not None})
    return d

def T(h, m, text, src, day=D):
    return [f'{day} {h:02d}:{m:02d}', text, src]

PROLOGUE = [
 'Sala balowa hotelu Atrium Warta w Poznaniu. Konrad Malewski, właściciel Galerii Lessar i mecenas dzisiejszej gali, przeprasza gości przy stoliku numer trzy: telefon z Nowego Jorku. Zdejmuje z oparcia krzesła płaszcz i kapelusz.',
 'Dwie i pół godziny wcześniej dr Olga Rudnicka powiedziała mu przez telefon, że pejzaż, który sprzedaje za półtora miliona złotych, jest fałszerstwem. Jutro o dziesiątej jej opinia trafi do kupującego.',
 'Rudnicka sama otwiera mu tylne drzwi galerii. Słucha go kilka minut w pracowni i kręci głową. Malewski wychodzi do sali, jakby chciał ochłonąć. Wraca z brązową statuetką z cokołu przy wejściu. Rudnicka stoi już tyłem, przy sztaludze.',
 'Potem działa szybko i spokojnie. Przewraca drabinę i układa ciało pod regałem z ramami, jakby kobieta spadła. Statuetkę wyciera i odstawia na cokół. Zabiera notatnik z pomiarami i telefon Rudnickiej. Tylne drzwi zatrzaskują się za nim same.',
 'Kwadrans po dziewiątej jest z powrotem w hotelu. O wpół do dziesiątej przemawia o mecenacie i zaufaniu. Dostaje owację.',
 'O 22:05, w hotelowej toalecie, pisze z telefonu Rudnickiej do jej asystenta, że jeszcze pracuje i zamknie galerię sama. Potem wyłącza telefon. W nocy, wyprowadzając psa, wrzuca go do Warty.',
 'Konrad Malewski ma alibi: stu pięćdziesięciu świadków, owację i wiadomość od ofiary wysłaną godzinę po jej śmierci. Wy wiecie, że to on. Teraz musicie to udowodnić.',
]

XRF = ['Seria S-07 „Szreniawa — podmalowanie, dokumentacja”, plan: 24 punkty (P01–P24)', '']
_t = ['19:05:40', '19:11:52', '19:17:31', '19:23:48', '19:29:15', '19:35:02', '19:41:27', '19:47:10', '19:53:36',
      '19:59:04', '20:05:21', '20:11:49', '20:17:08', '20:23:40', '20:29:55', '20:35:13', '20:43:02', '20:49:12']
for i, t in enumerate(_t):
    ti = i + 1 in (3, 7, 11, 14, 18)
    XRF.append(f'{t}  P{i + 1:02d}  Pb Ca Fe Zn{" Ti" if ti else "   "}   {"TYTAN WYKRYTY" if ti else "—"}')

evidence = [
 # ---------- AKTA POCZĄTKOWE ----------
 ev('e00', 'Prolog', 'Prolog — to wiecie tylko wy', 'Czwartek, 11 lutego, 20:38. Tego nie ma w aktach śledczych.', PROLOGUE + [
   {'note': 'Prolog to nie dowód. Nie da się go okazać, dołączyć do wniosku ani wpisać do aktu oskarżenia. Każdą rzecz z prologu musicie udowodnić tym, co znajdziecie.'}],
   start=True, noProof=True),
 ev('e01', 'Raport', 'Raport z miejsca zdarzenia', 'Piątek, 8:40. Pierwsze ustalenia patrolu w Galerii Lessar.', [
   {'kv': [['Miejsce', 'Galeria Lessar, ul. Wodna 12, Poznań — pracownia konserwatorska na zapleczu'],
           ['Zmarła', 'dr Olga Rudnicka, 47 l., historyczka sztuki, rzeczoznawczyni'],
           ['Zgłoszenie', 'Natalia Wierzbińska, kierowniczka sali wystawowej, telefon na 112 o 8:06'],
           ['Znalazła', 'Natalia Wierzbińska, około 8:04']]},
   'Ciało leżało na podłodze pracowni, pod regałem z ramami, obok przewróconej aluminiowej drabiny. Rana tyłu głowy. W pracowni paliło się światło, a lampa UV nad sztalugą była włączona. Drzwi frontowe i tylne zamknięte, alarm nieuzbrojony.',
   {'note': 'Wstępna ocena patrolu: nieszczęśliwy wypadek — upadek z drabiny.'},
   {'note': 'O 9:05 przed galerią pojawił się właściciel, Konrad Malewski. Zgodnie z poleceniem nie wpuszczono go na miejsce i nie przekazano mu żadnych informacji o okolicznościach zdarzenia. — st. sierż. Paweł Nowicki'}],
   start=True, time=[T(8, 4, 'Natalia Wierzbińska znajduje ciało Olgi Rudnickiej w pracowni', 'Raport', N), T(8, 6, 'Zgłoszenie na 112', 'Raport', N),
                     T(9, 5, 'Konrad Malewski przyjeżdża pod galerię; nie otrzymuje informacji o okolicznościach', 'Raport', N)]),
 ev('e02', 'Zlecenie', 'Polecenie prokuratora', 'Wypadek czy zabójstwo — i kto ma alibi.', [
   {'quote': 'Rzeczoznawczyni ginie wieczorem, zanim odda opinię o obrazie za półtora miliona. Właściciel galerii ma najlepszy powód i najlepsze alibi w mieście: stu pięćdziesięciu świadków. Przeczucie to nie dowód. Jeśli mam podpisać akt oskarżenia, każda jego rubryka musi stać na dowodach: motyw, możliwość, sposób i obalenie alibi.', 'by': 'prok. Joanna Kurek, Prokuratura Rejonowa Poznań-Stare Miasto'},
   {'kv': [['Zakres', 'przyczyna śmierci Olgi Rudnickiej; sprawca; jak i kiedy doszło do zdarzenia; motyw'],
           ['Dostęp', 'galeria, hotel Atrium Warta, rejestry PESEL, CEPiK, KRS i EKW'],
           ['Na wniosek', 'przeszukania, dane telekomunikacyjne, dane bankowe — tylko za moją zgodą, z uzasadnieniem']]}],
   start=True),
 ev('e03', 'Opinia', 'Wstępna opinia lekarza', 'Oględziny w pracowni, piątek 9:10.', [
   'Rana tłuczona okolicy ciemieniowej z wgnieceniem kości. Zadana jednym uderzeniem twardego, ciężkiego przedmiotu. Na łokciu stłuczenie.',
   {'kv': [['Szacowany czas zgonu', 'między 20:00 a 23:00 w czwartek'], ['Śmierć', 'najpewniej w ciągu kilku minut od urazu'], ['Ślady walki', 'brak']]},
   {'note': 'Czy rana mogła powstać przy upadku z drabiny, rozstrzygnie sekcja.'}],
   start=True),
 ev('e04', 'Wykaz', 'Osoby w sprawie', 'Lista sporządzona przez patrol.', [
   {'kv': [['Galeria Lessar', 'Konrad Malewski (właściciel, prezes spółki), Natalia Wierzbińska (kierowniczka sali wystawowej)'],
           ['Pracownia pokrzywdzonej', 'Jakub Sarna, asystent laboratoryjny dr Rudnickiej'],
           ['Kupujący obraz', 'Ryszard Kaliszan, kolekcjoner'],
           ['Gala w hotelu Atrium Warta', 'Ewelina Malewska (żona właściciela galerii); Tadeusz Gruszka (szef sali bankietowej hotelu)']]},
   {'note': 'Konrad i Ewelina Malewscy spędzili czwartkowy wieczór na gali Fundacji „Sztuka Pomaga” w hotelu Atrium Warta przy ul. Ogrodowej. Galeria leży przy Starym Rynku.'}],
   start=True),

 # ---------- PRACOWNIA ----------
 ev('e06', 'Oględziny', 'Drabina i regał z ramami', 'Przy ciele, pod ścianą pracowni.', [
   'Aluminiowa drabina przystawna leży na podłodze obok obrysu ciała, wzdłuż regału z ramami. Zwykle stoi oparta o regał.',
   'Na szczeblach równa warstwa białego pyłu z cięcia passe-partout. Nie ma w niej żadnego odcisku podeszwy ani palców, także na górnych szczeblach. Na najwyższej półce regału, na wysokości około 2,2 m, ramy leżą w nienaruszonym kurzu. Nikt ich niedawno nie ruszał.']),
 ev('e07', 'Przedmiot', 'Spektrometr na statywie', 'Ręczny spektrometr XRF przed sztalugą.', [
   'Ręczny spektrometr fluorescencji rentgenowskiej na statywie, wycelowany w dolną część obrazu. Ekran wygaszony. Po wybudzeniu urządzenie prosi o hasło serwisowe.',
   {'note': 'Na miejscu nie da się przejrzeć pamięci urządzenia. Laboratorium kryminalistyczne może ją odczytać, jeśli wie, czego szukać.'}]),
 ev('e09', 'Oględziny', 'Obuwie i kurtka pokrzywdzonej', 'Pod biurkiem pracowni i na wieszaku.', [
   'Pokrzywdzona ma na nogach filcowe kapcie. Jej zimowe botki stoją pod biurkiem: suche, czyste, bez śladu błota czy soli. Puchowa kurtka na wieszaku przy drzwiach jest sucha.',
   {'note': 'Wieczorem pokrzywdzona nie wychodziła z galerii na dwór.'}]),
 ev('e10', 'Oględziny', 'Torba pokrzywdzonej', 'Skórzana torba na krześle przy biurku.', [
   'W torbie: portfel z dokumentami i kartami, klucze, okulary w etui, laptop zablokowany hasłem, ołówki i kalka z planem pomiarów.',
   {'note': 'Brak telefonu komórkowego pokrzywdzonej. Telefonu nie znaleziono ani w pracowni, ani nigdzie w galerii. Brak też notatek z pomiarów — w torbie i na biurku nie ma żadnego notatnika.'}]),
 ev('e11', 'Przedmiot', 'Obraz na sztaludze', 'Pejzaż pod lampą UV.', [
   {'kv': [['Autor (według dokumentów)', 'Witold Szreniawa (1879–1938)'], ['Tytuł', '„Pejzaż z Kazimierza”'], ['Technika', 'olej na płótnie, 65 × 81 cm'],
           ['Sygnatura', 'p.d.: „W. Szreniawa 1908”'], ['Na odwrocie', 'naklejka „Salon TPSP Kraków 1909, nr 214”, stempel „Kolekcja prywatna”']]},
   {'note': 'Na kalce przypiętej do sztalugi plan 24 punktów pomiarowych, oznaczonych od P01 do P24.'}]),

 # ---------- SALA WYSTAWOWA ----------
 ev('e12', 'Oględziny', 'Statuetka „Tancerka”', 'Brąz na cokole przy przejściu na zaplecze.', [
   'Brązowa statuetka „Tancerka” (art déco, około 1925 r.), wysokość 38 cm, waga 4,1 kg, na podświetlanym cokole przy łuku prowadzącym z sali na korytarz zaplecza. Stoi twarzą do ściany.',
   'Na szklanym blacie cokołu, w kurzu, widać dwa okrągłe ślady podstawy: stary i nowy, przesunięty o kilka centymetrów.',
   {'note': 'Technik w świetle UV i testem na krew: w zagłębieniach odlewu, w fałdach sukni i przy podstawie śladowe ilości krwi. Powierzchnię wytarto. Brak linii papilarnych. Krew zabezpieczono do badań porównawczych z krwią pokrzywdzonej.'}]),
 ev('e13', 'Przedmiot', 'Kamera w sali wystawowej', 'Kopułka pod sufitem, w rogu przy wejściu.', [
   'Kamera K2 firmy ochrony „Argus”. Obejmuje salę od drzwi frontowych po łuk na korytarz zaplecza. Pracownię, korytarz i tylne drzwi ma poza zasięgiem.',
   {'note': 'Kamera nagrywa po wykryciu ruchu, a zapis trafia do chmury firmy ochrony. Wydruk zdarzeń i kadry wydaje firma.'}]),
 ev('e14', 'Dokument', 'Katalog wystawy „Brąz i światło”', 'Na ladzie przy wejściu.', [
   'Katalog wystawy otwartej 1 lutego 2027 r. Na stronie siódmej zdjęcie sali: „Tancerka” na cokole przy łuku, zwrócona twarzą do okna wystawowego, tak by było ją widać z ulicy.']),

 # ---------- KORYTARZ ZAPLECZA ----------
 ev('e15', 'Ślad', 'Ślady obuwia w korytarzu', 'Linoleum od tylnych drzwi do drzwi pracowni.', [
   'Zaschnięte ślady obuwia z osadem błota pośniegowego i soli drogowej. Prowadzą od tylnych drzwi do progu pracowni i z powrotem, a dwa odbicia także pod łuk do sali.',
   {'kv': [['Obuwie', 'męskie, rozmiar około 44'], ['Podeszwa', 'gładka, skórzana'], ['Obcas', 'gumowa wstawka w kształcie podkowy z drobnym napisem; na prawym obcasie pęknięcie wstawki']]},
   {'note': 'Według kartki na drzwiach firma sprzątająca myła korytarz w czwartek o 17:45. Ślady powstały później.'}]),
 ev('e16', 'Oględziny', 'Tylne drzwi galerii', 'Stalowe drzwi z korytarza na podwórze od ul. Wodnej.', [
   'Od zewnątrz czytnik kart, od środka przycisk wyjścia. Drzwi mają samozamykacz, a zamek zatrzaskuje się sam. Nie ma dzwonka ani wizjera.',
   {'note': 'Kto przychodzi od podwórza bez karty, musi zapukać i poczekać, aż ktoś ze środka mu otworzy.'}]),

 # ---------- BIURO GALERII ----------
 ev('e17', 'Dokument', 'Umowa sprzedaży obrazu', 'Z segregatora w biurze.', [
   {'kv': [['Umowa', 'nr 14/2026 z 18 grudnia 2026 r.'], ['Sprzedający', f'Galeria Lessar sp. z o.o., KRS {KRS_LES}, reprezentowana przez prezesa zarządu Konrada Malewskiego'],
           ['Kupujący', 'Ryszard Kaliszan'], ['Przedmiot', 'Witold Szreniawa, „Pejzaż z Kazimierza”, olej na płótnie, 1908'],
           ['Cena', '1 400 000 zł'], ['§ 3', 'zadatek 200 000 zł płatny przy podpisaniu umowy'],
           ['§ 4', 'pozostała kwota płatna do 19 lutego 2027 r., po pozytywnej opinii niezależnej rzeczoznawczyni wskazanej przez Kupującego — dr Olgi Rudnickiej'],
           ['§ 5', 'w razie opinii negatywnej Sprzedający zwraca Kupującemu zadatek w podwójnej wysokości']]}]),
 ev('e18', 'Ekspertyza', 'Ekspertyza dokumentów proweniencyjnych', 'Teczka obrazu w szafie biurowej.', [
   {'kv': [['Wykonawca', 'Pracownia Konserwacji i Ekspertyz Papieru VESPER sp. z o.o., Wrocław'], ['Numer i data', 'nr 2025/117, 23 czerwca 2025 r.'],
           ['Zamawiający', 'Galeria Lessar sp. z o.o.'], ['Przedmiot', 'rachunek Salonu TPSP w Krakowie z 1909 r. i list malarza do kolekcjonera z 1910 r., dotyczące obrazu „Pejzaż z Kazimierza”'],
           ['Wniosek', 'papier, atrament i stemple zgodne z epoką; brak śladów późniejszych ingerencji'], ['Podpis', 'Teodor Ancel, prezes zarządu']]},
   {'note': 'Ekspertyza dotyczy wyłącznie dokumentów. Samego obrazu VESPER nie badał.'}]),
 ev('e19', 'Fotografia', 'Zdjęcie ślubne w biurze', 'Oprawione, na regale za biurkiem.', [
   'Państwo Malewscy przed poznańskim ratuszem, w deszczu konfetti. Rama ze srebrzonego mosiądzu.',
   {'quote': 'Ewelina i Konrad · 14 sierpnia 2002', 'by': 'grawer na tabliczce ramy'}]),
 ev('e20', 'Dokument', 'Zeszyt kart dostępu', 'Przy biurku kierowniczki sali.', [
   {'kv': [['K. Malewski', 'karta pracownicza'], ['N. Wierzbińska', 'karta pracownicza'], ['SERWIS', 'firma sprzątająca'],
           ['GOŚĆ 1', 'wydana 8.02.2027 dr Oldze Rudnickiej (podpis N.W.)'], ['GOŚĆ 2', 'w szufladzie biurka']]},
   {'note': 'Karta GOŚĆ 2 leży w szufladzie. Karta GOŚĆ 1 była w portfelu pokrzywdzonej.'}]),

 # ---------- HOTEL ATRIUM WARTA ----------
 ev('e21', 'Dokument', 'Program gali', 'Fundacja „Sztuka Pomaga”, czwartek 11.02.', [
   {'log': ['19:30  powitanie gości', '20:00  kolacja', '21:30  słowo mecenasa wieczoru — Konrad Malewski, Galeria Lessar', '21:45  aukcja charytatywna', '23:00  zakończenie']},
   {'note': 'Na odwrocie plan sali: stolik nr 3 — Konrad i Ewelina Malewscy oraz czworo gości fundacji. Hotel Atrium Warta, ul. Ogrodowa 7, Poznań.'}],
   time=[T(21, 30, 'Konrad Malewski przemawia na gali (według programu)', 'Program gali')]),
 ev('e22', 'Notatka', 'Pomiar drogi: hotel — galeria', 'Sprawdziliście boczne wejście hotelu od ulicy Ogrodowej.', [
   'Boczne wejście hotelu prowadzi z ulicy Ogrodowej korytarzem gospodarczym prosto do sali balowej, z pominięciem holu i recepcji.',
   {'kv': [['Najkrótsza droga piesza', 'od bocznego wejścia hotelu do tylnych drzwi Galerii Lessar: 1 090 m'], ['Czas przejścia', 'około 12 minut normalnym krokiem']]}]),
 ev('e23', 'Fotografia', 'Zdjęcia fotografa gali', 'Pliki z aparatu fotografa fundacji, z godzinami zapisu.', [
   {'kv': [['20:47', 'stolik nr 3: Ewelina Malewska i czworo gości; krzesło obok niej puste, na oparciu nic nie wisi'],
           ['21:31', 'przemówienie: Konrad Malewski na scenie; nogawki spodni do połowy łydki ciemniejsze od mokra, czubki butów z białymi zaciekami'],
           ['22:58', 'licytacja: Konrad Malewski z młotkiem przy pulpicie']]}],
   time=[T(20, 47, 'Krzesło Konrada Malewskiego przy stoliku nr 3 jest puste, bez płaszcza', 'Zdjęcia fotografa gali'),
         T(21, 31, 'Konrad Malewski przemawia, ma mokre nogawki i buty', 'Zdjęcia fotografa gali')]),
 ev('e29', 'Ustalenie', 'Droga Malewskiego 20:40–21:14', 'Wasze wyliczenie z aplikacji „Zdrowie” i pomiaru trasy.', [
   '3 024 kroki po 74 cm to około 2 240 metrów. Najkrótsza droga z bocznego wejścia hotelu do tylnych drzwi galerii ma 1 090 m, tam i z powrotem — 2 180 m.',
   {'note': 'Odcinek 20:40–20:52 (1 512 kroków, około 1 120 m) odpowiada drodze do galerii, odcinek 21:00–21:14 (1 466 kroków, około 1 085 m) — drodze z powrotem. Między 20:52 a 21:00 Malewski prawie się nie ruszał: 46 kroków.'}],
   time=[T(20, 52, 'Malewski kończy marsz 1 120 m od hotelu', 'Wyliczenie'), T(21, 0, 'Malewski rusza w drogę powrotną', 'Wyliczenie')]),

 # ---------- DOM MALEWSKICH (przeszukanie na wniosek) ----------
 ev('e24', 'Przedmiot', 'Buty Konrada Malewskiego', 'Zabezpieczone w garderobie przy wejściu.', [
   'Czarne skórzane półbuty, rozmiar 44, skórzana podeszwa, na obcasach gumowe wstawki w kształcie podkowy. Wypchane gazetą, jakby suszone. Na cholewkach białe zacieki soli, w szwach podeszwy zaschnięte błoto pośniegowe. Wstawka prawego obcasa pęknięta.']),
 ev('e25', 'Przedmiot', 'Kapelusz i paragon z pralni', 'Z szafy w przedpokoju i z kieszeni marynarki.', [
   'Grafitowy filcowy kapelusz z szerokim rondem. Na rondzie i denku zacieki po roztopionym śniegu.',
   {'kv': [['Paragon', 'Pralnia chemiczna „Perła”, ul. Szamarzewskiego 2, Poznań'], ['Data', 'piątek 12.02.2027, 7:32'], ['Usługa', 'czyszczenie płaszcza wełnianego, ekspres']]}],
   time=[T(7, 32, 'Konrad Malewski oddaje płaszcz do pralni chemicznej', 'Paragon z pralni', N)]),
 ev('e26', 'Przedmiot', 'Telefon Konrada Malewskiego', 'Zatrzymany przy przeszukaniu domu.', [
   'Smartfon w skórzanym etui, zablokowany czterocyfrowym kodem. Właściciel odmówił podania kodu.',
   {'note': 'Telefon można przejrzeć po odblokowaniu: kodem albo przez biegłego.'}],
   phone={'owner': 'Konrad Malewski', 'clock': '10:47', 'pin': '1408', 'expert': 4, 'pinFrom': ['st:n-c6', 'e19'],
          'lockText': 'Czterocyfrowy kod. Właściciel go nie poda, ale może ktoś wie, jakich kodów używa.',
          'apps': [{'id': 'msg', 'name': 'Wiadomości', 'icon': '✉', 'items': ['p4']}, {'id': 'calls', 'name': 'Telefon', 'icon': '☎', 'items': ['p2']},
                   {'id': 'health', 'name': 'Zdrowie', 'icon': '♥', 'items': ['p3']}, {'id': 'photos', 'name': 'Zdjęcia', 'icon': '▣', 'items': ['p5']},
                   {'id': 'bin', 'name': 'Ostatnio usunięte', 'icon': '🗑', 'items': ['p1']}]}),

 # ---------- LABORATORIUM ----------
 ev('e08', 'Analiza', 'Odczyt pamięci spektrometru', 'Laboratorium kryminalistyczne KWP w Poznaniu.', [
   {'note': 'Zegar urządzenia zgodny z czasem urzędowym (odchyłka +3 s). Wydruk ostatniej serii pomiarów z czwartku 11.02.'},
   {'log': XRF},
   {'note': 'Po 20:49:12 urządzenie nie zapisało żadnego pomiaru. Punkty P19–P24 pozostały niezmierzone. O 21:19 spektrometr przeszedł w uśpienie po 30 minutach bez użycia.'}],
   time=[T(20, 49, 'Spektrometr zapisuje ostatni pomiar serii (P18 z 24)', 'Odczyt spektrometru')]),
 ev('e27', 'Opinia', 'Porównanie śladów obuwia', 'Laboratorium kryminalistyczne KWP w Poznaniu.', [
   'Porównano ślady z korytarza galerii z obuwiem zabezpieczonym u Konrada Malewskiego.',
   {'kv': [['Zgodność cech grupowych', 'rozmiar, kształt podeszwy i obcasa, gumowa wstawka w kształcie podkowy z napisem'],
           ['Zgodność cech indywidualnych', 'starcie zewnętrznej krawędzi lewego obcasa; pęknięcie wstawki prawego obcasa, widoczne w śladzie przy progu pracowni'],
           ['Osad', 'błoto pośniegowe i sól drogowa o tym samym składzie w śladach i w szwach podeszwy']]},
   {'note': 'Wniosek: ślady w korytarzu Galerii Lessar pozostawiło obuwie zabezpieczone u Konrada Malewskiego.'}]),
 ev('e28', 'Analiza', 'Analiza cienia z kamery K2', 'Laboratorium kryminalistyczne KWP w Poznaniu.', [
   'Cień na kadrze z 20:55:37 rzuca na ścianę sali lampa w korytarzu zaplecza. Z położenia lampy, łuku i ściany wynika, że postać miała około 182–188 cm wzrostu i nosiła kapelusz z szerokim rondem oraz płaszcz do kolan.',
   {'note': 'Obrys ronda zgadza się z kapeluszem zabezpieczonym u Konrada Malewskiego. Twarzy nie widać — to cień, nie wizerunek.'}]),

 # ---------- OD ŚWIADKÓW ----------
 ev('e05', 'Zrzut ekranu', 'Wiadomości od Olgi do Jakuba Sarny', 'Z telefonu asystenta, czwartek 11.02.', [
   {'quote': '18:31 · Olga: Kuba, mamy problem z Szreniawa. Biel tytanowa w podmalowaniu, pewne. Jutro o 9 w pracowni, przygotuj druk opinii. Siedze tu jeszcze ze 2-3 godziny.', 'by': 'rozmowa „Olga” w telefonie Jakuba Sarny'},
   {'quote': '22:05 · Olga: Siedzę jeszcze nad Szreniawą. Zamknę sama koło 23. Nie dzwoń, muszę się skupić.', 'by': 'rozmowa „Olga” w telefonie Jakuba Sarny'},
   {'quote': '22:06 · Kuba: OK, dobranoc', 'by': 'rozmowa „Olga” w telefonie Jakuba Sarny'}],
   time=[T(18, 31, 'SMS od Olgi do Jakuba Sarny: „mamy problem z Szreniawa”', 'Telefon J. Sarny'), T(22, 5, 'SMS z telefonu Olgi do Jakuba Sarny: „Siedzę jeszcze nad Szreniawą”', 'Telefon J. Sarny')]),
 ev('t1', 'Notatka', 'Wersja Konrada Malewskiego', 'Pierwsze przesłuchanie właściciela galerii.', [
   'Konrad Malewski twierdzi, że w czwartek od 19:30 do 23:00 był na gali w hotelu Atrium Warta i nie wychodził z budynku. O 21:30 przemawiał, potem prowadził licytację.'], testimony=True),
 ev('t2', 'Notatka', 'Malewski i drabina', 'Skąd wiedział, że ciało leżało przy drabinie?', [
   'Konrad Malewski mówił o drabinie, zanim ktokolwiek przekazał mu okoliczności zdarzenia. Natalia Wierzbińska powiedziała mu przez telefon tylko, że pokrzywdzona nie żyje, a patrol nie udzielił mu żadnych informacji. Malewski nie umie wyjaśnić, skąd o tym wiedział.'], testimony=True),
 ev('t3', 'Notatka', 'Malewski wychodził z hotelu', 'Pierwsza zmiana wersji.', [
   'Konrad Malewski przyznaje, że w czasie gali wyszedł przed hotel. Twierdzi, że rozmawiał przez telefon z klientem z Nowego Jorku, stojąc pod daszkiem przy bocznym wejściu.'], testimony=True),
 ev('t4', 'Notatka', 'Malewski: nie było telefonu', 'Druga zmiana wersji.', [
   'Konrad Malewski przyznaje, że między 20:40 a 21:14 nie rozmawiał przez telefon. Twierdzi, że chodził po mieście, bo nie mógł usiedzieć na sali.'], testimony=True,
   time=[T(20, 40, 'Malewski wychodzi z hotelu (przyznaje: nie na telefon, „chodził po mieście”)', 'Zeznanie K. Malewskiego')]),
 ev('t5', 'Notatka', 'Malewski pod galerią', 'Trzecia zmiana wersji.', [
   'Konrad Malewski przyznaje, że w czasie gali doszedł pod galerię i stał na podwórzu przed tylnymi drzwiami. Twierdzi, że nie zapukał i zawrócił.'], testimony=True),
 ev('t6', 'Notatka', 'Malewski w galerii', 'Czwarta zmiana wersji.', [
   'Konrad Malewski przyznaje, że wszedł do galerii — Olga Rudnicka otworzyła mu tylne drzwi — i rozmawiał z nią w pracowni. Twierdzi, że odmówiła wstrzymania opinii, a on wyszedł, kiedy jeszcze żyła.'], testimony=True),
 ev('t7', 'Notatka', 'Malewski znał wyniki', 'Zmiana wersji w sprawie badań obrazu.', [
   'Konrad Malewski przyznaje, że w czwartek o 18:10 Olga Rudnicka zadzwoniła do niego i powiedziała o bieli tytanowej w obrazie. Twierdzi, że jej nie uwierzył i zamówiłby drugą opinię.'], testimony=True,
   time=[T(18, 10, 'Olga Rudnicka mówi Malewskiemu przez telefon o bieli tytanowej', 'Zeznanie K. Malewskiego')]),
 ev('t8', 'Notatka', 'Ewelina Malewska: ponad pół godziny', 'Żona zmienia zeznanie.', [
   'Ewelina Malewska przyznaje, że mąż wyszedł z sali przed dziewiątą i nie było go ponad pół godziny. Dwa razy do niego pisała, nie odpowiadał. Wrócił kwadrans po dziewiątej, przemoczony.'], testimony=True),
 ev('t9', 'Notatka', 'Ryszard Kaliszan: SMS i opera', 'Kupujący zmienia zeznanie.', [
   'Ryszard Kaliszan przyznaje, że o 18:40 dostał od Olgi Rudnickiej SMS z prośbą o spotkanie w piątek o 10:00, bo „sprawa jest poważna”. Wieczór spędził w operze, na „Halce”, od 19:00 do 21:45. Przy negatywnej opinii odzyskałby zadatek w podwójnej wysokości.'], testimony=True),
 ev('t10', 'Notatka', 'Jakub Sarna o wiadomościach Olgi', 'Asystent ogląda zrzut ekranu.', [
   'Jakub Sarna zeznaje, że Olga Rudnicka nigdy nie pisała polskich znaków: miała telefon z angielską klawiaturą i nie zmieniała ustawień. Wiadomość z 18:31 jest bez polskich liter. Wiadomość z 22:05 ma je wszystkie. Według niego tej drugiej Olga nie napisała.'], testimony=True),
 ev('t11', 'Notatka', 'Zeznanie szefa sali hotelu', 'Tadeusz Gruszka, hotel Atrium Warta.', [
   'Około 20:40 Konrad Malewski wstał od stolika nr 3, wziął z oparcia płaszcz i kapelusz i wyszedł z sali. O 21:14 Tadeusz Gruszka spotkał go w korytarzu gospodarczym, od strony bocznego wejścia z ulicy Ogrodowej: mokry płaszcz, śnieg na ramionach, przemoczone buty.'], testimony=True,
   time=[T(20, 40, 'Malewski wychodzi z sali w płaszczu i kapeluszu', 'Zeznanie T. Gruszki'), T(21, 14, 'Malewski w korytarzu od bocznego wejścia, mokry od śniegu', 'Zeznanie T. Gruszki'),
         T(22, 0, 'Malewski idzie do toalety przy holu (wraca po 10 minutach)', 'Zeznanie T. Gruszki')]),

 # ---------- TAJNE AKTA (w trybie wspólnego stołu: Centrala wydziału) ----------
 ev('x1', 'Komunikat', 'Dane IMGW — opady', 'Punkt pomiarowy Poznań-Śródmieście, czwartek 11.02.', [
   {'kv': [['Do 20:40', 'bez opadów, +1 °C, jezdnie i chodniki suche'], ['20:45 – 23:30', 'mokry śnieg, od 0 do +1 °C; na chodnikach błoto pośniegowe'], ['Poprzednie trzy dni', 'bez opadów']]}],
   private=True, time=[T(20, 45, 'Zaczyna padać mokry śnieg', 'IMGW')]),
 ev('x2', 'Opinia', 'Sekcja zwłok — wnioski', 'Zakład Medycyny Sądowej, piątek 16:00.', [
   'Rana okolicy ciemieniowej z wgnieceniem kości powstała od jednego uderzenia z dużą siłą, zadanego od tyłu i z góry narzędziem ciężkim, o nieregularnej, zaokrąglonej powierzchni, na przykład metalowym odlewem.',
   'Stłuczenie łokcia powstało przy upadku na podłogę z pozycji stojącej. Obrażenia głowy nie powstały przy upadku z drabiny: brak urazów typowych dla upadku z wysokości, a kształt rany wyklucza uderzenie o krawędź stopnia albo podłogę.',
   {'kv': [['Czas zgonu', 'między 20:00 a 23:00'], ['Przyczyna', 'uraz czaszkowo-mózgowy']]}],
   private=True),
 ev('x3', 'Wydruk', 'Monitoring hotelu Atrium Warta', 'Wydany policji przez kierownika ochrony hotelu.', [
   {'kv': [['Kamera K-07 — wejście boczne od ul. Ogrodowej', ''],
           ['20:40:31', 'wychodzi mężczyzna w ciemnym płaszczu do kolan i grafitowym kapeluszu z szerokim rondem; skręca w stronę Starego Miasta'],
           ['21:13:52', 'wchodzi mężczyzna w ciemnym płaszczu i kapeluszu z szerokim rondem; na ramionach i rondzie mokry śnieg'],
           ['Kamera K-02 — hol recepcji', ''],
           ['20:38 – 21:15', 'w holu ani przed głównym wejściem nie ma mężczyzny rozmawiającego przez telefon; przy recepcji tylko personel i dwie osoby meldujące się o 20:55']]},
   {'note': 'Na nagraniu z kamery K-07 twarzy nie widać — zasłania ją rondo kapelusza.'}],
   private=True, time=[T(20, 40, 'Mężczyzna w kapeluszu z szerokim rondem wychodzi bocznym wejściem hotelu', 'Monitoring hotelu'),
                       T(21, 13, 'Ten sam mężczyzna wraca bocznym wejściem, ze śniegiem na ramionach', 'Monitoring hotelu')]),
 ev('x4', 'Wydruk', 'Parking podziemny hotelu', 'Kamera ANPR przy szlabanie garażu.', [
   {'kv': [[PLATE, 'wjazd 19:21, wyjazd 23:34'], ['Między 19:21 a 23:34', 'samochód nie opuszczał garażu']]}],
   private=True),
 ev('x5', 'Wydruk', 'Kontrola dostępu — Galeria Lessar', 'Dziennik zamków od firmy ochrony „Argus”, czwartek–piątek.', [
   {'log': ['11.02  10:52  drzwi frontowe   wejście — karta N. Wierzbińska',
            '11.02  13:14  tylne drzwi      wejście — karta GOŚĆ 1',
            '11.02  17:40  tylne drzwi      wejście — karta SERWIS',
            '11.02  17:58  tylne drzwi      wyjście — przycisk',
            '11.02  18:02  drzwi frontowe   wyjście, zamknięcie — karta N. Wierzbińska; alarm nieuzbrojony (osoba w obiekcie)',
            '11.02  20:51  tylne drzwi      otwarcie przyciskiem od środka',
            '11.02  21:00  tylne drzwi      otwarcie przyciskiem od środka',
            '12.02  08:01  drzwi frontowe   wejście — karta N. Wierzbińska']},
   {'note': 'Przycisk wyjścia otwiera zamek od środka, bez karty. Od zewnątrz tylne drzwi otwiera tylko karta. System zapisuje otwarcie zamka, a nie liczbę osób. Karta K. Malewskiego nie była używana od środy.'}],
   private=True, time=[T(18, 2, 'Natalia Wierzbińska wychodzi i zamyka galerię; w środku zostaje Olga Rudnicka', 'Kontrola dostępu'),
                       T(20, 51, 'Ktoś otwiera tylne drzwi galerii od środka', 'Kontrola dostępu'), T(21, 0, 'Tylne drzwi galerii znów otwarte od środka', 'Kontrola dostępu')]),
 ev('x6', 'Kadr', 'Kamera K2 — zdarzenia i kadr', 'Zapis z chmury firmy ochrony „Argus”, czwartek 11.02.', [
   {'log': ['18:02:10 – 18:02:41  ruch przy drzwiach frontowych (wyjście N. Wierzbińskiej)',
            '20:52:04 – 20:52:19  ruch przy łuku na korytarz; w kadrze tylko światło i cień na ścianie',
            '20:55:37 – 20:55:58  ruch przy łuku na korytarz; zapisany kadr: cień postaci na ścianie sali',
            '20:59:58 – 21:00:17  ruch przy łuku na korytarz; w kadrze tylko cień',
            'do 08:01:30 (12.02)  brak zdarzeń']},
   {'note': 'Na kadrze z 20:55:37 lampa z korytarza rzuca na ścianę sali wielki cień: postać w płaszczu do kolan i kapeluszu z szerokim rondem, z ręką wyciągniętą w stronę cokołu przy łuku. Sam cokół jest poza kadrem.'}],
   private=True, time=[T(20, 55, 'Kamera K2 zapisuje cień postaci w kapeluszu przy łuku na zaplecze', 'Kamera K2')]),

 # ---------- WNIOSKI DO PROKURATORA ----------
 ev('b1', 'Wydruk', 'Billing i logowania telefonu Konrada Malewskiego', 'Operator Mobilnet S.A., na postanowienie prokuratora.', [
   {'log': ['11.02 18:10:14  połączenie przychodzące  +48 698 214 530  6 min 02 s  BTS PO-Sołacz-2',
            '11.02 18:20:07  SMS przychodzący         +48 698 214 530             BTS PO-Sołacz-2',
            '11.02 19:16:40  transmisja danych                                    BTS PO-Ogrodowa-1',
            '11.02 20:31:02  transmisja danych                                    BTS PO-Ogrodowa-1',
            '11.02 20:47:15  SMS przychodzący         +48 605 377 912             BTS PO-Wroniecka-3',
            '11.02 20:53:28  transmisja danych                                    BTS PO-Stary Rynek-2',
            '11.02 20:58:41  SMS przychodzący         +48 605 377 912             BTS PO-Stary Rynek-2',
            '11.02 21:09:55  transmisja danych                                    BTS PO-Wroniecka-3',
            '11.02 21:12:30  SMS wychodzący           +48 605 377 912             BTS PO-Ogrodowa-1',
            '11.02 22:41:19  transmisja danych                                    BTS PO-Ogrodowa-1',
            '11.02 23:52:03  transmisja danych                                    BTS PO-Sołacz-2',
            '12.02 08:09:12  połączenie przychodzące  +48 513 640 228  0 min 40 s  BTS PO-Sołacz-2']},
   {'kv': [['+48 698 214 530', 'Olga Rudnicka'], ['+48 605 377 912', 'Ewelina Malewska'], ['+48 513 640 228', 'Natalia Wierzbińska']]},
   {'note': 'Między 18:16 a 08:09 abonent nie wykonał ani nie odebrał żadnego połączenia głosowego, także z numerów zagranicznych.'},
   {'note': 'Zasięg stacji: PO-Stary Rynek-2 obejmuje kwartał Starego Rynku z ulicą Wodną, ale nie ulicę Ogrodową. PO-Ogrodowa-1 obejmuje okolice hotelu przy ulicy Ogrodowej, ale nie ulicę Wodną. PO-Wroniecka-3 leży między nimi. PO-Sołacz-2 obejmuje Sołacz.'}],
   time=[T(20, 53, 'Telefon Malewskiego loguje się do stacji przy Starym Rynku (galeria)', 'Billing K. Malewskiego'),
         T(20, 58, 'Telefon Malewskiego nadal przy Starym Rynku', 'Billing K. Malewskiego')]),
 ev('b2', 'Wydruk', 'Dane telefonu Olgi Rudnickiej', 'Operator Mobilnet S.A., na postanowienie prokuratora.', [
   {'log': ['11.02 18:10:14  połączenie wychodzące   +48 601 482 337  6 min 02 s  BTS PO-Stary Rynek-2',
            '11.02 18:20:07  SMS wychodzący         +48 601 482 337             BTS PO-Stary Rynek-2',
            '11.02 18:31:44  SMS wychodzący         +48 512 906 441             BTS PO-Stary Rynek-2',
            '11.02 18:40:26  SMS wychodzący         +48 602 118 750             BTS PO-Stary Rynek-2',
            '11.02 20:12:03  transmisja danych                                  BTS PO-Stary Rynek-2',
            '11.02 20:44:37  transmisja danych                                  BTS PO-Stary Rynek-2',
            '11.02 22:05:31  SMS wychodzący         +48 512 906 441             BTS PO-Ogrodowa-1',
            '11.02 22:06:10  SMS przychodzący       +48 512 906 441             BTS PO-Ogrodowa-1',
            '11.02 22:07:02  wyrejestrowanie z sieci (telefon wyłączony)        BTS PO-Ogrodowa-1']},
   {'kv': [['+48 601 482 337', 'Konrad Malewski'], ['+48 512 906 441', 'Jakub Sarna'], ['+48 602 118 750', 'Ryszard Kaliszan']]},
   {'note': 'Po 22:07 telefon nie zalogował się do sieci ani razu. Zasięg stacji: PO-Stary Rynek-2 obejmuje ulicę Wodną, ale nie Ogrodową. PO-Ogrodowa-1 obejmuje okolice hotelu przy Ogrodowej, ale nie Wodną.'}],
   time=[T(18, 40, 'Olga Rudnicka wysyła SMS do Ryszarda Kaliszana', 'Dane telefonu O. Rudnickiej'),
         T(22, 5, 'Z telefonu Olgi wychodzi SMS — telefon jest przy ulicy Ogrodowej, nie w galerii', 'Dane telefonu O. Rudnickiej'),
         T(22, 7, 'Telefon Olgi zostaje wyłączony', 'Dane telefonu O. Rudnickiej')]),
 ev('b3', 'Wydruk', 'Rachunek Galerii Lessar', 'Bank Warta Kredyt S.A., na postanowienie prokuratora.', [
   {'log': ['2025-05-19  przelew wychodzący    42 000,00 zł  zakup obrazu olejnego, kolekcja prywatna (osoba fizyczna)',
            '2025-06-23  przelew wychodzący    18 450,00 zł  VESPER sp. z o.o., Wrocław — ekspertyza nr 2025/117',
            '2026-12-18  wpływ                200 000,00 zł  Ryszard Kaliszan — zadatek, umowa nr 14/2026',
            f'2026-12-19  przelew wychodzący   186 300,00 zł  Bank Warta Kredyt S.A. — spłata zaległych rat kredytu hipotecznego K. Malewskiego, zabezp. KW {KW_MAL}',
            '2027-01-21  zajęcie rachunku       komornik sądowy, sygn. Km 412/26, do kwoty 61 870,44 zł',
            '2027-02-11  saldo                  4 218,63 zł (dostępne: 0,00 zł — zajęcie)']}]),

 # ---------- WYDRUKI Z BAZ ----------
 ev('d01', 'Wydruk z bazy', 'PESEL: Malewski Konrad', 'Właściciel Galerii Lessar.', [], db='O-008-mal'),
 ev('d02', 'Wydruk z bazy', 'KRS: Galeria Lessar', 'Spółka sprzedająca obraz.', [], db='F-008-lessar'),
 ev('d03', 'Wydruk z bazy', 'EKW: dom Malewskich', 'Księga wieczysta z rachunku bankowego galerii.', [], db='K-008-mal'),
 ev('d04', 'Wydruk z bazy', 'CEPiK: samochód z parkingu hotelu', 'Pojazd z zapisu kamery przy szlabanie garażu.', [], db='V-008-mal'),

 # ---------- TELEFON MALEWSKIEGO ----------
 ev('p1', 'Wiadomość', 'Usunięta wiadomość od Olgi Rudnickiej', 'Kosz telefonu: SMS z czwartku 18:20, usunięty o 23:41.', [
   {'kv': [['Od', 'Olga Rudnicka, +48 698 214 530'], ['Otrzymano', '11.02.2027, 18:20'], ['Usunięto', '11.02.2027, 23:41']]},
   {'quote': 'Panie Konradzie, potwierdzam to, co mowilam przez telefon. Biel tytanowa w warstwie podmalowania, w pieciu punktach. Obraz nie mogl powstac w 1908 roku. Jutro o 10:00 przekazuje opinie panu Kaliszanowi. Przykro mi. O. Rudnicka', 'by': 'treść wiadomości'}],
   time=[T(18, 20, 'Olga pisze Malewskiemu: obraz nie mógł powstać w 1908 roku', 'Telefon K. Malewskiego'), T(23, 41, 'Malewski usuwa wiadomość od Olgi', 'Telefon K. Malewskiego')]),
 ev('p2', 'Wykaz', 'Rejestr połączeń, 11–12 lutego', 'Aplikacja „Telefon”.', [
   {'log': ['11.02  18:10  przychodzące  Olga Rudnicka         6:02', '12.02  08:09  przychodzące  Natalia Wierzbińska   0:40']},
   {'note': 'W rejestrze nie ma żadnego innego połączenia z 11 lutego — ani przychodzącego, ani wychodzącego, ani nieodebranego. Nie ma też połączeń przez komunikatory.'}]),
 ev('p3', 'Dane', 'Aplikacja „Zdrowie” — kroki', 'Odcinki marszu zapisane przez telefon, 11–12 lutego.', [
   {'kv': [['Ustawienia', 'długość kroku: 74 cm']]},
   {'log': ['11.02  18:00–19:00   812 kroków', '11.02  19:00–20:40   391 kroków', '11.02  20:40–20:52  1 512 kroków', '11.02  20:52–21:00     46 kroków',
            '11.02  21:00–21:14  1 466 kroków', '11.02  21:14–23:30   604 kroki', '12.02  00:06–01:04  4 380 kroków']}]),
 ev('p4', 'Wiadomość', 'Wiadomości z żoną, 11 lutego', 'Aplikacja „Wiadomości”.', [
   {'quote': '20:47 · Ewelina: Gdzie jesteś? Fotograf robi zdjęcia stolików.', 'by': 'rozmowa „Ewelina”'},
   {'quote': '20:58 · Ewelina: Konrad!!! Za pół godziny przemawiasz. Gdzie Ty jesteś?', 'by': 'rozmowa „Ewelina”'},
   {'quote': '21:12 · Konrad: Już jestem, idę.', 'by': 'rozmowa „Ewelina”'}],
   time=[T(20, 58, 'Ewelina pyta męża, gdzie jest', 'Telefon K. Malewskiego'), T(21, 12, 'Malewski odpisuje żonie: „Już jestem, idę”', 'Telefon K. Malewskiego')]),
 ev('p5', 'Fotografia', 'Zdjęcia z 11 lutego', 'Aplikacja „Zdjęcia”.', [
   {'kv': [['19:44', 'stół z przedmiotami na aukcję charytatywną, sala balowa hotelu'], ['23:12', 'Konrad Malewski z dwojgiem darczyńców fundacji, z dyplomem mecenasa wieczoru']]}]),
]
