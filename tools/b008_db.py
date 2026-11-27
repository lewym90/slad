#!/usr/bin/env python3
# Sprawa 008 „Cień w galerii” — rekordy dopisywane do ogólnopolskiej bazy (data/baza/sprawa-008.json).
# case='008' → rekord widoczny w sprawie 008 i w późniejszych sprawach dopiero po jej rozwiązaniu na urządzeniu.
# neutral=True → rekord widoczny zawsze (zwykłe dane, nic nie zdradza).
import json, os, sys, datetime as _D
sys.path.insert(0, os.path.dirname(__file__))
from dbutil import pesel_ok, nip_ok, kw_ok, dowod_ok, pesel as _pesel, dowod as _dowod, kw as _kw, nip as _nip

OUT = os.path.join(os.path.dirname(__file__), '..', 'data', 'baza')

def ps(y, m, d, serial, male): return _pesel(_D.date(y, m, d), serial, male)
PESEL = {
 'mal': ps(1972, 5, 3, 418, True), 'ewe': ps(1976, 9, 21, 537, False), 'olga': ps(1979, 3, 8, 264, False),
 'nat': ps(1995, 11, 17, 682, False), 'kuba': ps(1999, 7, 2, 395, True), 'kal': ps(1965, 1, 25, 741, True),
 'gru': ps(1968, 4, 11, 156, True), 'mal2': ps(1991, 8, 14, 823, True), 'olga2': ps(1984, 12, 1, 907, False),
 'kal2': ps(1990, 6, 9, 572, True),
}
KRS_LES = '0000187443'; NIP_LES = _nip('778142563')
LES = 'GALERIA LESSAR SPÓŁKA Z OGRANICZONĄ ODPOWIEDZIALNOŚCIĄ'
ADR_LES = 'ul. Wodna 12, 61-781 Poznań'
ADR_MAL = 'ul. Wołyńska 14, 60-637 Poznań'
KW_MAL = _kw('PO1P', 214876)
PLATE = 'PO 4KM71'

def P(id, sur, names, pesel, born, place, father, mother, adres, dow, issued, organ, stan, case=None, neutral=None, **kw):
    ser, rest = dow.split(' '); dow = _dowod(ser, int(rest[-5:]))
    r = {'id': id, 'nazwisko': sur, 'imiona': names, 'pesel': pesel, 'plec': 'M' if int(pesel[9]) % 2 else 'K', 'urodzony': born, 'miejsceUr': place,
         'ojciec': father, 'matka': mother, 'adres': adres,
         'dowod': {'nr': dow, 'wydany': issued, 'wazny': str(int(issued[:4]) + 10) + issued[4:], 'organ': organ}, 'stan': stan}
    r.update(kw)
    if case: r['case'] = case
    if neutral: r['neutral'] = True
    return r

osoby = [
 P('O-008-mal', 'Malewski', ['Konrad', 'Józef'], PESEL['mal'], '1972-05-03', 'Poznań', 'Józef', 'Irena', ADR_MAL,
   'CDP 40518', '2020-03-11', 'Prezydent Miasta Poznania', 'żonaty', neutral=True,
   malzonek={'pesel': PESEL['ewe'], 'nazwisko': 'Malewska', 'imie': 'Ewelina'}),
 P('O-008-ewe', 'Malewska', ['Ewelina', 'Anna'], PESEL['ewe'], '1976-09-21', 'Gniezno', 'Stanisław', 'Danuta', ADR_MAL,
   'CDP 41377', '2020-06-02', 'Prezydent Miasta Poznania', 'zamężna', neutral=True, rodowe='Konieczna',
   malzonek={'pesel': PESEL['mal'], 'nazwisko': 'Malewski', 'imie': 'Konrad'}),
 P('O-008-olga', 'Rudnicka', ['Olga', 'Maria'], PESEL['olga'], '1979-03-08', 'Kraków', 'Andrzej', 'Elżbieta', 'ul. Mostowa 6/4, 61-854 Poznań',
   'CDP 37204', '2018-10-22', 'Prezydent Miasta Poznania', 'rozwiedziona', neutral=True, zgon='2027-02-11'),
 P('O-008-nat', 'Wierzbińska', ['Natalia'], PESEL['nat'], '1995-11-17', 'Konin', 'Marek', 'Beata', 'os. Jagiellońskie 4/31, 61-229 Poznań',
   'CDP 52916', '2022-01-18', 'Prezydent Miasta Poznania', 'panna', neutral=True),
 P('O-008-kuba', 'Sarna', ['Jakub', 'Piotr'], PESEL['kuba'], '1999-07-02', 'Leszno', 'Piotr', 'Agnieszka', 'ul. Głogowska 50/8, 60-736 Poznań',
   'CDP 55410', '2023-05-09', 'Prezydent Miasta Poznania', 'kawaler', neutral=True),
 P('O-008-kal', 'Kaliszan', ['Ryszard'], PESEL['kal'], '1965-01-25', 'Poznań', 'Edmund', 'Halina', 'ul. Grunwaldzka 88/2, 60-311 Poznań',
   'CDP 30682', '2017-04-04', 'Prezydent Miasta Poznania', 'wdowiec', neutral=True),
 P('O-008-gru', 'Gruszka', ['Tadeusz'], PESEL['gru'], '1968-04-11', 'Września', 'Zenon', 'Krystyna', 'ul. Dąbrowskiego 120/9, 60-577 Poznań',
   'CDP 33849', '2019-02-25', 'Prezydent Miasta Poznania', 'żonaty', neutral=True),
 P('O-008-mal2', 'Malewski', ['Konrad'], PESEL['mal2'], '1991-08-14', 'Gdynia', 'Ryszard', 'Joanna', 'ul. Świętojańska 71/3, 81-389 Gdynia',
   'GAX 21573', '2021-09-30', 'Prezydent Miasta Gdyni', 'kawaler', neutral=True),
 P('O-008-olga2', 'Rudnicka', ['Olga'], PESEL['olga2'], '1984-12-01', 'Lublin', 'Tomasz', 'Ewa', 'ul. Narutowicza 33/5, 20-016 Lublin',
   'DLU 62058', '2020-12-14', 'Prezydent Miasta Lublin', 'zamężna', neutral=True),
 P('O-008-kal2', 'Kaliszan', ['Michał'], PESEL['kal2'], '1990-06-09', 'Września', 'Ryszard', 'Teresa', 'ul. Kościuszki 9/2, 62-300 Września',
   'CDP 49920', '2021-07-07', 'Starosta Wrzesiński', 'żonaty', neutral=True),
]

