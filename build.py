"""Assemble src/* (8 matières) en un seul fichier : 3apic.html. Usage : python build.py"""
import json, pathlib
H = pathlib.Path(__file__).parent; S = H / "src"
rd = lambda n: (S / n).read_text(encoding="utf-8")
exams = json.dumps(json.loads(rd("examens.json")), ensure_ascii=False).replace("</", "<\\/")
data = "\n".join([rd("lecons-s1.js"), rd("lecons-s2.js"), rd("blancs.js"), *map(rd, ["pc.js", "svt.js", "arabe.js", "francais.js", "anglais.js", "hg.js", "islam.js"]), "var EXAMS=" + exams + ";"])
out = rd("modele.html").replace("/*DATA*/", data)
(H / "3apic.html").write_text(out, encoding="utf-8")
print("3apic.html", len(out) // 1024, "Ko")
