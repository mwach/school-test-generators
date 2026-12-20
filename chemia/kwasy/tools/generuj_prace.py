#!/usr/bin/env python3
"""Generuje czystą kopię pracy klasowej „Kwasy” (grupy A i B) i klucz odpowiedzi.

Treść zadań przepisana 1:1 ze skanów (chemia/kwasy/skany/, poza repo), bez odpowiedzi
ucznia i poprawek nauczyciela. Uruchom z katalogu głównego repo:

    python3 chemia/kwasy/tools/generuj_prace.py

Wynik: chemia/kwasy/praca_klasowa_kwasy_grupa_A.html, ..._grupa_B.html, ..._klucz.html
(wspólny) oraz osobne klucze ..._klucz_grupa_A.html, ..._klucz_grupa_B.html
(PDF robi się potem przez Chrome headless, patrz WYMAGANIA.md).
"""
from pathlib import Path
import re
import sys

OUT = Path(__file__).resolve().parent.parent
PREFIX = "praca_klasowa_kwasy"


def chem(s: str) -> str:
    """Prosty zapis wzorów: cyfry po literze/nawiasie -> indeks dolny, ^..^ -> indeks górny."""
    s = re.sub(r"\^([^^]+)\^", r"<sup>\1</sup>", s)
    return re.sub(r"(?<=[A-Za-z)])(\d+)", r"<sub>\1</sub>", s)


BLANK = '<span class="blank"></span>'
ARROW = '<span class="arrow"></span>'


def diss(h2o: bool) -> str:
    """Strzałka dysocjacji jak w oryginale: ↔, w grupie A z H₂O nad strzałką."""
    top = '<span class="over">H<sub>2</sub>O</span>' if h2o else ""
    return f'<span class="darr">{top}&harr;</span>'


def task(nr, text, pkt, body="", extra_cls=""):
    p = f" ({pkt}p.)" if pkt is not None else ""
    pkt_attr = pkt if pkt is not None else 0
    return (f'<div class="task {extra_cls}" data-zad="{nr}" data-pkt="{pkt_attr}">'
            f'<p class="q"><span class="nr">Zad. {nr}</span> {text}{p}</p>{body}</div>')


def abc(options, cls="col"):
    items = "".join(f"<li><span>{l})</span> {o}</li>" for l, o in zip("abcd", options))
    return f'<ol class="opts {cls}">{items}</ol>'


def table(rows):
    head = "<tr><th>nazwa kwasu</th><th>wzór sumaryczny</th><th>wzór strukturalny</th></tr>"
    body = "".join("<tr>" + "".join(f"<td>{c}</td>" for c in r) + "</tr>" for r in rows)
    return f'<table class="acids">{head}{body}</table>'


def formulas(fs):
    return '<p class="formulas">' + "".join(f"<span>{chem(f)}</span>" for f in fs) + "</p>"


def eqs(lines):
    return '<div class="eqs">' + "".join(
        f'<p class="eq"><span class="l">{l})</span> {e}</p>' for l, e in zip("abcdef", lines)) + "</div>"


SKALA = ("Punktacja: 0–8,5 pkt. (ndst); 9–12 pkt. (dop); 12,5–17 pkt. (dst); "
         "17,5–20,5 pkt. (db); 21–24 pkt. (bdb); 24,5–25 pkt. (cel)")


