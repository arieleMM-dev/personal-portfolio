from pathlib import Path
import mistune, json, re, xml.etree.ElementTree as ET
repo=Path(r"C:\DevPortfolio\arieleMM-dev")
out=Path(__file__).resolve().parent
readme=(repo/"README.md").read_text(encoding="utf-8")
render=mistune.html(readme).replace("./assets/","/assets/")
style="""
*{box-sizing:border-box}body{margin:0;background:#0d1117;color:#f0f1ee;font:16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
main{max-width:940px;padding:24px;margin:16px auto;border:1px solid #3d444d;border-radius:6px}
p{margin:0 0 16px}picture{display:block}img{display:block;max-width:100%;height:auto}a{color:#79c0ff;text-decoration:none}a:focus-visible{outline:2px solid #79c0ff;outline-offset:3px}
details{padding:8px 2px;color:#b7bdc5}summary{cursor:pointer;font-size:14px}
details[open]{padding-bottom:16px}details h2{font-size:24px;color:#f0f1ee}
@media(max-width:700px){main{border:0;margin:0;padding:16px}p{margin-bottom:12px}}
"""
(out/"preview.html").write_text('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ariel Morillo | Graphic profile</title><style>'+style+'</style></head><body><main>'+render+'</main></body></html>',encoding="utf-8")
refs=re.findall(r'(?:src|srcset)="([^"]+)"',readme)
assert all((repo/x).is_file() for x in refs)
for svg in (repo/"assets/profile").glob("*.svg"):
    node=ET.parse(svg).getroot()
    assert node.tag.endswith("svg")
    assert not any(x.tag.endswith(("script","foreignObject","image")) for x in node.iter())
    assert not any(k.endswith("href") for x in node.iter() for k in x.attrib)
def lum(col):
    vals=[int(col[i:i+2],16)/255 for i in (1,3,5)]
    return sum(w*(v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4) for w,v in zip((.2126,.7152,.0722),vals))
for fg in ("#edf4fc","#aebed1","#82ddeb"):
    ratio=(lum(fg)+.05)/(lum("#1c2833")+.05)
    assert ratio>=4.5
    print(f"Contrast {fg}: {ratio:.1f}:1")
print(f"Validated {len(refs)} image references, no external image dependencies.")

