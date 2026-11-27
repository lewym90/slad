#!/usr/bin/env python3
"""Generuje docs/PROMPTY_008.md oraz tools/voice/008-lines.json i 008-media-order.json. Tekst kwestii pobierany 1:1 z cases/008.json.
Głosy od razu w krótkich nagraniach (maks. 5 kwestii i ok. 120 słów) — generator gubi kwestie w długich plikach.
Użycie (z katalogu repo): python3 tools/prompts_008.py"""
import json, re, os
c = json.load(open('cases/008.json', encoding='utf-8'))
CID = '008'
SPOKEN = [
 ('Piątek, 12 lutego, 10:00.', 'Piątek, dwunastego lutego, godzina dziesiąta.'), ('o 22:05', 'o dwudziestej drugiej pięć'), ('O 22:05', 'O dwudziestej drugiej pięć'),
 ('o 18:31 i o dwudziestej drugiej pięć', 'o osiemnastej trzydzieści jeden i o dwudziestej drugiej pięć'), ('o 18:02', 'o osiemnastej zero dwa'),
 ('na 112', 'na sto dwanaście'), ('Około 20:40', 'Około dwudziestej czterdzieści'), ('O 21:14', 'O dwudziestej pierwszej czternaście'),
 ('O 18:40', 'O osiemnastej czterdzieści'), ('„OK, dobranoc”', '„okej, dobranoc”'), ('GOŚĆ 2', 'gość dwa'), ('tę z 18:31', 'tę z osiemnastej trzydzieści jeden'),
 ('SMS-y', 'esemesy'), ('SMS-a', 'esemesa'), ('„Do wydruku”', '„Do wydruku”'),
]
def clean(t):
    t = re.sub(r'\s*\([^)]*\)\s*', ' ', t).strip()
    for a, b in SPOKEN: t = t.replace(a, b)
    t = re.sub(r'\s{2,}', ' ', t).replace('...', '…')
    return re.sub(r'(^|[.?!] )([a-ząćęłńóśźż])', lambda m: m.group(1) + m.group(2).upper(), t)

VOICE = {
 'narrator': "Mature Polish male narrator in his early 50s. Deep, warm, slightly gravelly baritone, noir documentary style: calm, measured, low and intimate, like a seasoned detective reading a case file at night. If you generated this narrator for an earlier case, reuse exactly the same voice.",
 'mal': "Konrad Malewski, Polish man, 54, owner of an art gallery, a polished art dealer. Smooth, cultured, unhurried baritone, impeccably polite with a faint condescension, a man used to charming wealthy clients; every new version of his story is delivered as calmly as the last one, only a little colder; in his last line icy, contemptuous and controlled, never shouting.",
 'ewe': "Ewelina Malewska, Polish woman, 50, an elegant wife of an art dealer. Refined, quick, slightly high mezzo, answers sound rehearsed; when she finally admits the truth — quieter, shaky, protective of her husband, close to tears but holding them back.",
 'nat': "Natalia Wierzbińska, Polish woman, 31, a gallery assistant who found a body this morning. Soft, quiet, young voice, shaken, slightly hoarse from crying, sincere and helpful.",
 'kuba': "Jakub Sarna, Polish man, 27, a laboratory assistant, nerdy and earnest. Light, quick tenor, precise technical speech, grieving for his boss; when he spots something wrong — sudden focus, slower, quiet certainty.",
 'kal': "Ryszard Kaliszan, Polish man, 61, a wealthy art collector. Dry, sardonic, slightly hoarse baritone of an old-school gentleman, irritated at being questioned, shaken underneath; grudging and defensive when he admits something.",
 'gru': "Tadeusz Gruszka, Polish man, 58, head waiter of a grand hotel ballroom. Calm, courteous, precise, perfectly articulated voice, unhurried full sentences, discreet but honest.",
}
KIND = {'q': 'answer to a question', 'break': 'admits after being confronted with evidence', 'show': 'reaction to evidence shown', 'deflect': 'curt, evasive reply', 'showdef': 'short, indifferent reply'}
QV = "Quality: the best available — ideally WAV 48 kHz, 24-bit, mono. Dry, clean studio voice. No music, no background, no sound effects."