def V(id, nr, vin, marka, model, rok, kolor, owner, regd, ins, oc_do, bad, case=None, neutral=None, rodzaj='samochód osobowy'):
    r = {'id': id, 'nr': nr, 'vin': vin, 'marka': marka, 'model': model, 'rok': rok, 'kolor': kolor, 'rodzaj': rodzaj, 'wlasciciel': owner,
         'rejestracja': regd, 'oc': {'ubezpieczyciel': ins, 'do': oc_do}, 'badanie': bad, 'status': 'zarejestrowany'}
    if case: r['case'] = case
    if neutral: r['neutral'] = True
    return r

pojazdy = [
 V('V-008-mal', PLATE, 'YV1LFA2C1K1482755', 'Volvo', 'XC90', 2019, 'ciemnoszary metalik',
   {'typ': 'osoba', 'nazwa': 'Konrad Malewski', 'pesel': PESEL['mal'], 'adres': ADR_MAL}, '2019-04-26', 'Warta SA', '2027-04-25', '2027-04-18', neutral=True),
]

firmy = [
 {'id': 'F-008-lessar', 'krs': KRS_LES, 'nip': NIP_LES, 'regon': '634920517', 'nazwa': LES, 'forma': 'spółka z ograniczoną odpowiedzialnością', 'adres': ADR_LES,
  'dataWpisu': '2004-02-16', 'kapital': '50 000 zł',
  'zarzad': [{'funkcja': 'PREZES ZARZĄDU', 'nazwisko': 'MALEWSKI', 'imiona': 'KONRAD JÓZEF', 'pesel': PESEL['mal']}],
  'wspolnicy': [{'nazwa': 'KONRAD JÓZEF MALEWSKI', 'udzialy': '100 udziałów o łącznej wartości 50 000 zł'}],
  'pkd': ['47.78.Z Sprzedaż detaliczna pozostałych nowych wyrobów prowadzona w wyspecjalizowanych sklepach', '47.79.Z Sprzedaż detaliczna artykułów używanych prowadzona w wyspecjalizowanych sklepach', '90.04.Z Działalność obiektów kulturalnych'],
  'status': 'aktywny', 'neutral': True},
]

ksiegi = [
 {'id': 'K-008-mal', 'nr': KW_MAL, 'typ': 'działka zabudowana', 'polozenie': ADR_MAL,
  'opis': 'Działka nr 57/3, obręb Sołacz, pow. 912 m², budynek mieszkalny jednorodzinny z 1936 r., dwie kondygnacje nadziemne, garaż w budynku',
  'wlasciciele': [{'nazwa': 'Konrad Józef Malewski', 'pesel': PESEL['mal'], 'udzial': 'wspólność ustawowa majątkowa małżeńska'},
                  {'nazwa': 'Ewelina Anna Malewska', 'pesel': PESEL['ewe'], 'udzial': 'wspólność ustawowa majątkowa małżeńska'}],
  'podstawa': 'umowa sprzedaży, akt notarialny Rep. A nr 3381/2011',
  'ostrzezenia': ['Wzmianka: wniosek komornika sądowego przy Sądzie Rejonowym Poznań-Grunwald i Jeżyce w Poznaniu o wpis ostrzeżenia o wszczęciu egzekucji z nieruchomości, sygn. akt Km 412/26 (wpłynął 21.01.2027)'],
  'hipoteki': ['Hipoteka umowna do kwoty 1 800 000 zł na rzecz Bank Warta Kredyt S.A. — zabezpieczenie kredytu z dnia 14.03.2019 r.'],
  'case': '008'},
]

for o in osoby: assert pesel_ok(o['pesel']), o['id']; assert dowod_ok(o['dowod']['nr']), (o['id'], o['dowod']['nr'])
for f in firmy: assert nip_ok(f['nip']), (f['id'], f['nip'])
for k in ksiegi: assert kw_ok(k['nr']), k['id']
if __name__ == '__main__':
    json.dump({'osoby': osoby, 'pojazdy': pojazdy, 'firmy': firmy, 'ksiegi': ksiegi}, open(os.path.join(OUT, 'sprawa-008.json'), 'w'), ensure_ascii=False, indent=1)
    ip = os.path.join(OUT, 'index.json'); IX = json.load(open(ip))
    if 'sprawa-008.json' not in IX['files']:
        IX['files'].insert(IX['files'].index('uniwersum.json'), 'sprawa-008.json'); json.dump(IX, open(ip, 'w'), ensure_ascii=False)
    print('008 baza: osoby', len(osoby), 'pojazdy', len(pojazdy), 'firmy', len(firmy), 'ksiegi', len(ksiegi), '| KW', KW_MAL, '| NIP', NIP_LES)