def sheet(group: str) -> str:
    head = (f'<header><h1>Praca klasowa – KWASY</h1><span class="gr">gr. {group}</span></header>'
            '<p class="who">Imię i nazwisko: <span class="line"></span> klasa: <span class="line s"></span></p>')
    if group == "A":
        p1 = [
            task(1, f"Zaznacz prawidłową nazwę kwasu o wzorze sumarycznym {chem('H2SO4')}", 1,
                 abc(["kwas siarkowodorowy", "kwas siarkowy(VI)", "kwas siarkowy(IV)"])),
            task(2, "Wartościowość reszty kwasowej kwasu fosforowego(V) wynosi", 1,
                 abc(["2", "3", "1", "4"], "row")),
            task(3, "Uzupełnij tabelę", 5, table([
                ["kwas węglowy", "", ""],
                ["", chem("H2SO3"), ""],
                ["", "", "H – Cl"],
                ["", chem("HNO3"), ""],
                ["kwas fosforowy(V)", "", ""],
            ])),
            task(4, "Wymień właściwości fizyczne, chemiczne oraz zastosowanie kwasu azotowego(V)", 3,
                 '<div class="space tall"></div>'),
            task(5, "Zaznacz reszty kwasowe i określ ich wartościowość w kwasach o podanych "
                    "wzorach sumarycznych", 2, formulas(["H2S", "HCl", "HNO3", "H2CO3"])),
        ]
        p2 = [
            task(6, "Zaznacz zestaw kwasów, które nie posiadają tlenków kwasowych", 1, abc([
                "kwas siarkowy(VI), kwas węglowy",
                "kwas siarkowodorowy, kwas azotowy(III)",
                "kwas siarkowodorowy, kwas chlorowodorowy"])),
            task(7, "Z tlenków o podanych wzorach sumarycznych wybierz tlenki kwasowe. Napisz "
                    "<b>równania reakcji tlenku kwasowego</b> z wodą. <b>Podaj nazwy otrzymanych kwasów</b>", 6,
                 formulas(["MgO", "SO2", "Cr2O3", "CO2", "Na2O", "N2O5", "Li2O", "CaO", "P4O10"])
                 + '<div class="space mid"></div>'),
            task(8, "Uzupełnij i uzgodnij stechiometrycznie równania reakcji chemicznych oraz "
                    "dysocjacji jonowej kwasów", 6, eqs([
                f"H<sub>2</sub> + {BLANK} {ARROW} HCl",
                f"SO<sub>2</sub> + {BLANK} {ARROW} {chem('H2SO3')}",
                f"{BLANK} + H<sub>2</sub>O {ARROW} {chem('HNO3')}",
                f"{chem('H2SO4')} {diss(True)} 2H<sup>+</sup> + {BLANK}",
                f"{BLANK} {diss(True)} 2H<sup>+</sup> + S<sup>2–</sup>",
                f"{chem('H3PO4')} {diss(True)} H<sup>+</sup> + {BLANK}",
            ])),
            f'<p class="skala">{SKALA}</p>',
        ]
    else:
        p1 = [
            task(1, f"Zaznacz prawidłową nazwę kwasu o wzorze sumarycznym {chem('H2SO3')}", 1,
                 abc(["kwas siarkowodorowy", "kwas siarkowy(VI)", "kwas siarkowy(IV)"])),
            task(2, "Wartościowość reszty kwasowej kwasu węglowego wynosi", 1,
                 abc(["1", "2", "3", "4"], "row")),
            task(3, "Uzupełnij tabelę", 5, table([
                ["kwas azotowy(V)", "", ""],
                ["", chem("H2CO3"), ""],
                ["", "", "H – S – H"],
                ["", chem("H2SO4"), ""],
                ["kwas fosforowy(V)", "", ""],
            ])),
            task(4, "Zaznacz reszty kwasowe i określ ich wartościowość w kwasach o podanych "
                    "wzorach sumarycznych", 2, formulas(["H2CO3", "HCl", "HNO2", "H2SO3"])),
            task(5, "Zaznacz zestaw kwasów, które nie posiadają tlenków kwasowych", 1, abc([
                "kwas siarkowy(VI), kwas fosforowy(V)",
                "kwas siarkowodorowy, kwas azotowy(V)",
                "kwas chlorowodorowy, kwas siarkowodorowy"])),
        ]
        pf = [
            "Roztwór kwasów barwi papierek uniwersalny na kolor niebieski",
            "Kwasy zbudowane są z kationu metalu i reszty kwasowej",
            "W roztworze wodnym kwasu siarkowodorowego jest dwa razy więcej kationów wodoru "
            "w porównaniu do roztworu wodnego kwasu azotowego(III)",
            "Kwas siarkowy(IV) jest kwasem słabym",
        ]
        pf_html = '<table class="pf">' + "".join(
            f'<tr><td class="l">{l})</td><td>{t}</td><td class="pfc">prawda / fałsz</td></tr>'
            for l, t in zip("abcd", pf)) + "</table>"
        p2 = [
            # w oryginale grupy B zad. 6 nie ma podanej liczby punktów
            task(6, "Zaznacz, czy zdanie jest prawdziwe, czy fałszywe", None, pf_html),
            task(7, "Uzupełnij i uzgodnij stechiometrycznie równania reakcji chemicznych oraz "
                    "dysocjacji jonowej", 6, eqs([
                f"H<sub>2</sub> + {BLANK} {ARROW} {chem('H2S')}",
                f"SO<sub>3</sub> + {BLANK} {ARROW} {chem('H2SO4')}",
                f"{BLANK} + H<sub>2</sub>O {ARROW} {chem('H3PO4')}",
                f"{chem('HNO3')} {diss(False)} H<sup>+</sup> + {BLANK}",
                f"{BLANK} {diss(False)} 2H<sup>+</sup> + SO<sub>3</sub><sup>2–</sup>",
                f"{chem('H3PO4')} {diss(False)} H<sup>+</sup> + {BLANK}",
            ])),
        ]
    body = head + "".join(p1) + '<div class="page-break"></div>' + "".join(p2)
    return page(f"Praca klasowa – KWASY, gr. {group}", body)


