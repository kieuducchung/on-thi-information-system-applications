"""Đọc mcq.txt + essays.txt, ghi ra ../data.js. Chạy: python content/build.py"""
import json, re, pathlib
here = pathlib.Path(__file__).parent
SRC = {'TB': 'Ngân hàng đề', 'DIEU': 'Đề cuối kỳ 25-26', 'LOI': 'Đề cuối kỳ 22-23', 'MID': 'Đề giữa kỳ 23-24'}

mcq = []
for block in re.split(r'\n\s*\n', (here / 'mcq.txt').read_text(encoding='utf-8')):
    lines = [l for l in block.strip().split('\n') if l and not l.startswith('#')]
    if not lines:
        continue
    head = re.match(r'@(\d) (\w+?)(\d+)$', lines[0])
    assert head, lines[0]
    q = {'id': head.group(2) + head.group(3), 'l': int(head.group(1)), 's': head.group(2), 'o': [], 'ov': []}
    for l in lines[1:]:
        k, v = l[:2], l[3:] if l[2:3] == ' ' else l[2:]
        if l.startswith('Q: '): q['q'] = v
        elif l.startswith('V: '): q['v'] = v
        elif l.startswith('E: '): q['e'] = v
        elif l.startswith('='): q['a'] = 'ABCD'.index(l[1])
        elif re.match(r'[ABCD]: ', l):
            text, _, vi = l[3:].partition(' | ')
            q['o'].append(text); q['ov'].append(vi)
        else:
            raise ValueError(l)
    assert len(q['o']) == 4 and 'a' in q and 'q' in q and 'v' in q and 'e' in q, q['id']
    if not any(q['ov']): del q['ov']
    mcq.append(q)
mcq = [q for q in mcq if q['s'] == 'TB']  # chỉ giữ ngân hàng đề, bỏ câu của đề 25-26, 22-23 và giữa kỳ
ids = [q['id'] for q in mcq]
assert len(ids) == len(set(ids)), 'trùng id'

essays = []
for chunk in re.split(r'^=== ', (here / 'essays.txt').read_text(encoding='utf-8'), flags=re.M)[1:]:
    e = {'id': chunk.split('\n', 1)[0].strip()}
    for key in ('db', 'src', 'pts', 'pat', 'en', 'vi'):
        e[key] = re.search(rf'^{key}: (.*)$', chunk, re.M).group(1).strip()
    e['pts'] = float(e['pts'])
    sec = dict(re.findall(r'--- (\w+)\n(.*?)(?=\n--- |\Z)', chunk, re.S))
    e['sql'] = sec['sql'].strip()
    e['why'] = [l for l in sec['why'].strip().split('\n') if l]
    e['rub'] = [l for l in sec['rubric'].strip().split('\n') if l]
    essays.append(e)

out = here.parent / 'data.js'
out.write_text('window.SRC=' + json.dumps(SRC, ensure_ascii=False) + ';\nwindow.MCQ=' + json.dumps(mcq, ensure_ascii=False) +
               ';\nwindow.ESSAYS=' + json.dumps(essays, ensure_ascii=False) + ';\n', encoding='utf-8')
from collections import Counter
print(len(mcq), 'câu trắc nghiệm', dict(sorted(Counter(q['l'] for q in mcq).items())), dict(Counter(q['s'] for q in mcq)))
print(len(essays), 'bài tự luận', dict(Counter(e['db'] for e in essays)))
