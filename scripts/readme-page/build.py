# Builds /readme_file/ from public/readme_file/README.md, so the page, the copy button and the download always match.
# The short version comes from starter.md. After editing README.md, starter.md or page.template.html, run: python3 scripts/readme-page/build.py
from pathlib import Path
import re, html, json
root=Path(__file__).resolve().parents[2]/'public'
text=(root/'readme_file'/'README.md').read_text()
template=(Path(__file__).parent/'page.template.html').read_text()
def inline(s):
    s=html.escape(s)
    s=re.sub(r'\*\*(.+?)\*\*',r'<strong>\1</strong>',s)
    s=re.sub(r'(?<!\*)\*([^*]+?)\*(?!\*)',r'<em>\1</em>',s)
    s=re.sub(r'`([^`]+)`',r'<code>\1</code>',s)
    return s
lines=text.splitlines()
result=[]; i=0; heading_count=0
while i<len(lines):
    l=lines[i]
    if not l.strip():
        i+=1;continue
    if l.startswith('```'):
        i+=1; content=[]
        while i<len(lines) and not lines[i].startswith('```'):
            content.append(lines[i]);i+=1
        result.append('<pre><code>'+html.escape('\n'.join(content))+'</code></pre>');i+=1;continue
    if l.startswith('|'):
        rows=[]
        while i<len(lines) and lines[i].startswith('|'):
            rows.append([c.strip() for c in lines[i].strip('|').split('|')]);i+=1
        if len(rows)>1:
            result.append('<div class="table-wrap"><table><thead><tr>'+''.join('<th scope="col">'+inline(c)+'</th>' for c in rows[0])+'</tr></thead><tbody>'+''.join('<tr>'+''.join('<td>'+inline(c)+'</td>' for c in r)+'</tr>' for r in rows[2:])+'</tbody></table></div>')
        continue
    if re.fullmatch(r'-{3,}',l):
        result.append('<hr>');i+=1;continue
    m=re.match(r'^(#{1,6}) (.*)$',l)
    if m:
        heading_count+=1
        # Keep the webpage's heading levels semantic: the document starts below the page's h1.
        level=2 if len(m[1])==1 else 3
        result.append(f'<h{level}>'+inline(m[2])+f'</h{level}>');i+=1;continue
    m=re.match(r'^(- |\d+\. )',l)
    if m:
        tag='ol' if m[1][0].isdigit() else 'ul'
        items=[]
        while i<len(lines):
            mm=re.match(r'^(- |\d+\. )(.*)$',lines[i])
            if not mm or (tag=='ol')!=mm[1][0].isdigit():break
            items.append(mm[2]);i+=1
        result.append('<'+tag+'>'+''.join('<li>'+inline(it)+'</li>' for it in items)+'</'+tag+'>');continue
    para=[]
    while i<len(lines) and lines[i].strip() and not re.match(r'^(#|---|\x60\x60\x60|\||- |\d+\. )',lines[i]):
        para.append(lines[i].strip());i+=1
    if para: result.append('<p>'+inline(' '.join(para))+'</p>')
    else: i+=1
out=root/'readme_file'
out.mkdir(exist_ok=True)
safe_json=json.dumps(text,ensure_ascii=False).replace('<','\\u003c').replace('>','\\u003e').replace('&','\\u0026')
guide=(Path(__file__).parent/'guide.html').read_text().replace('@@STARTER_JSON@@',json.dumps((out/'starter.md').read_text().strip(),ensure_ascii=False).replace('<','\\u003c'))
assert len(re.findall(r'\[[^\]]+\]',(out/'starter.md').read_text()))==5, 'The guided visit fills in five brackets, in order: class, outcome, language support, strengths, barrier'
starter=html.escape((out/'starter.md').read_text().strip())
page=template.replace('@@GUIDE@@',guide).replace('@@READABLE@@','\n'.join(result)).replace('@@README_JSON@@',safe_json).replace('@@STARTER@@',starter)
assert '@@' not in page
(out/'index.html').write_text(page)
print("HTML generated:",len(page),"characters")