def page(title, body):
    return (f'<!DOCTYPE html>\n<html lang="pl"><head><meta charset="utf-8"><title>{title}</title>'
            f'<link rel="stylesheet" href="kwasy.css"></head><body>\n{body}\n</body></html>\n')


# ---------- wzory strukturalne (SVG) do klucza ----------

def struct(center, left_n, right):
    """left_n grup H–O po lewej, right: lista kątów (stopnie) wiązań podwójnych X=O."""
    import math
    h = max(34 * left_n, 34 * len(right), 40) + 6
    cy, cx = h / 2, 92
    lines, texts = [], []
    ys = [cy] if left_n == 1 else [17 + i * (h - 34) / (left_n - 1) for i in range(left_n)]
    for y in ys:
        texts.append(f'<text x="4" y="{y + 5.5:.1f}">H</text><text x="36" y="{y + 5.5:.1f}">O</text>')
        lines.append(f'<line x1="18" y1="{y:.1f}" x2="34" y2="{y:.1f}"/>')
        lines.append(f'<line x1="50" y1="{y:.1f}" x2="{cx - 7}" y2="{cy + (y - cy) * 0.3:.1f}"/>')
    texts.append(f'<text x="{cx - 5}" y="{cy + 5.5:.1f}">{center}</text>')
    for a in right:
        r = math.radians(a)
        dx, dy = math.cos(r), math.sin(r)
        sx, sy = cx + 6 + dx * 6, cy + dy * 7
        ex, ey = sx + dx * 24, sy + dy * 24
        nx, ny = -dy * 2.4, dx * 2.4
        for k in (1, -1):
            lines.append(f'<line x1="{sx + k*nx:.1f}" y1="{sy + k*ny:.1f}" x2="{ex + k*nx:.1f}" y2="{ey + k*ny:.1f}"/>')
        texts.append(f'<text x="{ex + dx*7 - 3:.1f}" y="{ey + dy*7 + 5.5:.1f}">O</text>')
    w = 150
    return (f'<svg class="struct" viewBox="0 0 {w} {h:.0f}" width="{w}" height="{h:.0f}">'
            f'<g stroke="#000" stroke-width="1.3">{"".join(lines)}</g>'
            f'<g font-family="Times New Roman, serif" font-size="16">{"".join(texts)}</g></svg>')


S = {
    "H2CO3": struct("C", 2, [0]),
    "H2SO3": struct("S", 2, [0]),
    "H2SO4": struct("S", 2, [-35, 35]),
    "HNO3": struct("N", 1, [-35, 35]),
    "H3PO4": struct("P", 3, [0]),
    "HCl": '<span class="lin">H – Cl</span>',
    "H2S": '<span class="lin">H – S – H</span>',
}


def key_table(rows):
    head = "<tr><th>nazwa kwasu</th><th>wzór sumaryczny</th><th>wzór strukturalny</th></tr>"
    body = "".join(f"<tr><td>{n}</td><td>{chem(f)}</td><td>{S[f]}</td></tr>" for n, f in rows)
    return f'<table class="acids key">{head}{body}</table>'


def kitem(nr, pkt, html):
    pts = f"{pkt} pkt" if pkt else "w oryginale bez punktacji"
    return (f'<div class="key-item" data-zad="{nr}" data-pkt="{pkt}"><p class="kh">Zad. {nr} '
            f'<span class="pk">({pts})</span></p>{html}</div>')


