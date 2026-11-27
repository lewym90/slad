#!/usr/bin/env python3
# Buduje cases/008.json z modułów b008_*.py (rekordy bazy: b008_db.py → data/baza/sprawa-008.json)
# Pola mediów dopisywane tylko wtedy, gdy pliki istnieją — sprawa może być budowana przed dostarczeniem grafik.
import json, sys, os
sys.path.insert(0, os.path.dirname(__file__))
from b008_evidence import evidence, PROLOGUE
from b008_people import people
import b008_rest as R

ROOT = os.path.join(os.path.dirname(__file__), '..')
ex = lambda p: os.path.exists(os.path.join(ROOT, p))

case = {
 'id': '008', 'title': 'Cień w galerii', 'subtitle': 'Wiecie, kto to zrobił. Teraz to udowodnijcie.',
 'genre': 'Odwrócony kryminał', 'duration': '70–100 min', 'players': '1–6', 'difficulty': 'Wymagająca',
 'cover': 'assets/cases/008-cover.webp', 'par': 86,
 'intro': {
  'lead': 'Piątek, 12 lutego, 10:00. Galeria Lessar przy ulicy Wodnej w Poznaniu. W pracowni na zapleczu wciąż świeci lampa nad sztalugą.',
  'prologue': {'kicker': 'Prolog · to wiecie tylko wy', 'title': 'Czwartek, 11 lutego, 20:38', 'paras': PROLOGUE},
  'brief': [
   'W czwartek wieczorem w pracowni Galerii Lessar zginęła dr Olga Rudnicka, rzeczoznawczyni. Badała obraz, który właściciel galerii, Konrad Malewski, sprzedawał za półtora miliona złotych. Rano znalazła ją kierowniczka sali, pod regałem, obok przewróconej drabiny.',
   'Patrol uznał, że to wypadek. Prokurator ma wątpliwości, ale też problem: właściciel galerii ma alibi, jakiego nie ma nikt. Stu pięćdziesięciu gości gali, owacja po przemówieniu i wiadomość, którą ofiara wysłała do asystenta o 22:05.',
   'Prokurator nie podpisze aktu oskarżenia na przeczucie. Każdą rubrykę — motyw, możliwość, sposób i obalenie alibi — musicie podeprzeć dowodami. Na przeszukania i dane od operatorów potrzebujecie jej zgody.',
   'Jeśli wolicie notować na papierze, w ustawieniach, w części „Do wydruku”, czeka plan sprawy: osoby, miejsca i arkusze na oś czasu. To nieobowiązkowe.'],
  'task': [
   'Udowodnijcie, że Olgę Rudnicką zabił Konrad Malewski.',
   'Obalcie jego alibi: gdzie naprawdę był w czasie gali?',
   'Wykażcie, że wiadomość z 22:05 nie pochodzi od ofiary.',
   'Złóżcie akt oskarżenia, w którym każda rubryka ma dowody.'],
  'rules': [
   'Każde przeszukanie, pytanie, okazanie dowodu i konfrontacja to jeden ruch. Wyszukiwanie w bazach i przeglądanie telefonu jest bezpłatne, a dołączenie wydruku albo znaleziska z telefonu do akt to ruch.',
   'Nowość: wnioski do prokuratora (Analiza → Prokurator). Do każdego dołączacie od jednego do trzech dowodów. Złożenie wniosku to ruch, odrzucony możecie poprawić.',
   'Nowość: zabezpieczony telefon. Odblokujecie go kodem, jeśli go ustalicie, albo przez biegłego za kilka ruchów.',
   'Nowość: akt oskarżenia z rubrykami. Rubryka bez dowodu oznacza, że prokurator odeśle akt.',
   'Do podejrzanego warto wracać. Po nowym dowodzie pojawia się „jeszcze jedno pytanie”.'],
  'modeRules': {
   'table': 'Wszystko widzicie razem. Dane z IMGW, z sekcji, z monitoringu hotelu i od firmy ochrony galerii zdobędziecie w Centrali wydziału — każde zapytanie to ruch.',
   'phones': 'Każdy gracz ma w telefonie tajne akta i własny terminal baz danych. Wnioski do prokuratora, zabezpieczony telefon i oględziny na zdjęciu obsługujecie na wspólnym ekranie.'}},
 'unlocks': ['warrant', 'phone'],
 'unlockNote': {'text': 'Od dziś prokurator czyta wasze wnioski osobiście. Chcecie przeszukania, billingu albo rachunku w banku — piszcie i uzasadniajcie. Ona nie podpisuje niczego na słowo honoru. Ja też nie.', 'by': 'szef wydziału'},
 'novelties': [
  {'name': 'Odwrócony kryminał', 'text': 'Od pierwszej strony wiecie, kto zabił i jak. Prolog widzieliście tylko wy, śledczy w aktach go nie znają. Waszym zadaniem jest to udowodnić.', 'where': 'Prolog jest na stronie sprawy, w aktach początkowych i w menu (briefing).'},
  {'name': 'Akt oskarżenia z rubrykami', 'text': 'Motyw, możliwość, sposób i obalenie alibi. Do każdej rubryki dołączacie do trzech dowodów. Twardy dowód daje więcej niż poszlaka, a dowód bez związku odejmuje punkty. Rubryka bez dowodu oznacza odesłanie aktu.', 'where': 'Analiza → Akt oskarżenia.'},
  {'name': 'Jeszcze jedno pytanie', 'text': 'Po nowym dowodzie do podejrzanego wracają nowe pytania, oznaczone czerwonym napisem. Jego wersja będzie się zmieniać.', 'where': 'Osoby → przesłuchanie.'}],
 'people': people, 'locations': R.locations, 'evidence': evidence, 'warrants': R.warrants,
 'privateClues': ['x1', 'x2', 'x3', 'x4', 'x5', 'x6'],
 'puzzles': R.puzzles, 'tableMode': R.tableMode, 'breakthroughs': R.breakthroughs,
 'hintTrail': R.hintTrail, 'report': R.report, 'solution': R.solution, 'endings': R.endings, 'db': R.db,
}
# --- media (tylko istniejące pliki) ---
for k, p in [('art', 'assets/art/008-keyart.webp'), ('ambience', 'assets/audio/case-008.mp3'), ('introVideo', 'assets/video/008-intro.mp4')]:
    if ex(p): case[k] = p
