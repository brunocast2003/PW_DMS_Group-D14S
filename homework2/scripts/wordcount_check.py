from pathlib import Path
import re

t = Path(__file__).resolve().parents[1].joinpath("RELAZIONE_HW2.md").read_text(encoding="utf-8")

def words(s):
    return len(re.findall(r"\w+", s))

s3 = re.search(r"## 3\. Import.*?\n(.*?)(?=\n## 4\.)", t, re.S).group(1)
# exclude table rows roughly: count prose only
prose3 = re.sub(r"\|.*\|", " ", s3)
print("section3 prose words~", words(prose3), "(limit 100)")
s6 = re.search(r"## 6\. Analisi comparativa.*?\n(.*?)(?=\n## 7\.)", t, re.S).group(1)
print("section6 words~", words(s6), "(limit 600)")
s7 = re.search(r"## 7\. Riflessione.*", t, re.S).group(0)
print("section7 words~", words(s7), "(limit 250)")