DISS = '<span class="darr"><span class="over">H<sub>2</sub>O</span>&rarr;</span>'
R = " &rarr; "

KEY_A = [
    kitem(1, 1, "<p><b>b)</b> kwas siarkowy(VI)</p>"),
    kitem(2, 1, "<p><b>b)</b> 3 (reszta PO<sub>4</sub> jest trójwartościowa)</p>"),
    kitem(3, 5, key_table([("kwas węglowy", "H2CO3"), ("kwas siarkowy(IV)", "H2SO3"),
                           ("kwas chlorowodorowy", "HCl"), ("kwas azotowy(V)", "HNO3"),
                           ("kwas fosforowy(V)", "H3PO4")])
          + "<p class='sc'>1 pkt za każdy poprawnie uzupełniony wiersz (wszystkie puste pola w wierszu).</p>"),
    kitem(4, 3, "<ul>"
          "<li><b>Właściwości fizyczne</b> (1 pkt za min. 2): bezbarwna ciecz, o ostrym, duszącym zapachu, "
          "bardzo dobrze rozpuszcza się w wodzie, gęstszy od wody, stężony „dymi” na powietrzu (lotny).</li>"
          "<li><b>Właściwości chemiczne</b> (1 pkt za min. 2): żrący, silny utleniacz, pod wpływem światła "
          "rozkłada się (żółknie, wydziela się brunatny NO<sub>2</sub>) – przechowuje się go w ciemnych butelkach, "
          "z białkiem daje żółte zabarwienie (reakcja ksantoproteinowa), reaguje z większością metali "
          "(także z miedzią), w wodzie dysocjuje: HNO<sub>3</sub> " + DISS + " H<sup>+</sup> + NO<sub>3</sub><sup>–</sup>.</li>"
          "<li><b>Zastosowanie</b> (1 pkt za min. 2): produkcja nawozów sztucznych (saletr), materiałów "
          "wybuchowych, barwników, leków, tworzyw sztucznych; trawienie metali, wytrawianie w jubilerstwie "
          "(woda królewska).</li></ul>"),
    kitem(5, 2, "<p>H<sub>2</sub><u>S</u> – S, II-wartościowa; H<u>Cl</u> – Cl, I-wartościowa; "
          "H<u>NO<sub>3</sub></u> – NO<sub>3</sub>, I-wartościowa; H<sub>2</sub><u>CO<sub>3</sub></u> – CO<sub>3</sub>, II-wartościowa</p>"
          "<p class='sc'>4 poprawne – 2 pkt, 2–3 poprawne – 1 pkt (reszta zaznaczona i wartościowość podana).</p>"),
    kitem(6, 1, "<p><b>c)</b> kwas siarkowodorowy, kwas chlorowodorowy (kwasy beztlenowe)</p>"),
    kitem(7, 6, "<p>Tlenki kwasowe: SO<sub>2</sub>, CO<sub>2</sub>, N<sub>2</sub>O<sub>5</sub>, P<sub>4</sub>O<sub>10</sub> "
          "(MgO, Na<sub>2</sub>O, Li<sub>2</sub>O, CaO – zasadowe; Cr<sub>2</sub>O<sub>3</sub> – amfoteryczny, nie reaguje z wodą).</p>"
          "<p class='eq'>SO<sub>2</sub> + H<sub>2</sub>O" + R + "H<sub>2</sub>SO<sub>3</sub> – kwas siarkowy(IV)</p>"
          "<p class='eq'>CO<sub>2</sub> + H<sub>2</sub>O" + R + "H<sub>2</sub>CO<sub>3</sub> – kwas węglowy</p>"
          "<p class='eq'>N<sub>2</sub>O<sub>5</sub> + H<sub>2</sub>O" + R + "2HNO<sub>3</sub> – kwas azotowy(V)</p>"
          "<p class='eq'>P<sub>4</sub>O<sub>10</sub> + 6H<sub>2</sub>O" + R + "4H<sub>3</sub>PO<sub>4</sub> – kwas fosforowy(V)</p>"
          "<p class='sc'>Proponowana punktacja (oryginał nie podaje rozbicia): 4 × 1 pkt za poprawne, uzgodnione "
          "równanie; 2 pkt za nazwy kwasów (4 nazwy – 2 pkt, 2–3 nazwy – 1 pkt).</p>"),
    kitem(8, 6, "<p class='eq'>a) H<sub>2</sub> + <b>Cl<sub>2</sub></b>" + R + "<b>2</b>HCl</p>"
          "<p class='eq'>b) SO<sub>2</sub> + <b>H<sub>2</sub>O</b>" + R + "H<sub>2</sub>SO<sub>3</sub></p>"
          "<p class='eq'>c) <b>N<sub>2</sub>O<sub>5</sub></b> + H<sub>2</sub>O" + R + "<b>2</b>HNO<sub>3</sub></p>"
          "<p class='eq'>d) H<sub>2</sub>SO<sub>4</sub> " + DISS + " 2H<sup>+</sup> + <b>SO<sub>4</sub><sup>2–</sup></b></p>"
          "<p class='eq'>e) <b>H<sub>2</sub>S</b> " + DISS + " 2H<sup>+</sup> + S<sup>2–</sup></p>"
          "<p class='eq'>f) H<sub>3</sub>PO<sub>4</sub> " + DISS + " <b>3</b>H<sup>+</sup> + <b>PO<sub>4</sub><sup>3–</sup></b></p>"
          "<p class='sc'>1 pkt za każde poprawnie uzupełnione i uzgodnione równanie (w a, c, f konieczne współczynniki).</p>"),
]

