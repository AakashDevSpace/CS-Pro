"""Parse an India Code consolidated Act PDF into sections and their paragraphs.

Usage: python -I parse_indiacode.py <pdf> <out.json>

Output: a list of sections in the Act's order:
  {"n": "7", "t": "Initiation of …", "ch": "Chapter II — …", "p": [[level, label, text], …]}
level 0 = text of the section itself, 1 = sub-section, 2 = clause, 3 = sub-clause, 4 = item.
Labels: "7(1)" for sub-sections, "(a)", "(i)", "(A)" below them; provisos and Explanations have no label.
Dropped: the IndiaCode watermark, footnote markers and footnotes, page numbers, amendment brackets.
"""
import json, re, sys
import pymupdf

ROMAN = set('i ii iii iv v vi vii viii ix x xi xii xiii xiv xv xvi xvii xviii xix xx xxi xxii xxiii xxiv xxv xxvi xxvii xxviii xxix xxx'.split())
NEUTRAL = re.compile(r'^[\s.\[\]–—-]*$')


def dark(c):
    return all(((c >> k) & 255) < 0x70 for k in (16, 8, 0))   # text is black or near-black; the watermark is light grey


def lines_of(doc):
    out = []
    for pno, page in enumerate(doc):
        H = page.rect.height
        raw = []
        for b in page.get_text('dict')['blocks']:
            for l in b.get('lines', []):
                if abs(l['dir'][0] - 1) > 0.01:
                    continue                                   # rotated watermark
                spans = [s for s in l['spans'] if dark(s['color'])]
                if spans:
                    raw.append(spans)
        foot_y = None                                          # footnotes: small "N. Ins. by …" lines low on the page
        for spans in raw:
            s = spans[0]
            if s['size'] < 10 and s['bbox'][1] > H * 0.3 and s['bbox'][0] < 80 and re.match(r'^\s*\d+\.\s', s['text']):
                foot_y = s['bbox'][1] if foot_y is None else min(foot_y, s['bbox'][1])
        for spans in raw:
            y = spans[0]['bbox'][1]
            if foot_y is not None and y >= foot_y - 1 and all(s['size'] < 10 for s in spans):
                continue
            sp = [(s['text'], 'Bold' in s['font']) for s in spans if s['size'] >= 8]   # size 7 = footnote markers
            txt = ''.join(t for t, _ in sp)
            if not txt.strip():
                continue
            if re.fullmatch(r'\s*\d+\s*', txt) and y > H * 0.85:
                continue                                       # page number
            out.append(dict(page=pno, x=min(s['bbox'][0] for s in spans), y=y, t=txt, sp=sp))
    return out


def split_head(sp):
    """A line that starts (after any '[') with bold text: return (bold heading text, rest)."""
    i = 0
    while i < len(sp) and NEUTRAL.match(sp[i][0]) and not sp[i][1]:
        i += 1
    if i >= len(sp) or not sp[i][1]:
        return None
    head = ''
    while i < len(sp) and (sp[i][1] or NEUTRAL.match(sp[i][0])):
        head += sp[i][0]; i += 1
    return head, ''.join(t for t, _ in sp[i:])


def key(n):
    m = re.match(r'(\d+)-?([A-Z]*)', n)
    return (int(m.group(1)), m.group(2))


def clean(t):
    t = t.replace('––', '—').replace('--', '—')
    t = re.sub(r'[\[\]]', '', t)
    t = re.sub(r'\s+', ' ', t).strip()
    t = t.replace('..', '.') if t.endswith('..') else t
    return t


def join(a, b):
    if not a:
        return b
    return a + b if a.endswith('-') else a + ' ' + b


