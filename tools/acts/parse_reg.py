"""parse_reg.py — official consolidated Regulations and Rules (SEBI, IBBI, IFSCA, MCA layouts) → the same JSON as
parse_indiacode.py: [{n, t, ch, p: [[level, label, text]]}].

    python -I tools/acts/parse_reg.py <pdf> <out.json> [--from N] [--stop REGEX]

The layout these publishers share: a bold marginal title on its own line ("Definitions."), then "2. (1) In these
regulations…", sub-regulations "(1)", clauses "(a)", sub-clauses "(i)"; footnotes and their markers in a smaller size;
amendment brackets. Body text is the most common font size; anything smaller (footnotes, markers) is dropped.
"""
import sys, os, re, json, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pymupdf
from parse_indiacode import clean, join, add, key

LABEL = r'\((\d+[A-Z]*|[a-z]{1,5}|[A-Z]{1,2})\)'
OPENER = re.compile(r'^\[?\s*(' + LABEL + r'\s*\.?\s+(?!read\b|with\b)|Provided\b|Explanation\b|Illustration\b|Note\b)')
CONT = re.compile(r'\b(sub-clauses?|clauses?|sub-sections?|sections?|items?|sub-regulations?|regulations?|sub-rules?|rules?|of|to|under|and|or)\s*$', re.I)


def rows_of(doc):
    sizes = collections.Counter()
    for pg in doc:
        for b in pg.get_text('dict')['blocks']:
            for l in b.get('lines', []):
                for s in l['spans']:
                    if s['text'].strip():
                        sizes[round(s['size'], 1)] += len(s['text'])
    body = sizes.most_common(1)[0][0]
    out = []
    for pn, pg in enumerate(doc):
        H = pg.rect.height
        pbody = body
        rows = []
        for b in pg.get_text('dict')['blocks']:
            for l in b.get('lines', []):
                if abs(l['dir'][1]) > .01:
                    continue
                sp = [s for s in l['spans'] if s['size'] >= pbody - 1.4]
                t = ''.join(s['text'] for s in sp)
                if not t.strip():
                    continue
                if re.fullmatch(r'\s*(Page\s*)?\d{1,3}(\s*of\s*\d+)?\s*', t):           # page numbers (and stray footnote numbers)
                    continue
                isb = lambda s: bool(s['flags'] & 16) or 'Bold' in s['font']
                words = [s for s in sp if re.search(r'\w', s['text'])]
                first = words[0] if words else sp[0]
                bold = isb(first)
                nb = sum(len(s['text'].strip()) for s in words if isb(s)); na = sum(len(s['text'].strip()) for s in words) or 1
                allbold = nb / na >= .8
                rows.append(dict(x=l['bbox'][0], y=l['bbox'][1], t=t, bold=bold, allbold=allbold, page=pn))
        rows.sort(key=lambda r: r['y'])
        groups = []
        for r in rows:                                   # "(i)" and its text set as two pieces on one line
            if groups and abs(groups[-1][0]['y'] - r['y']) < 3: groups[-1].append(r)
            else: groups.append([r])
        for g in groups:
            g.sort(key=lambda r: r['x']); m = dict(g[0])
            for r in g[1:]:
                m['t'] = m['t'].rstrip() + ' ' + r['t'].lstrip(); m['allbold'] = m['allbold'] and r['allbold']
            out.append(m)
    return out


