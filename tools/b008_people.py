# Sprawa 008 „Cień w galerii” — osoby, pytania, zeznania i reakcje na okazane dowody (część skryptu build_008.py)
from b008_evidence import T, D, N

def Q(id, q, a, claims=None, requires=None, requiresAny=None, gives=None, time=None, columbo=False):
    d = {'id': id, 'q': q, 'a': a}
    if claims: d['claims'] = claims
    if requires: d['requires'] = requires
    if requiresAny: d['requiresAny'] = requiresAny
    if gives: d['gives'] = gives
    if time: d['time'] = time
    if columbo: d['columbo'] = True
    return d

def S(id, text, truth=False, contradicts=None, response=None, gives=None, reveals=None, time=None):
    d = {'id': id, 'text': text}
    if truth: d['truth'] = True
    if contradicts: d['contradicts'] = contradicts
    if response: d['response'] = response
    if gives: d['gives'] = gives
    if reveals: d['reveals'] = reveals
    if time: d['time'] = time
    return d

def SH(id, ev, a, requires=None, claims=None, gives=None):
    d = {'id': id, 'ev': ev, 'a': a}
    if requires: d['requires'] = requires
    if claims: d['claims'] = claims
    if gives: d['gives'] = gives
    return d

people = [
 {'id': 'mal', 'name': 'Konrad Malewski', 'role': 'Właściciel Galerii Lessar', 'age': 54,
  'desc': 'Wysoki, siwiejący, w granatowym garniturze szytym na miarę. Od dwudziestu lat prowadzi Galerię Lessar. Mówi powoli i uprzejmie, jak ktoś, kto przywykł, że to on prowadzi rozmowę.',
  'deflect': ['Pytajcie śmiało. Nie mam nic do ukrycia.', 'Z całym szacunkiem, to nieporozumienie.', 'Chętnie pomogę, ale nie pozwolę się obrażać.'],
  'showDefault': ['Nie rozumiem, co to ma ze mną wspólnego.', 'Proszę mi wybaczyć, ale nic mi to nie mówi.'],
  'questions': [
   Q('m-q1', 'Gdzie pan był w czwartek wieczorem?', 'Na gali Fundacji „Sztuka Pomaga” w hotelu Atrium Warta, od wpół do ósmej do jedenastej. O wpół do dziesiątej przemawiałem jako mecenas wieczoru, potem prowadziłem licytację. Stu pięćdziesięciu świadków. Z hotelu nie wychodziłem.', ['m-l1'], gives=['t1']),
   Q('m-q2', 'Co pan wie o śmierci pani Rudnickiej?', 'To, co rano powiedziała mi Natalia. Straszne. Ile razy prosiłem Olgę, żeby nie wchodziła sama na tę drabinę po ramy! Te stopnie są śliskie jak lód.', ['m-c1']),
   Q('m-q3', 'Jakie wyniki miała pani Rudnicka?', 'Nie mam pojęcia. Opinię miała przekazać panu Kaliszanowi w piątek, ja dowiedziałbym się od niego. Obraz ma pełną dokumentację, nie widziałem powodu do niepokoju.', ['m-l6']),
   Q('m-q4', 'Dlaczego obraz badano w galerii, a nie w pracowni rzeczoznawczyni?', 'Ubezpieczyciel. Obraz wart półtora miliona nie wyjeżdża z galerii bez konwoju. Olga przychodziła do nas od poniedziałku i dostała kartę gościa.'),
   Q('m-q5', 'Pani Wierzbińska mówi, że przez telefon powiedziała panu tylko, że pani Rudnicka nie żyje. Skąd pan wiedział o drabinie?', 'Natalia musiała mi powiedzieć. Rano, przez telefon. Była roztrzęsiona, mówiła dużo.', ['m-l0'], requires=['st:m-c1', 'st:n-c2'], columbo=True),
   Q('m-q6', 'Telefon pani Rudnickiej o 22:05 logował się do nadajnika przy pańskim hotelu. Jak pan to wyjaśni?', 'Nie pilnuję cudzych telefonów. Może ktoś go jej ukradł? Może sama gdzieś wyszła? Ja byłem wtedy na gali, między ludźmi.', requires=['b2'], columbo=True),
   Q('m-q7', 'Jaki jest kod do pańskiego telefonu?', 'Bez adwokata? Nie sądzę. Jeżeli prokurator chce czytać moje prywatne wiadomości, niech to zrobi przez biegłego.', requires=['e26'], columbo=True),
   Q('m-q8', 'Dlaczego w piątek o wpół do ósmej rano oddał pan płaszcz do pralni?', 'Bo był brudny. W czwartek padał śnieg, a ja stałem na dworze z telefonem przy uchu. Zawsze oddaję płaszcze do pralni.', requires=['e25'], columbo=True),
  ],
  'statements': [
   S('m-c1', 'Mówiłem Oldze, żeby nie wchodziła sama na drabinę po ramy.', truth=True),
   S('m-l0', 'O drabinie powiedziała mi przez telefon pani Wierzbińska.', contradicts=['st:n-c2', 'e01'],
     response='No to może ktoś inny. Policjant przed galerią. Albo sam się domyśliłem — tam zawsze stoi ta drabina, Olga sięgała po nią codziennie. Doprawdy, łapiecie mnie za słówka.',
     gives=['t2']),
   S('m-l1', 'W czwartek od 19:30 do 23:00 nie wychodziłem z hotelu.', contradicts=['st:gr-c1', 'x3', 'e23', 't8', 'p4'],
     response='Wyszedłem na chwilę przed hotel. Zadzwonił klient z Nowego Jorku, a w sali grała muzyka. Stałem pod daszkiem przy bocznym wejściu, może kwadrans. Nie przyszło mi do głowy, że to ważne.',
     gives=['t3'], reveals=['m-l2']),
   S('m-l2', 'Między 20:40 a 21:14 stałem pod daszkiem hotelu i rozmawiałem przez telefon z klientem z Nowego Jorku.', contradicts=['b1', 'p2', 'p3'],
     response='Dobrze. Nie było żadnego telefonu. Wyszedłem, bo nie mogłem tam usiedzieć. Ta sprzedaż się sypała, a ja za godzinę miałem mówić o mecenacie. Chodziłem po mieście, wokół kwartału. Nie chciałem, żeby żona wiedziała, w jakim jestem stanie.',
     gives=['t4'], reveals=['m-l3']),
   S('m-l3', 'Chodziłem tylko wokół hotelu. Pod galerię nie poszedłem.', contradicts=['b1', 'e27', 'e29'],
     response='Byłem pod galerią. Chciałem prosić Olgę, żeby wstrzymała opinię o tydzień, choćby o kilka dni. Stałem na podwórzu przed tylnymi drzwiami… i nie zapukałem. Zawróciłem.',
     gives=['t5'], reveals=['m-l4']),
   S('m-l4', 'Do galerii nie wszedłem. Postałem pod tylnymi drzwiami i zawróciłem.', contradicts=['e27'],
     response='Wszedłem. Olga mi otworzyła. Rozmawialiśmy w pracowni pięć minut, może sześć. Odmówiła. Powiedziała, że jutro o dziesiątej opinia trafi do Kaliszana, i odwróciła się do obrazu. Wyszedłem. Kiedy wychodziłem, żyła.',
     gives=['t6'], reveals=['m-l5']),
   S('m-l5', 'Kiedy wychodziłem, Olga żyła. O 22:05 pisała jeszcze do swojego asystenta.', contradicts=['b2', 'e08', 't10'],
     response='Literki w wiadomościach, kroki w telefonie, nadajniki… Naprawdę myślicie, że sąd w to uwierzy? Ta rozmowa jest skończona. Od tej chwili mówię wyłącznie w obecności adwokata.'),
   S('m-l6', 'Nie wiedziałem, co wyszło w badaniach pani Rudnickiej.', contradicts=['p1', 'st:ku-c2'],
     response='Dzwoniła o szóstej. Mówiła o jakimś pigmencie, o bieli tytanowej. Nie uwierzyłem. Jedna rzeczoznawczyni przeciwko pełnej dokumentacji? Zamówiłbym drugą opinię i byłoby po sprawie.',
     gives=['t7']),
  ],
  'shows': [
   SH('m-s1', 'e18', 'Renomowana pracownia. Prezes Ancel osobiście podpisał ekspertyzę. Proszę zapytać we Wrocławiu, kogo chcecie.'),
   SH('m-s2', 'e12', '„Tancerka”, brąz, około tysiąc dziewięćset dwudziestego piątego roku. Piękna rzecz. Przepraszam, ale jaki to ma związek z Olgą?'),
   SH('m-s3', 'e24', 'Moje buty. W czwartek byłem w nich na gali, owszem. Pół Poznania chodzi w takich.'),
  ]},

 {'id': 'ewe', 'name': 'Ewelina Malewska', 'role': 'Żona właściciela galerii', 'age': 50,
  'desc': 'Elegancka, w kremowym kostiumie i perłach. Siedzi wyprostowana i mocno ściska torebkę na kolanach. Odpowiada szybko, jakby miała odpowiedzi przygotowane.',
  'deflect': ['Mój mąż jest szanowanym człowiekiem.', 'Nie rozumiem, czemu pytacie o to mnie.', 'Byłam na gali. Jak wszyscy.'],
  'showDefault': ['Nie znam się na tym. To sprawy męża.', 'Nie wiem, co mam powiedzieć.'],
  'questions': [
   Q('ew-q1', 'Czy mąż wychodził w czasie gali?', 'Na kilka minut, na telefon. Ciągle dzwonią do niego klienci, nawet wieczorami. Wrócił, zjedliśmy kolację, potem przemawiał. Wszyscy go widzieli.', ['e-l1']),
   Q('ew-q2', 'Dlaczego mąż nie oddał płaszcza do szatni?', 'Konrad nigdy nie oddaje płaszcza do szatni. Odkąd w Wiedniu zginął mu kaszmirowy, wiesza go na oparciu krzesła. Kapelusz też.', ['ew-c1']),
   Q('ew-q3', 'Co robiliście po powrocie do domu?', 'Wróciliśmy przed północą. Ja się położyłam, a Konrad wyszedł jeszcze z psem nad Wartę, jak co wieczór. Wrócił po godzinie.', ['ew-c2']),
   Q('ew-q4', 'Jak idą interesy galerii?', 'Konrad nie przynosi pracy do domu. Wiem tylko, że ostatni rok był trudny. Sprzedaż tego pejzażu miała wszystko wyprostować.', ['ew-c3']),
  ],
  'statements': [
   S('e-l1', 'Mąż wyszedł od stolika tylko na kilka minut, na telefon.', contradicts=['e23', 'st:gr-c1', 'x3', 'p4'],
     response='Nie było go ponad pół godziny. Wyszedł przed dziewiątą, pisałam do niego dwa razy, a on nie odpisywał. Wrócił kwadrans po dziewiątej, przemoczony, i powiedział, że rozmawiał z Nowym Jorkiem na dworze. Nie chciałam, żebyście pomyśleli… On by nikogo nie skrzywdził.',
     gives=['t8']),
   S('ew-c1', 'Mąż nigdy nie oddaje płaszcza do szatni, wiesza go z kapeluszem na oparciu krzesła.', truth=True),
   S('ew-c2', 'Po powrocie z gali mąż wyszedł jeszcze z psem nad Wartę i wrócił po godzinie.', truth=True),
   S('ew-c3', 'Ostatni rok był dla galerii trudny, a sprzedaż pejzażu miała to wyprostować.', truth=True),
  ],
  'shows': [
   SH('ew-s1', 'e25', 'Kapelusz Konrada. Owszem, był mokry, przecież wrócił z dworu. A płaszcz zawiózł rano do pralni sam, przed wpół do ósmej. Nigdy tego nie robi, zawsze ja to robię.'),
   SH('ew-s2', 'e19', 'Nasz ślub. Konrad trzyma to zdjęcie w galerii. Mówi, że przynosi mu szczęście.'),
  ]},

 {'id': 'nat', 'name': 'Natalia Wierzbińska', 'role': 'Kierowniczka sali wystawowej', 'age': 31,
  'desc': 'Od pięciu lat pracuje w Galerii Lessar. Ma zaczerwienione oczy i mówi cicho. Co chwilę poprawia rękawy swetra.',
  'deflect': ['Nie wiem. Naprawdę nie wiem.', 'Jestem tu tylko pracownikiem.', 'Proszę, ja już wszystko powiedziałam.'],
  'showDefault': ['Nie wiem, co to jest.', 'Tego nie widziałam.'],
  'questions': [
   Q('n-q1', 'Kiedy ostatnio widziała pani panią Rudnicką?', 'W czwartek przed szóstą. Wyszłam o 18:02 frontem i zamknęłam galerię kartą. Pani Olga została w pracowni, mówiła, że posiedzi jeszcze kilka godzin. Alarmu nie uzbroiłam, bo w środku ktoś był.', ['n-c1']),
   Q('n-q2', 'Jak ją pani znalazła?', 'O ósmej otworzyłam galerię. W pracowni paliło się światło. Pani Olga leżała pod regałem z ramami, obok przewrócona drabina. Zadzwoniłam na 112, a potem do szefa.'),
   Q('n-q3', 'Co powiedziała pani szefowi przez telefon?', 'Tylko tyle, że pani Olga nie żyje i że jest policja. Płakałam, nie byłam w stanie mówić więcej. Rozmowa trwała może pół minuty.', ['n-c2']),
   Q('n-q4', 'Kto ma karty do galerii?', 'Szef, ja i firma sprzątająca. Pani Olga dostała w poniedziałek kartę gościa numer jeden. Druga karta gościa leży w szufladzie. Od podwórza bez karty nikt nie wejdzie, chyba że ktoś w środku mu otworzy.', ['n-c3']),
   Q('n-q5', 'Czy w sali coś jest nie tak?', 'Tancerka. Stoi twarzą do ściany. Sama ją ustawiałam na wystawę, twarzą do okna, żeby ludzie widzieli ją z ulicy. Nikt jej nie ruszał od otwarcia wystawy.', ['n-c4'], requires=['e12']),
   Q('n-q6', 'Czy pan Malewski używa jakiegoś stałego kodu?', 'Wszędzie ma ten sam: dzień i miesiąc ślubu, w tej kolejności. Śmiał się, że nikt tego nie zgadnie, bo poza nim nikt nie pamięta daty jego ślubu. Tylko do alarmu firma ochrony kazała mu ustawić inny.', ['n-c6'], requires=['e26']),
  ],
  'statements': [
   S('n-c1', 'Wyszłam z galerii o 18:02, a pani Olga została sama w pracowni.', truth=True, time=[T(18, 2, 'Natalia Wierzbińska wychodzi z galerii; Olga Rudnicka zostaje w pracowni', 'Zeznanie N. Wierzbińskiej')]),
   S('n-c2', 'Szefowi powiedziałam przez telefon tylko, że pani Olga nie żyje i że jest policja.', truth=True),
   S('n-c3', 'Od podwórza bez karty nikt nie wejdzie, chyba że ktoś w środku mu otworzy.', truth=True),
   S('n-c4', 'Tancerka zawsze stała twarzą do okna. Nikt jej nie ruszał od otwarcia wystawy.', truth=True),
   S('n-c6', 'Pan Malewski wszędzie ustawia jako kod dzień i miesiąc swojego ślubu.', truth=True),
  ],
  'shows': [
   SH('n-s1', 'e15', 'Ja noszę trampki, rozmiar trzydzieści osiem. Korytarz sprzątano w czwartek pod wieczór. Tych śladów na pewno wtedy nie było.'),
   SH('n-s2', 'e20', 'Tak, to mój zeszyt. Karta GOŚĆ 2 jest na miejscu, sprawdzałam rano.'),
  ]},

 {'id': 'kuba', 'name': 'Jakub Sarna', 'role': 'Asystent dr Rudnickiej', 'age': 27,
  'desc': 'Asystent laboratoryjny w pracowni Olgi Rudnickiej. Okulary w drucianej oprawce, zielona kurtka. W ręku telefon, który pokazuje każdemu.',
  'deflect': ['Nie wiem, ja się zajmuję próbkami, nie ludźmi.', 'Olga nie wszystko mi mówiła.', 'Nie wiem. Przepraszam.'],
  'showDefault': ['Nie wiem, co to ma wspólnego z badaniami.', 'Nie widziałem tego wcześniej.'],
  'questions': [
   Q('ku-q1', 'Kiedy miał pan ostatnio kontakt z panią Rudnicką?', 'W czwartek wieczorem dostałem od niej dwa SMS-y, o 18:31 i o 22:05. Odpisałem „OK, dobranoc” i poszedłem spać. Rano czekałem na nią w pracowni o dziewiątej. Nie przyszła. Mam te wiadomości, proszę.', ['ku-c1'], gives=['e05']),
   Q('ku-q2', 'Co ustaliła pani Rudnicka?', 'Biel tytanową w warstwie podmalowania. Tej bieli zaczęto używać w malarstwie dopiero kilkanaście lat po tysiąc dziewięćset ósmym. Obraz z taką datą nie może jej mieć. Olga sprawdziła to w kilku punktach.', ['ku-c3']),
   Q('ku-q3', 'Komu pani Rudnicka miała przekazać wyniki?', 'Panu Kaliszanowi, w piątek o dziesiątej. Ale mówiła mi, że najpierw, jeszcze w czwartek, zadzwoni do pana Malewskiego i napisze do pana Kaliszana. Nie lubiła, jak ktoś dowiadywał się o czymś z papierów.', ['ku-c2']),
   Q('ku-q4', 'Czego brakuje w rzeczach pani Rudnickiej?', 'Notatnika. Czarnego, w kratkę. Pisała w nim ręcznie każdy pomiar. I telefonu. Bez telefonu nigdzie się nie ruszała.', requires=['e10']),
  ],
  'statements': [
   S('ku-c1', 'O 22:05 dostałem od Olgi SMS-a, że siedzi nad obrazem i zamknie sama koło 23.', truth=True),
   S('ku-c2', 'Olga mówiła, że jeszcze w czwartek zadzwoni do pana Malewskiego i napisze do pana Kaliszana.', truth=True),
   S('ku-c3', 'W podmalowaniu obrazu jest biel tytanowa, której w 1908 roku nie używano.', truth=True),
   S('ku-c4', 'Olga nigdy nie pisała polskich znaków. Miała telefon z angielską klawiaturą.', truth=True),
   S('ku-c5', 'Spektrometr zapisuje w pamięci każdy pomiar z godziną.', truth=True),
  ],
  'shows': [
   SH('ku-s1', 'e05', 'Chwileczkę… „Siedzę”, „Szreniawą”, „zamknę”. Olga nigdy nie pisała polskich znaków. Miała telefon z angielską klawiaturą, kupiony jeszcze w Londynie, i nie chciało jej się tego zmieniać. Proszę zobaczyć tę z 18:31: ani jednego ogonka. A ta druga… To nie ona pisała.',
      claims=['ku-c4'], gives=['t10']),
   SH('ku-s2', 'e07', 'To nasz spektrometr. Zapisuje w pamięci każdy pomiar z dokładną godziną. Notatnik Olgi to było tylko na brudno. Jeśli wasze laboratorium odczyta pamięć, będziecie wiedzieć, kiedy zrobiła ostatni pomiar.',
      claims=['ku-c5']),
   SH('ku-s3', 'e11', 'To ten Szreniawa. Na kalce plan dwudziestu czterech punktów. Olga robiła dokumentację wszystkich, żeby nikt się nie przyczepił.'),
  ]},

 {'id': 'kal', 'name': 'Ryszard Kaliszan', 'role': 'Kolekcjoner, kupujący obraz', 'age': 61,
  'desc': 'Kolekcjoner sztuki. Tweedowa marynarka, laska ze srebrną gałką. Mówi z przekąsem, ale słychać, że jest wstrząśnięty.',
  'deflect': ['Proszę nie robić ze mnie podejrzanego. To ja tu jestem poszkodowany.', 'Moi prawnicy odpowiedzą na wszystkie pytania.', 'Nie mam nic do dodania.'],
  'showDefault': ['Pierwszy raz to widzę.', 'Nie wiem. Proszę pytać pana Malewskiego.'],
  'questions': [
   Q('kal-q1', 'Jak doszło do zakupu obrazu?', 'Pan Malewski pokazał mi Szreniawę w grudniu. Pełna dokumentacja: rachunek z Salonu z tysiąc dziewięćset dziewiątego roku, list malarza, ekspertyza tych papierów. Podpisaliśmy umowę osiemnastego grudnia. Ale obrazu za półtora miliona nie kupuję bez własnego rzeczoznawcy.'),
   Q('kal-q2', 'Dlaczego wybrał pan doktor Rudnicką?', 'Bo jest… była najlepsza w Polsce od technologii malarstwa. I nikt jej nigdy nie kupił. Zastrzegłem w umowie, że resztę zapłacę dopiero po jej pozytywnej opinii.', ['kal-c1']),
   Q('kal-q3', 'Wiedział pan, co wyszło w badaniach?', 'Nie. Byłem pewien, że opinia będzie pozytywna. O problemie z obrazem dowiedziałem się od was.', ['kal-l1']),
   Q('kal-q4', 'Gdzie pan był w czwartek wieczorem?', 'W operze. „Halka”, od siódmej do za kwadrans dziesiąta. Potem taksówką do domu. Bilet mam w portfelu, proszę.', ['kal-c2']),
  ],
  'statements': [
   S('kal-c1', 'W umowie zastrzegłem, że resztę zapłacę dopiero po pozytywnej opinii dr Rudnickiej.', truth=True),
   S('kal-c2', 'W czwartek od 19:00 do 21:45 byłem w operze.', truth=True),
   S('kal-c3', 'Przy negatywnej opinii sprzedający musiałby mi oddać zadatek w podwójnej wysokości.', truth=True),
   S('kal-l1', 'Do piątku nie wiedziałem, że z obrazem jest jakiś problem.', contradicts=['b2', 'st:ku-c2'],
     response='Dobrze. O 18:40 dostałem od niej SMS-a. Prosiła o spotkanie w piątek o dziesiątej, bo sprawa jest poważna. Domyśliłem się, o co chodzi. Nie chciałem tego mówić, bo wyglądałoby, że mam powód… Tylko jaki? Przy negatywnej opinii odzyskałbym zadatek podwójnie. To pan Malewski by stracił, nie ja.',
     gives=['t9']),
  ],
  'shows': [
   SH('kal-s1', 'e17', 'Paragraf piąty. Jeżeli opinia jest negatywna, sprzedający oddaje mi zadatek w podwójnej wysokości: czterysta tysięcy złotych. Tak się zabezpiecza kolekcjoner, który kupuje od marszanda.', claims=['kal-c3']),
  ]},

 {'id': 'gru', 'name': 'Tadeusz Gruszka', 'role': 'Szef sali bankietowej hotelu Atrium Warta', 'age': 58,
  'desc': 'Nienaganny frak, pamięć do twarzy i do szczegółów. Na każde pytanie odpowiada pełnym zdaniem, bez pośpiechu.',
  'deflect': ['W hotelu dyskrecja to podstawa, ale odpowiem na wszystko, co widziałem.', 'Tego nie widziałem, a zgadywać nie będę.', 'Proszę pytać konkretnie.'],
  'showDefault': ['Tego nie rozpoznaję.', 'Nic mi to nie mówi.'],
  'questions': [
   Q('gr-q1', 'Czy pan Malewski wychodził w czasie gali?', 'Około 20:40 wstał od stolika numer trzy, wziął z oparcia płaszcz i kapelusz i wyszedł z sali. O 21:14 spotkałem go w korytarzu gospodarczym, od strony bocznego wejścia z Ogrodowej. Płaszcz miał mokry, na ramionach śnieg, buty przemoczone. Powiedział, że wyszedł zaczerpnąć powietrza.', ['gr-c1'], gives=['t11']),
   Q('gr-q2', 'Dokąd prowadzi boczne wejście?', 'Na Ogrodową. To wejście dla personelu i dostaw. Korytarzem gospodarczym idzie się prosto do sali, z pominięciem holu. W czasie bankietów go nie zamykamy, bo kelnerzy wynoszą tamtędy kartony.', ['gr-c2']),
   Q('gr-q3', 'Czy pan Malewski wychodził jeszcze później?', 'Około dziesiątej poszedł do toalety przy holu. Wrócił po dziesięciu minutach. Potem już do końca był na sali i prowadził licytację.', ['gr-c3']),
   Q('gr-q4', 'Czy hotel ma monitoring?', 'Ma. Wejście boczne, hol, garaż. Nagrania wydaje kierownik ochrony, ale tylko policji, na piśmie. Proszę się zwrócić do niego.'),
  ],
  'statements': [
   S('gr-c1', 'O 21:14 pan Malewski wrócił od bocznego wejścia w mokrym płaszczu, ze śniegiem na ramionach.', truth=True),
   S('gr-c2', 'Boczne wejście prowadzi z Ogrodowej prosto do sali, z pominięciem holu.', truth=True),
   S('gr-c3', 'Około 22:00 pan Malewski poszedł do toalety przy holu i wrócił po dziesięciu minutach.', truth=True),
  ],
  'shows': [
   SH('gr-s1', 'e25', 'Tak, to ten kapelusz, tak mi się wydaje. Szerokie rondo, grafitowy. Pan Malewski zawsze w nim przychodzi.'),
  ]},
]