def paragraphs(L):
    start = next((i for i, l in enumerate(L) if re.search(r'BE it enacted|BE IT ENACTED|Be it enacted|[Hh]ereby enacted|IT IS HEREBY ENACTED', l['t'])), 0)
    paras, cur, prev = [], None, None
    chapter, pend = '', None
    skipping, lastkey = False, (0, '')
    margin = {}
    for l in L:
        margin[l['page']] = min(margin.get(l['page'], 999), l['x'])
    for l in L[start:]:
        st = l['t'].strip()
        if re.match(r'^\[?SCHEDULE\s+([IVXL]+|\d+)\.?\s*$', st) or re.match(r'^\[?THE\s+(\w+\s+)?SCHEDULE\b', st) or re.match(r'^\[?(FIRST|SECOND|THIRD|FOURTH|FIFTH|SIXTH|SEVENTH|EIGHTH)\s+SCHEDULE\b', st):
            break
        m = re.match(r'^\[?(CHAPTER|PART)\s+([IVXLC]+(?:-?[A-Z])?)\b\.?\]?\s*$', st)
        if m:
            pend = m.group(1).title() + ' ' + m.group(2); cur = None; prev = l; continue
        hs = split_head(l['sp'])
        if re.match(r'^(Ind\s+|d\s+)?STATE AMENDMENTS?\s*$', st) or re.match(r'^STATE AMENDMENTS?\b', st):
            skipping = True; cur = None; prev = l; continue
        if skipping:
            hm = hs and re.match(r'^\s*\[?\s*(\d+(?:-?[A-Z]{1,3})?)\s*\.', hs[0])
            if not (hm and key(hm.group(1)) > lastkey):
                prev = l; continue
            skipping = False
        if pend:
            if hs is None and st.upper() == st:
                chapter = pend + ' — ' + clean(st).title(); pend = None; cur = None; prev = l; continue
            chapter = pend; pend = None
        head = hs and re.match(r'^\s*\[?\s*(\d+(?:-?[A-Z]{1,3})?)\s*\.', hs[0])
        # a line that starts "(i) to sub-clause (iv)" continues "…referred to in sub-clause": not a new clause
        cont = (not head and cur is not None and re.search(r'\b(sub-clauses?|clauses?|sub-sections?|sections?|items?|sub-regulations?|regulations?|sub-rules?|rules?|of|to|under)\s*$', (cur.get('text') or ''), re.I))
        new = (prev is None or bool(head)
               or (not cont and l['page'] == prev['page'] and l['y'] - prev['y'] > 15)
               or (not cont and l['x'] > margin.get(l['page'], 72) + 12 and re.match(r'^\[?(\((\d+[A-Z]*|[a-z]{1,5}|[A-Z]{1,2})\)|Provided|Explanation|Illustration|\*|\u201c)', st)))
        if cur is not None and cur['open'] and hs:            # heading runs on to the next line
            cur['bt'] = join(cur['bt'], hs[0].strip())
            if hs[1].strip():
                cur['open'] = False; cur['text'] = hs[1].strip()
            prev = l; continue
        if head:
            lastkey = max(lastkey, key(head.group(1)))
        if new:
            cur = dict(head=bool(head), bt='', text='', open=False, ch=chapter)
            paras.append(cur)
            if head:
                cur['bt'] = hs[0].strip(); cur['text'] = hs[1].strip()
                cur['open'] = not hs[1].strip() and not re.search(r'[.\u2014\u2013]\s*$', hs[0].strip())
                prev = l; continue
        if cur is None:
            prev = l; continue
        cur['open'] = False
        cur['text'] = join(cur['text'], st)
        prev = l
    return paras