def parse(pdf, start_n=None, stop=None):
    rows = rows_of(pymupdf.open(pdf))
    stop_re = re.compile(stop or r'^\s*\[?\s*(THE\s+)?(FIRST\s+|SECOND\s+|THIRD\s+)?SCHEDULES?(\s*[-–—]?\s*([IVXL]+[A-Z]?|[A-Z]))?\s*\]?\s*$')
    secs, sec, cur, prev = [], None, None, None
    title, chapter, pend, lastkey = None, None, None, (0, '')
    for r in rows:
        st = clean(r['t']).strip()
        if not st:
            continue
        if sec and r['allbold'] and stop_re.search(st):
            break
        m = re.match(r'^\[?\s*(CHAPTER|PART)\s*[-–—]?\s*([IVXLC]+(?:\s*[-–—]?\s*[A-Z])?)\b\.?\]?\s*(.*)$', st)
        if m and r['allbold'] and len(st) < 90:
            pend = m.group(1).title() + ' ' + re.sub(r'\s*[-–—]\s*', '-', m.group(2))
            if m.group(3).strip(' .-—'):
                chapter = pend + ' — ' + m.group(3).strip(' .-—').title(); pend = None
            title = None; prev = r; continue
        if pend and r['allbold'] and not re.match(r'^\d', st):
            chapter = pend + ' — ' + st.strip(' .').title(); pend = None; prev = r; prev['chap'] = True; continue
        if prev and prev.get('chap') and r['allbold'] and st == st.upper() and re.search('[A-Z]{3}', st):     # chapter name on two lines
            chapter += ' ' + st.strip(' .').title(); prev = r; prev['chap'] = True; continue
        gl = re.match(r'^\[?\s*(\d+[A-Z]{0,3})(\(\d+[A-Z]?\)\s.*)$', st)
        if gl and r['bold'] and (title or (prev and prev.get('istitle'))):
            st = gl.group(1) + '. ' + gl.group(2)
        om = r['allbold'] and re.match(r'^\[\s*(\d+[A-Z]{0,3})\s*\.?\s*\**\s*\]\s*$', st)
        if om:
            st = om.group(1) + '. [Omitted.]'
        rv = r['allbold'] and re.match(r'^\[?\s*([A-Z][^.]{2,150})\.\s*(\d+[A-Z]{0,3})\s*\.\s*$', st)   # "[Resolution plan. 37."
        if rv:
            title = rv.group(1); r['istitle'] = True; st = rv.group(2) + '.'
        h = re.match(r'^\[?\s*(\d+[A-Z]{0,3})\s*\.\s*\]?\s*(.*)$', st)
        if h and (r['bold'] or title or (prev and prev.get('short'))) and key(h.group(1)) > lastkey and key(h.group(1))[0] - lastkey[0] <= 30 and (start_n is None or secs or h.group(1) == start_n):
            n = h.group(1); lastkey = key(n)
            if not title and sec and prev and prev.get('short') and sec['_cur'] and sec['_cur'][-1] is cur:   # "[Title." set in roman just above
                title = sec['_cur'].pop()['text']
            if title and not (prev and prev.get('istitle')):
                title = None                                # a bold line further up was not this regulation's title
            sec = dict(n=n, t=(title or '').strip(' .—-'), ch=chapter or '', p=[], _st=dict(sub=None, cl=None))
            secs.append(sec); title = None
            rest = h.group(2)
            if not sec['t'] and r['allbold'] and len(rest) < 200 and not re.match(r'^\(', rest):   # "3. Implementation of schemes through trust."
                mt = re.match(r'^(.{3,200}?)\.?\s*(?:[—–]\s*(.*))?$', rest.strip())
                if mt:
                    sec['t'] = mt.group(1).strip(' .'); rest = mt.group(2) or ''
            if not sec['t']:                                # "1. Short title.—(1) …" or "3. Omitted."
                mt = re.match(r'^(.{3,200}?)\.?\s*[—–]\s*(.*)$', rest)
                if mt and not re.match(r'^\(', rest):
                    sec['t'] = mt.group(1).strip(); rest = mt.group(2)
            cur = dict(text=rest); sec['_cur'] = [cur]
            prev = r; continue
        if r['allbold'] and not re.match(r'^[(\[]?\d', st) and len(st) < 220 and not OPENER.match(st):
            if re.match(r'^(No\.|In exercise|S\.O\.|G\.S\.R\.|F\.\s*No)', st) or 'In exercise' in st:
                prev = r; continue
            title = join(title, st) if (title and prev and prev.get('istitle') and r['y'] - prev['y'] < 30 and r['page'] == prev['page']) else st
            r['istitle'] = True; prev = r; continue
        if not sec:
            prev = r; continue
        gap = prev is not None and r['page'] == prev['page'] and r['y'] - prev['y'] > 21
        cont = CONT.search(cur['text']) and not re.search(r'[;:.—]\s*(and|or)\s*$', cur['text'])
        if not cont and (OPENER.match(st) or (gap and not re.match(r'^[a-z]', st))):
            cur = dict(text=st); sec['_cur'].append(cur)
            r['short'] = len(st) < 110 and st.rstrip().endswith('.') and not OPENER.match(st) and re.match(r'^[A-Z]', st.lstrip('['))
        else:
            cur['text'] = join(cur['text'], st)
        prev = r
    out, seen = [], set()
    for s in secs:
        for c in s.pop('_cur', []):
            t = clean(c['text']).strip()
            m = re.match(r'^\((\d+[A-Z]*)\)\s*\.?\s*(\([a-z]\)\s.*)$', t)     # "(5) (a) The board…": sub-regulation opening on a clause
            if m:
                add(s, '(' + m.group(1) + ') '); t = m.group(2)
            t = re.sub(r'^(\([0-9A-Za-z]+\))\s*\.\s+', r'\1 ', t)
            if t:
                add(s, t)
        s.pop('_st', None)
        if s['n'] not in seen:
            seen.add(s['n']); out.append(s)
    return out


if __name__ == '__main__':
    a = sys.argv
    start = a[a.index('--from') + 1] if '--from' in a else None
    stop = a[a.index('--stop') + 1] if '--stop' in a else None
    secs = parse(a[1], start, stop)
    for x in secs:                                       # "Chapter V — – Preferential Issue", "Part VIII — : Issuance…"
        x['ch'] = re.sub(r'\s*—\s*[:\-–—.\s]*', ' — ', x['ch']).strip(' —')
    json.dump(secs, open(a[2], 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    print(len(secs), 'regulations', secs[-1]['n'] if secs else '')
