#!/usr/bin/env python3
"""Builds the Canvas-ready SCORM 1.2 ZIPs from courseware/. Run: python3 build.py

Writes two packages: the student copy (lessons unlock in order) and a review copy (all open).

Writes imsmanifest.xml listing every runtime file, then zips with the manifest at the
ZIP root. Fails if a file referenced by index.html is missing or a localhost path remains.
"""
import pathlib, re, sys, zipfile
from xml.sax.saxutils import escape

ROOT = pathlib.Path(__file__).parent
SRC = ROOT / "courseware"
TITLE = "Mission: AI Ready - Module 1"
PACKAGES = [("AI-Ready-Module1-SCORM.zip", TITLE, False), ("AI-Ready-Module1-REVIEW-COPY-SCORM.zip", TITLE + " (Review Copy)", True)]
SKIP = {".DS_Store", "imsmanifest.xml"}
SI_ALLOWED = {"history.js", "lesson-1-1.js", "lesson-1-5.js", "quests.js"}


def runtime_files():
    return sorted(p for p in SRC.rglob("*") if p.is_file() and p.name not in SKIP)


def manifest(files, title):
    rows = "\n".join(f'      <file href="{escape(p.relative_to(SRC).as_posix())}"/>' for p in files)
    return f'''<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="AI-READY-M1" version="1.0"
  xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2"
  xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://www.imsproject.org/xsd/imscp_rootv1p1p2 imscp_rootv1p1p2.xsd http://www.adlnet.org/xsd/adlcp_rootv1p2 adlcp_rootv1p2.xsd">
  <metadata><schema>ADL SCORM</schema><schemaversion>1.2</schemaversion></metadata>
  <organizations default="ORG-AIREADY">
    <organization identifier="ORG-AIREADY">
      <title>{escape(title)}</title>
      <item identifier="ITEM-M1" identifierref="RES-M1" isvisible="true">
        <title>{escape(title)}</title>
      </item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="RES-M1" type="webcontent" adlcp:scormtype="sco" href="index.html">
{rows}
    </resource>
  </resources>
</manifest>
'''


def check(files):
    problems = []
    index = (SRC / "index.html").read_text(encoding="utf-8")
    for ref in re.findall(r'(?:src|href)="([^"#]+)"', index):
        if not ref.startswith("http") and not (SRC / ref).exists():
            problems.append(f"missing file: {ref}")
    for p in files:
        if p.suffix in {".html", ".js", ".css"}:
            text = p.read_text(encoding="utf-8")
            # Public edition: no institution- or grant-specific names may ship.
            if re.search(r"NEXUS|\bCSN\b|Nevada|Fellows?\b|Fellowship|Coyotes?\b|Strengthening Institutions", text, re.I):
                problems.append(f"institution-specific wording in {p.name}")
            if re.search(r"localhost|127\.0\.0\.1", text):
                problems.append(f"localhost path in {p.name}")
            # The course says AI. "Super Intelligence" appears only where the 2026 federal term is explained.
            if p.parent.name == "data" and p.name not in SI_ALLOWED and re.search(r"Super Intelligence|\bGenSI\b|\bSI\b", text):
                problems.append(f"SI terminology in {p.name}")
    return problems


def main():
    files = runtime_files()
    problems = check(files)
    if problems:
        sys.exit("Build failed:\n  " + "\n  ".join(problems))
    (ROOT / "dist").mkdir(exist_ok=True)
    (SRC / "imsmanifest.xml").write_text(manifest(files, TITLE), encoding="utf-8")
    for name, title, review in PACKAGES:
        out = ROOT / "dist" / name
        with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
            z.writestr("imsmanifest.xml", manifest(files, title))
            for p in files:
                rel = p.relative_to(SRC).as_posix()
                if review and rel == "data/course.js":
                    text = p.read_text(encoding="utf-8")
                    assert "reviewCopy: false" in text
                    z.writestr(rel, text.replace("reviewCopy: false", "reviewCopy: true"))
                else:
                    z.write(p, rel)
        names = zipfile.ZipFile(out).namelist()
        assert "imsmanifest.xml" in names and "index.html" in names
        print(f"Built {name}: {len(names)} files, {out.stat().st_size / 1024:.0f} KB")


if __name__ == "__main__":
    main()