def parse(pdf):
    paras = paragraphs(lines_of(pymupdf.open(pdf)))
    secs, sec = [], None
    for p in paras:
        if p['head']:
            bt = clean(p['bt'])
            m = re.match(r'^(\d+(?:-?[A-Z]{1,3})?)\s*\.\s*(.*)$', bt)
            if not m:
                continue
            title = re.sub(r'[.—\s]+$', '', m.group(2))
            sec = dict(n=m.group(1).replace('-', ''), t=title, ch=p['ch'], p=[], _st=dict(sub=None, cl=None))
            secs.append(sec)
            body = re.sub(r'^[.\s]*—\s*', '', clean(p['text']))
            if not title:                     # title set in roman type: "Title.—(1) …" or "Title. Omitted by …"
                mo = re.match(r'^(.{3,250}?)\.\s*((?:Omitted|Rep\.|Repealed)\s*(?:by\b)?.*)$', body)
                mt = re.match(r'^(.{3,250}?)\.?\s*—\s*(.*)$', body)
                if mo:
                    sec['t'] = mo.group(1); body = '[' + mo.group(2).rstrip('.') + '.]'
                elif mt:
                    sec['t'] = mt.group(1); body = mt.group(2)
            if body:
                add(sec, body)
        elif sec is not None:
            body = clean(p['text'])
            if body:
                add(sec, body)
    seen, out = set(), []
    for s in secs:                                    # a number seen again is a state amendment or a schedule entry: keep the first
        s.pop('_st', None)
        if s['n'] not in seen:
            seen.add(s['n']); out.append(s)
    return out


def add(sec, text):
    ps, st = sec['p'], sec['_st']
    sub = 1 if st['sub'] else 0
    text = re.sub(r'^(\*\s*)+(?=[a-z(])', '', text)
    if re.fullmatch(r'[*\s]+', text):                         # "* * * * *": words omitted by an amendment
        if ps and ps[-1][2] == '* * *':
            return
        text = '* * *'
    m = re.match(r'^\((\d+[A-Z]*)\)\s*(.*)$', text, re.S)
    if m:
        st['sub'] = m.group(1); st['cl'] = None; st.pop('outer', None)
        ps.append([1, sec['n'] + '(' + m.group(1) + ')', m.group(2)]); return
    m = re.match(r'^\(([a-z]{1,4})\)\s*(.*)$', text, re.S)
    if m:
        k = m.group(1)
        roman = k in ROMAN or re.fullmatch(r'(i|ii|iii|iv|v|vi|vii|viii|ix|x|xi|xii)[a-z]', k)
        expected = chr(ord(st['cl'][-1]) + 1) if st['cl'] else None
        prevp = ps[-1] if ps else None
        opener = bool(prevp) and prevp[2].rstrip().endswith(('\u2014', ':', '-'))
        if st.get('outer') and k == chr(ord(st['outer'][-1]) + 1):
            st['cl'] = st.pop('outer'); expected = k   # back to the section's own list after a nested one
        nest = 1 if st.get('outer') else 0
        if not roman and k == 'a' and st['cl'] and opener and prevp[1] == '':
            st['outer'] = st['cl']; st['cl'] = None; nest = 1   # a list inside a proviso or Explanation
        R = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x', 'xi', 'xii', 'xiii', 'xiv', 'xv']
        if roman and k in R[1:] and not (st['cl'] and k == expected):      # (ii) goes where its (i) went
            pr = '(' + R[R.index(k) - 1] + ')'
            for q in reversed(ps):
                if q[1] == pr:
                    ps.append([q[0], '(' + k + ')', m.group(2)]); return
                if q[1] and q[1] != pr and q[0] < 2 + sub:
                    break
        if not roman or (st['cl'] and k == expected and not opener):
            st['cl'] = k                                       # a letter clause; (i) after (h), (v) after (u), (x) after (w)
            ps.append([1 + sub + nest, '(' + k + ')', m.group(2)])
        elif st['cl'] is None or (opener and prevp[1] == '' and prevp[0] == sub):
            ps.append([1 + sub + nest, '(' + k + ')', m.group(2)])   # roman list straight under the sub-section ("it shall—")
        else:
            ps.append([2 + sub + nest, '(' + k + ')', m.group(2)])   # sub-clause
        return
    m = re.match(r'^\(([A-Z]{1,2})\)\s*(.*)$', text, re.S)
    if m:
        ps.append([3 + sub if st['cl'] else 2 + sub, '(' + m.group(1) + ')', m.group(2)]); return
    ps.append([sub, '', text])


if __name__ == '__main__':
    secs = parse(sys.argv[1])
    json.dump(secs, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    print(len(secs), 'sections')