KEY_B = [
    kitem(1, 1, "<p><b>c)</b> kwas siarkowy(IV)</p>"),
    kitem(2, 1, "<p><b>b)</b> 2 (reszta CO<sub>3</sub> jest dwuwartościowa)</p>"),
    kitem(3, 5, key_table([("kwas azotowy(V)", "HNO3"), ("kwas węglowy", "H2CO3"),
                           ("kwas siarkowodorowy", "H2S"), ("kwas siarkowy(VI)", "H2SO4"),
                           ("kwas fosforowy(V)", "H3PO4")])
          + "<p class='sc'>1 pkt za każdy poprawnie uzupełniony wiersz (wszystkie puste pola w wierszu).</p>"),
    kitem(4, 2, "<p>H<sub>2</sub><u>CO<sub>3</sub></u> – CO<sub>3</sub>, II-wartościowa; H<u>Cl</u> – Cl, I-wartościowa; "
          "H<u>NO<sub>2</sub></u> – NO<sub>2</sub>, I-wartościowa; H<sub>2</sub><u>SO<sub>3</sub></u> – SO<sub>3</sub>, II-wartościowa</p>"
          "<p class='sc'>4 poprawne – 2 pkt, 2–3 poprawne – 1 pkt.</p>"),
    kitem(5, 1, "<p><b>c)</b> kwas chlorowodorowy, kwas siarkowodorowy (kwasy beztlenowe)</p>"),
    kitem(6, 0, "<p>a) <b>fałsz</b> (kwasy barwią papierek uniwersalny na czerwono); "
          "b) <b>fałsz</b> (kwasy zbudowane są z atomów wodoru i reszty kwasowej); "
          "c) <b>prawda</b>*; d) <b>prawda</b></p>"
          "<p class='sc'>* Odpowiedź zgodna z intencją zadania – zapis dysocjacji według wzoru: "
          "H<sub>2</sub>S → 2H<sup>+</sup> + S<sup>2–</sup>, HNO<sub>2</sub> → H<sup>+</sup> + NO<sub>2</sub><sup>–</sup>. "
          "W rzeczywistości oba kwasy są słabe i dysocjują tylko częściowo (H<sub>2</sub>S słabiej niż HNO<sub>2</sub>), "
          "więc zdanie jest uproszczeniem – warto przyjąć to rozstrzygnięcie z nauczycielem.</p>"),
    kitem(7, 6, "<p class='eq'>a) H<sub>2</sub> + <b>S</b>" + R + "H<sub>2</sub>S</p>"
          "<p class='eq'>b) SO<sub>3</sub> + <b>H<sub>2</sub>O</b>" + R + "H<sub>2</sub>SO<sub>4</sub></p>"
          "<p class='eq'>c) <b>P<sub>4</sub>O<sub>10</sub></b> + <b>6</b>H<sub>2</sub>O" + R + "<b>4</b>H<sub>3</sub>PO<sub>4</sub></p>"
          "<p class='eq'>d) HNO<sub>3</sub> " + DISS + " H<sup>+</sup> + <b>NO<sub>3</sub><sup>–</sup></b></p>"
          "<p class='eq'>e) <b>H<sub>2</sub>SO<sub>3</sub></b> " + DISS + " 2H<sup>+</sup> + SO<sub>3</sub><sup>2–</sup></p>"
          "<p class='eq'>f) H<sub>3</sub>PO<sub>4</sub> " + DISS + " <b>3</b>H<sup>+</sup> + <b>PO<sub>4</sub><sup>3–</sup></b></p>"
          "<p class='sc'>1 pkt za każde poprawnie uzupełnione i uzgodnione równanie. "
          "W c) uznaje się też P<sub>2</sub>O<sub>5</sub> + 3H<sub>2</sub>O → 2H<sub>3</sub>PO<sub>4</sub>.</p>"),
]

