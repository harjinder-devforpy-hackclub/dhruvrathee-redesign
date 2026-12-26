import json, os, sys
sys.stdout.reconfigure(encoding="utf-8", errors="replace")

D = "_academy_crawl"
h = json.load(open(os.path.join(D, "home.json"), encoding="utf-8"))
print("=== HOME TITLE:", h["title"])
print("=== HOME TEXT ===")
print(h["text"])
print("\n=== HOME VIDEOS ===")
for v in h["videos"]:
    print(v)
print("\n=== HOME LINKS (non-empty) ===")
seen_l = set()
for l in h["links"]:
    k = (l["text"], l["href"])
    if k not in seen_l and l["href"]:
        seen_l.add(k)
        print(f"  [{l['text']}] -> {l['href']}")
print("\n=== HOME UNIQUE IMGS ===")
seen_i = set()
for idx, i in enumerate(h["imgs"]):
    if i["src"] not in seen_i:
        seen_i.add(i["src"])
        print(f"  IMG {idx}: {i['w']}x{i['h']} alt={i['alt']!r} src={i['src']}")
print("\n=== HOME BG IMGS ===")
for bg in h["bgImgs"]:
    print(" ", bg)