if ex('assets/voice/008'): case['voiceDir'] = 'assets/voice/008'
if ex('assets/voice/008-brief.mp3'): case['voice'] = {'brief': 'assets/voice/008-brief.mp3'}
EVIMG = {'e12': 'assets/evidence/008-dancer.webp', 'e15': 'assets/evidence/008-print.webp', 'e24': 'assets/evidence/008-shoes.webp',
         'e25': 'assets/evidence/008-hat.webp', 'e19': 'assets/evidence/008-wedding.webp', 'e11': 'assets/evidence/008-painting.webp',
         'x6': 'assets/evidence/008-shadow.webp'}
for e in evidence:
    if e['id'] in EVIMG and ex(EVIMG[e['id']]): e['img'] = EVIMG[e['id']]
for pr in people:
    p = f"assets/people/008-{pr['id']}.webp"
    if ex(p): pr['img'] = p
for l in R.locations:
    p = f"assets/places/008-{l['id']}.webp"
    if ex(p): l['img'] = p
BT = {'b-sms': 'sms', 'b-bts': 'bts', 'b-route': 'route', 'b-shoe': 'shoe'}
BTIMG = {'b-sms': 'assets/places/008-studio.webp', 'b-bts': 'assets/places/008-hotel.webp', 'b-route': 'assets/places/008-back.webp', 'b-shoe': EVIMG['e24']}
for b in R.breakthroughs:
    v = f"assets/video/008-bt-{BT[b['id']]}.mp4"
    if ex(v): b['video'] = v
    if ex(BTIMG[b['id']]): b['img'] = BTIMG[b['id']]
vlp = os.path.join(os.path.dirname(__file__), 'voice', '008-lines.json')
if os.path.exists(vlp):
    vl = os.path.join(os.path.dirname(__file__), 'voice', 'lines.json')
    VL = json.load(open(vl)); NL = json.load(open(vlp))
    for k, v in NL.items():
        VL[k] = {'name': v['name'], 'lines': [{x: y for x, y in l.items() if x != 'n'} for l in v['lines']]}
    json.dump(VL, open(vl, 'w'), ensure_ascii=False, indent=1)
from unlock_texts import apply as _unl; _unl(case)
json.dump(case, open(os.path.join(ROOT, 'cases', '008.json'), 'w'), ensure_ascii=False, indent=1)
# katalog
ip = os.path.join(ROOT, 'cases', 'index.json'); IX = json.load(open(ip))
for c in IX['cases']:
    if c['id'] == '008':
        c.update({'title': case['title'], 'tagline': 'Galeria Lessar, pracownia na zapleczu', 'genre': case['genre'], 'duration': case['duration'], 'players': case['players'],
                  'difficulty': case['difficulty'], 'teaser': 'Wiecie, kto zabił rzeczoznawczynię i jak to zrobił. On ma stu pięćdziesięciu świadków i wiadomość od ofiary wysłaną po jej śmierci.'})
json.dump(IX, open(ip, 'w'), ensure_ascii=False, indent=1)
print('008:', len(evidence), 'dowodów,', len(people), 'osób,', len(R.locations), 'miejsc,', len(R.warrants), 'wniosków')