ZRODLA = [
    ("Kwas azotowy (Wikipedia)", "https://pl.wikipedia.org/wiki/Kwas_azotowy"),
    ("Kwas siarkowy (Wikipedia)", "https://pl.wikipedia.org/wiki/Kwas_siarkowy"),
    ("Kwas siarkawy (Wikipedia)", "https://pl.wikipedia.org/wiki/Kwas_siarkawy"),
    ("Kwas węglowy (Wikipedia)", "https://pl.wikipedia.org/wiki/Kwas_w%C4%99glowy"),
    ("Kwas fosforowy (Wikipedia)", "https://pl.wikipedia.org/wiki/Kwas_fosforowy"),
    ("Siarkowodór (Wikipedia)", "https://pl.wikipedia.org/wiki/Siarkowod%C3%B3r"),
    ("Kwas azotawy (Wikipedia)", "https://pl.wikipedia.org/wiki/Kwas_azotawy"),
    ("Tlenek chromu(III) (Wikipedia)", "https://pl.wikipedia.org/wiki/Tlenek_chromu(III)"),
]


def key(groups: str = "AB") -> str:
    """Klucz dla podanych grup: "AB" = wspólny, "A"/"B" = osobny klucz jednej grupy
    (żeby przy sprawdzaniu nie pomylić odpowiedzi grupy A z grupą B)."""
    src = "".join(f'<li>{n}: <a href="{u}">{u}</a></li>' for n, u in ZRODLA)
    parts = {"A": ("Grupa A (25 pkt)", KEY_A), "B": ("Grupa B", KEY_B)}
    one = len(groups) == 1
    opis = f"grupa {groups}" if one else "grupy A i B"
    body = (f'<header><h1>Praca klasowa – KWASY · klucz odpowiedzi</h1>'
            + (f'<span class="gr">gr. {groups}</span>' if one else "") + '</header>'
            f'<p class="who">Klucz do czystej kopii pracy klasowej ({opis}). Punktacja zadań – jak w '
            'oryginale; rozbicie punktów w zadaniach otwartych – propozycja.</p>')
    for i, grp in enumerate(groups):
        h, items = parts[grp]
        cls = "key-group page-break" if i else "key-group"
        body += f'<div class="{cls}" data-grupa="{grp}"><h2>{h}</h2>' + "".join(items) + "</div>"
    body += f'<div class="sources"><h2>Źródła</h2><ul>{src}</ul></div>'
    tytul = f"Praca klasowa – KWASY, klucz gr. {groups}" if one else "Praca klasowa – KWASY, klucz"
    return page(tytul, body)


def main():
    for g in "AB":
        (OUT / f"{PREFIX}_grupa_{g}.html").write_text(sheet(g), encoding="utf-8")
        (OUT / f"{PREFIX}_klucz_grupa_{g}.html").write_text(key(g), encoding="utf-8")
    (OUT / f"{PREFIX}_klucz.html").write_text(key(), encoding="utf-8")
    # kontrola: suma punktów grupy A zgodna ze skalą ocen (25 pkt)
    a = sum(int(x) for x in re.findall(r'class="task[^"]*" data-zad="\d+" data-pkt="(\d+)"', sheet("A")))
    ka = sum(int(x) for x in re.findall(r'data-pkt="(\d+)"', "".join(KEY_A)))
    print(f"grupa A: arkusz {a} pkt, klucz {ka} pkt")
    if a != 25 or ka != 25:
        sys.exit("BŁĄD: suma punktów grupy A ≠ 25")


if __name__ == "__main__":
    main()