lines_out, voice_blocks = {}, []
for who in ['mal', 'ewe', 'nat', 'kuba', 'kal', 'gru']:
    p = next(x for x in c['people'] if x['id'] == who)
    L = [{'id': q['id'], 'kind': 'q', 'text': q['a']} for q in p['questions']]
    L += [{'id': s['id'], 'kind': 'break', 'text': s['response']} for s in p['statements'] if s.get('response')]
    L += [{'id': x['id'], 'kind': 'show', 'text': x['a']} for x in p.get('shows', [])]
    L += [{'id': f'deflect-{i}', 'kind': 'deflect', 'text': d} for i, d in enumerate(p.get('deflect', []))]
    L += [{'id': f'show-{i}', 'kind': 'showdef', 'text': d} for i, d in enumerate(p.get('showDefault', []))]
    for i, x in enumerate(L, 1): x['n'] = i; x['spoken'] = clean(x['text'])
    for x in L: assert not re.search(r'\d|[A-ZĄĆĘŁŃÓŚŹŻ]{2,}', x['spoken']), (who, x['id'], x['spoken'])
    parts, cur, wc = [], [], 0
    for x in L:
        w = len(x['spoken'].split())
        if cur and (len(cur) >= 5 or wc + w > 120): parts.append(cur); cur, wc = [], 0
        cur.append(x); wc += w
    if cur: parts.append(cur)
    lines_out[f'{CID}-{who}'] = {'name': p['name'], 'parts': [{'file': f'{CID}-{who}-{i}.wav', 'n': len(P)} for i, P in enumerate(parts, 1)], 'lines': L}
    for i, P in enumerate(parts, 1):
        deliv = '; '.join(f"line {k} — {KIND[x['kind']]}" for k, x in enumerate(P, 1))
        voice_blocks.append(f"""Polish voice recording — one audio file: {CID}-{who}-{i}.wav
{QV}
Voice: {VOICE[who]} Natural radio-drama acting in standard Polish, correct stress.
{f'Task: read ALL {len(P)} lines below in Polish, word for word, in this order. After every line stop and leave 3 full seconds of total silence. Never skip, shorten, merge or rephrase a line. Do not read these instructions.' if len(P) > 1 else 'Task: read the line below in Polish, word for word, once. Do not read these instructions.'}
Delivery: {deliv}.

""" + '\n\n'.join(x['spoken'] for x in P))
brief = clean(' '.join([c['intro']['lead']] + c['intro']['brief']))
assert not re.search(r'\d', brief), brief
narr = f"""Polish voice recording — one audio file: {CID}-narrator-brief.wav
{QV}
Voice: {VOICE['narrator']} Natural, believable, standard Polish, correct stress.
Delivery: opening narration of a case. Slow and atmospheric, short pauses between paragraphs. Mood: a grey February morning in an art gallery in the old town after a quiet death the night before — still, cold, tense. The last paragraph is a short practical note, read lighter.
Task: read the whole text below in Polish, word for word. Do not read these instructions.

{brief}"""
json.dump(lines_out, open(f'tools/voice/{CID}-lines.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

AQ = "Format: the highest audio quality available — preferably uncompressed WAV, 48 kHz, 24-bit (if WAV is not possible: the highest-bitrate file available)."
sounds = [
 f"""Generate a single ambient soundscape for a detective game, about 3 minutes long, stereo. {AQ}
The place: a small, quiet art gallery in the old town of a Central European city on a grey February morning, heard from inside the empty exhibition room, after closing.
— underneath everything: the soft room tone of a high-ceilinged room with stone floors and a quiet, steady ventilation hum;
— outside, muffled by thick old walls and a big shop window: a quiet wet street, a tram passing far away now and then, tyres hissing on slush, a church bell striking once very far away;
— occasional small sounds inside: an old radiator ticking, a floorboard settling, the faint electric buzz of a display light;
— a very low, slow, cold synth pad and, very rarely, one soft, distant low piano note, barely noticeable.
No melody, no beat, no voices, no speech, no sudden loud sounds. Elegant, cold, tense. Comfortable level for long background listening. The end must blend smoothly into the beginning so the track can loop.""",
 narr,
] + voice_blocks

PIC = " Maximum quality: ultra-detailed, tack-sharp, crisp micro-detail and textures that hold up on a very large 4K/8K television screen, no blur, no softness, no smudged or painterly areas, no compression artefacts, no AI artefacts (no extra fingers, no melted objects, no warped lines), clean straight architectural lines. Absolutely no text, letters, numbers, captions, logos, watermarks, frames or borders anywhere in the image."
LOOK = "24mm lens, deep focus, everything sharp from foreground to background, realistic textures, muted desaturated colour grade with cool blue-grey shadows and warm accents, fine film grain, no people."
DAY = "Time: Friday morning in mid-February, overcast grey daylight."
G = [
 f"""A single photorealistic contact sheet, 3:2 landscape at the highest resolution you can generate — ideally 6144×4096, at minimum 3840×2560 (4K): exactly 6 separate portrait panels with a 4:5 vertical aspect, in a strict grid of 3 columns and 2 rows, all panels identical in size, separated by uniform solid pure black gutters. Each panel is a waist-up portrait of a different person looking near the camera. Style for every panel: cinematic film still, 85mm lens, shallow depth of field, soft cool daylight with a small warm tungsten accent, muted desaturated colour grade.
Row 1, panel 1: a tall 54-year-old Polish man, an elegant art dealer, silver-grey swept-back hair, clean-shaven, a tailored navy suit with a pocket square, a faint courteous smile and cool, watchful eyes; blurred art gallery wall with framed paintings behind him.
Row 1, panel 2: a 50-year-old Polish woman, elegant, blonde hair in a neat chignon, a cream bouclé suit, a string of pearls, holding a small handbag tightly in both hands on her lap, a polite tense smile; blurred hotel lounge behind her.
Row 1, panel 3: a 31-year-old Polish woman, a gallery assistant, dark hair in a loose bun, a black knitted sweater with sleeves pulled over her hands, red eyes from crying, frightened sincere face; blurred white gallery corridor behind her.
Row 2, panel 1: a 27-year-old Polish man, a laboratory assistant, thin wire-rimmed glasses, short untidy hair, a green parka, holding a smartphone towards the camera, grief and sharp focus in his eyes; blurred laboratory shelves behind him.
Row 2, panel 2: a 61-year-old Polish man, a wealthy art collector, grey goatee, a brown tweed jacket, a walking stick with a silver knob in his hand, a sardonic, irritated expression hiding shock; blurred library with old books behind him.
Row 2, panel 3: a 58-year-old Polish man, head waiter of a grand hotel ballroom, immaculate black tailcoat and white bow tie, neatly combed grey hair, a calm, discreet, attentive face; blurred hotel ballroom with chandeliers behind him.""",
 f"""A single photorealistic evidence contact sheet, 3:2 landscape at the highest resolution you can generate — ideally 6144×4096, at minimum 3840×2560 (4K): exactly 6 separate square panels in a strict grid of 3 columns and 2 rows, all identical in size, separated by uniform solid pure black gutters. Each panel is a forensic-style close-up photo, sharp, realistic, muted cold colours, soft directional light, no people's faces.
Row 1: (1) an Art Deco bronze statuette of a dancer, about 38 cm tall, with flowing dress folds, standing on an illuminated glass-topped plinth, turned so that her back faces the camera (she faces the wall); on the dusty glass top two circular rings left by the base, one slightly offset from the other; tiny dark brownish traces in the folds of the dress, visible under a violet UV torch beam — restrained, not gory; (2) on grey linoleum floor, dried shoe prints of a large man's leather-soled shoe with white salt residue and grey slush stains; the heel print shows a horseshoe-shaped rubber insert with a small crack; a forensic scale ruler without any numbers lies next to it; (3) a pair of black leather men's Oxford shoes on a floor, stuffed with crumpled newspaper, white salt tide marks on the uppers, dried grey slush in the welt seams, one heel turned up to show a horseshoe-shaped rubber insert with a small crack.
Row 2: (4) a graphite-grey felt hat with a wide brim lying on a wooden shelf, faint water stains from melted snow on the brim and crown; next to it a small crumpled white paper receipt (blank, no readable text); (5) a framed wedding photograph on a wooden shelf: a smiling bride in her mid-twenties and a groom of about thirty in front of an old Renaissance town hall, confetti in the air, in a silvered brass frame with a small engraved brass plate at the bottom (the plate's engraving too small to read); (6) an oil painting on an easel, a sunny landscape of a small Polish river town with a white church on a hill and old granaries, painted in an early-20th-century impressionist style, a sheet of tracing paper with small marked dots pinned to the easel beside it, lit by a violet UV lamp from above.""",
 f"""A single photorealistic still frame from a security camera, 3:2 landscape at the highest resolution you can generate — ideally 6144×4096, at minimum 3840×2560 (4K): a high wide-angle view down into a dark empty art gallery room at night, lit only by the dim light falling from an archway in the back wall that leads to a corridor with a single ceiling lamp. On the large white side wall of the gallery a huge, sharp, elongated SHADOW of a tall man in a knee-length coat and a wide-brimmed hat, one arm stretched out towards the right edge of the frame, reaching for something outside the frame (the display plinth itself is NOT in the frame). The man himself is NOT visible anywhere — only his shadow. Slight surveillance-camera look: high angle, cool monochrome blue-grey tones, mild noise, but still sharp and clear. No on-screen timestamp, no text.""",
 f"""A single photorealistic cinematic interior, 3:2 landscape at the highest resolution you can generate — ideally 6144×4096, at minimum 3840×2560 (4K): a windowless painting-conservation studio at the back of an art gallery, cold white fluorescent light. Strict layout, every object clearly separated: on the LEFT, in the foreground, an aluminium four-step ladder lying on its side on the grey floor next to a white chalk outline of a body; above it, against the left wall, a tall wooden rack full of empty picture frames reaching up to the ceiling; in the CENTRE a small handheld X-ray fluorescence spectrometer (a pistol-shaped grey device) mounted on a black tripod, pointed at the lower part of an easel; slightly RIGHT of centre, in the background, a wooden easel holding an oil landscape painting lit by a violet UV lamp on an arm; on the RIGHT a plain desk with a laptop and a lamp, and under the desk a pair of women's winter ankle boots standing neatly; on the far right, against the wall, a wooden chair with a brown leather handbag on its seat, and next to it, by the door, a women's down jacket hanging on a wall hook. Clean, quiet, clinical. No windows at all — the only light is the cold fluorescent ceiling light and the violet UV lamp. {LOOK}""",
 f"""A single photorealistic cinematic interior, 3:2 landscape at the highest resolution you can generate — ideally 6144×4096, at minimum 3840×2560 (4K): a small elegant art gallery exhibition room in an old town house, seen from just inside the front door. Strict layout: in the TOP-LEFT corner of the ceiling a small white dome security camera; on the LEFT in the foreground a dark wooden reception counter with a neat stack of exhibition catalogues on it; along the walls several bronze sculptures on white illuminated plinths; on the RIGHT side, in the back wall, an open archway leading to a narrow corridor with a ceiling lamp; directly next to the archway a white illuminated plinth with an Art Deco bronze statuette of a dancer standing turned with her back to the room, facing the wall; a large shop window on the far left side showing a grey wet cobbled street. {DAY} {LOOK}""",
 f"""A single photorealistic cinematic interior, 3:2 landscape at the highest resolution you can generate — ideally 6144×4096, at minimum 3840×2560 (4K): a narrow back corridor of an art gallery with grey linoleum floor and a single ceiling lamp; at the far end a plain heavy steel back door with an ordinary lever handle (no push bar), a small card reader is not visible from inside, and a small round green exit push-button mounted on the wall beside the door; on the left two closed wooden side doors (studio and office); on the right an archway opening into a dim exhibition room; along the floor faint dried shoe prints with white salt stains lead from the back door to the first side door and a couple towards the archway. Light only from the ceiling lamp, no windows. {DAY} {LOOK}""",
 f"""A single photorealistic cinematic interior, 3:2 landscape at the highest resolution you can generate — ideally 6144×4096, at minimum 3840×2560 (4K): a small office of an art gallery: a dark wooden desk with a computer and a lamp, a tall cabinet with labelled-looking but unreadable binders, a bookcase with art albums and several framed photographs, a second smaller desk with a notebook and a drawer slightly open showing plastic access cards. {DAY} {LOOK}""",
 f"""A single photorealistic cinematic interior, 3:2 landscape at the highest resolution you can generate — ideally 6144×4096, at minimum 3840×2560 (4K): a grand hotel ballroom the morning after a charity gala: round tables with crumpled white tablecloths and small table-number stands without visible digits, a small stage with a lectern and microphone, crystal chandeliers, a service door ajar on the right leading to a plain service corridor. {DAY} {LOOK}""",
 f"""A single photorealistic cinematic interior, 3:2 landscape at the highest resolution you can generate — ideally 6144×4096, at minimum 3840×2560 (4K): the entrance hall of an elegant pre-war villa: dark parquet floor, an open walk-in wardrobe with a shoe shelf, a tall wardrobe with coats and a few hats on the top shelf, a small console table with a key bowl and a black smartphone in a leather case lying next to it, a door to the kitchen. {DAY} {LOOK}""",
 f"""A single photorealistic cinematic interior, 3:2 landscape at the highest resolution you can generate — ideally 6144×4096, at minimum 3840×2560 (4K): a police forensic laboratory: white benches, a comparison microscope, a light table with photographs of shoe prints, evidence bags on a shelf, a large monitor showing a blurred dark image, cold daylight from tall windows. {DAY} {LOOK}""",
 f"""A single photorealistic cinematic establishing shot, 16:9 at the highest resolution you can generate — ideally 7680×4320 (8K), at minimum 3840×2160 (4K): night in the old town of Poznań-like Central European city, wet snow falling; a narrow cobbled street with colourful old town houses; on the ground floor of one house the dark shop window of a small art gallery; inside, on the gallery's white back wall, a huge shadow of a man in a wide-brimmed hat; the street empty, a single street lamp, slush on the cobbles. Cold blue tones with warm lamp accents, cinematic, elegant and ominous. No people visible, only the shadow.""",
]
G = [x + PIC for x in G]
GNAMES = ['Plansza A — portrety (potnę na 6)', 'Plansza B — dowody (potnę na 6)', 'Kadr z kamery — cień', 'Pracownia (oględziny)', 'Sala wystawowa (oględziny)', 'Korytarz zaplecza',
          'Biuro galerii', 'Sala balowa hotelu', 'Dom Malewskich', 'Laboratorium', 'Grafika tytułowa']
VID = "Format: 16:9 at the highest resolution and quality available — ideally 3840×2160 (4K), at minimum 1920×1080 — highest bitrate, 24 fps, about 8 seconds, no sound, no text, no letters, no numbers, no logos, no faces visible. Photorealistic cinematic style, muted desaturated colour grade, cold blue-grey tones with a small warm accent, fine film grain. Maximum quality: crisp, stable, artefact-free footage, no warping, no morphing objects, smooth natural motion, sharp enough for a very large 4K television."
V = [
 f"A seamless looping shot at night: a very slow, smooth push towards the dark shop window of a small art gallery on a narrow cobbled old-town street; wet snow falls steadily through the light of a single street lamp; inside the gallery, on the white back wall, a large still shadow of a man in a wide-brimmed hat. No people visible. The last frame must match the first so the clip loops. {VID}",
 f"Extreme close-up in darkness: a smartphone lying face up on a dark table; its screen lights up with a soft glow showing a blurred, unreadable message bubble, then slowly dims again; the reflection of a hotel chandelier trembles on the glass. No readable text, no hands, no people. {VID}",
 f"Night, wet snow. A slow upward tilt from a slushy street along the facade of an old city building to a rooftop where a mobile phone base station stands: grey antenna panels on a mast, a small red light blinking; snowflakes drift through the light. No people, no text. {VID}",
 f"Night, wet snow. Low tracking shot at ankle height: a man's black leather shoes and the hem of a dark knee-length coat walk fast along a wet cobbled old-town street, splashing through grey slush, the camera following beside them; footprints remain in the slush. Only shoes and the coat hem are visible, no face, no upper body. {VID}",
 f"Macro close-up under cold laboratory light: the heel of a black leather shoe with a horseshoe-shaped rubber insert that has a small crack is slowly rotated by a gloved hand next to a printed photograph of a matching shoe print on a light table; the camera slowly racks focus from the heel to the print. No faces, no text. {VID}",
]
VNAMES = ['008-intro.mp4', '008-bt-sms.mp4', '008-bt-bts.mp4', '008-bt-route.mp4', '008-bt-shoe.mp4']
os.makedirs('docs', exist_ok=True)
open(f'docs/PROMPTY_{CID}.md', 'w', encoding='utf-8').write('\n'.join(
  [f"# ŚLAD — prompty mediów, sprawa {CID} „{c['title']}”\n", '**UWAGA, SPOILERY.** Kopiuj przyciskiem kopiowania, nie czytaj treści.\n', '## GRAFIKI\n']
  + [f"### {i}\n```\n{b}\n```\n" for i, b in enumerate(G, 1)] + ['## VIDEO\n'] + [f"### {i}\n```\n{b}\n```\n" for i, b in enumerate(V, 1)]
  + ['## DŹWIĘK\n'] + [f"### {i}\n```\n{b}\n```\n" for i, b in enumerate(sounds, 1)]))
json.dump({'graphics': GNAMES, 'videos': VNAMES, 'sounds': ['ambient', 'narrator-brief'] + [f"{k}-{p['file']}" for k, v in lines_out.items() for p in v['parts']],
           'cut': {'portraits': ['mal', 'ewe', 'nat', 'kuba', 'kal', 'gru'], 'evidence': ['e12:dancer', 'e15:print', 'e24:shoes', 'e25:hat', 'e19:wedding', 'e11:painting'],
                   'single': {'x6': 'shadow', 'studio': 'places/008-studio', 'hall': 'places/008-hall', 'back': 'places/008-back', 'office': 'places/008-office',
                              'hotel': 'places/008-hotel', 'home': 'places/008-home', 'lab': 'places/008-lab', 'keyart': 'art/008-keyart'}}},
          open(f'tools/voice/{CID}-media-order.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('grafiki', len(G), 'filmy', len(V), 'dźwięki', len(sounds), {k: len(v['parts']) for k, v in lines_out.items()})
