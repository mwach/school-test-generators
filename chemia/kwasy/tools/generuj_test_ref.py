#!/usr/bin/env python3
"""Generuje test referencyjny „Kwasy” (test_ref) i jego klucz.

test_ref = dosłowna kopia czystego arkusza ze zdjęć z 2026-12-19
(chemia/kwasy/skany/test_ref_str1.jpeg, test_ref_str2.jpeg - poza repo). Nic nie jest
poprawiane ani dodawane: zostaje pisownia, interpunkcja i zapis punktów z druku
(„Zad.1”, „zad. 6”, „określi”, „wynosi(1p.)”, „( 5p.)”, „prawda/fałsz”), nie ma linijki
na imię i nazwisko. Klucz powtarza układ zadań arkusza i te same strzałki (↔ w dysocjacji).

    python3 chemia/kwasy/tools/generuj_test_ref.py

Wynik: chemia/kwasy/praca_klasowa_kwasy_test_ref.html, ..._test_ref_klucz.html
(PDF przez Chrome headless, patrz WYMAGANIA.md).
"""
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import generuj_prace as g  # noqa: E402

PREFIX = "praca_klasowa_kwasy_test_ref"
B, A, c = g.BLANK, g.ARROW, g.chem
D = '<span class="darr">&harr;</span>'  # strzałka dysocjacji z druku (bez H2O nad strzałką)


def task(nr, label, text, pkt, body=""):
    """label i text dosłownie jak w druku (razem z zapisem punktów)."""
    return (f'<div class="task" data-zad="{nr}" data-pkt="{pkt}">'
            f'<p class="q"><span class="nr">{label}</span> {text}</p>{body}</div>')


# Ten sam wiersz służy arkuszowi (kropki w luce) i kluczowi (odpowiedź pogrubiona),
# więc arkusz i klucz nie mogą się rozjechać.
ROWNANIA = [
    # litera, szablon z {x} w miejscu luki, odpowiedź w luce, pełne równanie uzgodnione
    ("a", f"H<sub>2</sub> + {{x}} {A} {c('H2S')}", "S", None),
    ("b", f"SO<sub>3</sub> + {{x}} {A} {c('H2SO4')}", "H<sub>2</sub>O", None),
    ("c", f"{{x}} + H<sub>2</sub>O {A} {c('H3PO4')}", "P<sub>4</sub>O<sub>10</sub>",
     f"<b>P<sub>4</sub>O<sub>10</sub></b> + <b>6</b>H<sub>2</sub>O {A} <b>4</b>{c('H3PO4')}"),
    ("d", f"{c('HNO3')} {D} H<sup>+</sup> + {{x}}", "NO<sub>3</sub><sup>–</sup>", None),
    ("e", f"{{x}} {D} 2H<sup>+</sup> + SO<sub>3</sub><sup>2-</sup>", c("H2SO3"), None),
    ("f", f"{c('H3PO4')} {D} H<sup>+</sup> + {{x}}", "PO<sub>4</sub><sup>3–</sup>",
     f"{c('H3PO4')} {D} <b>3</b>H<sup>+</sup> + <b>PO<sub>4</sub><sup>3–</sup></b>"),
]

TABELA = [  # (nazwa, wzór sumaryczny, wzór strukturalny) + które pole jest wydrukowane
    ("kwas azotowy(V)", "HNO3", 0),
    ("kwas węglowy", "H2CO3", 1),
    ("kwas siarkowodorowy", "H2S", 2),
    ("kwas siarkowy(VI)", "H2SO4", 1),
    ("kwas fosforowy(V)", "H3PO4", 0),
]

PF = [
    ("Roztwór kwasów barwi papierek uniwersalny na kolor niebieski", "fałsz",
     "kwasy barwią papierek uniwersalny na czerwono"),
    ("Kwasy zbudowane są z kationu metalu i reszty kwasowej", "fałsz",
     "kwasy zbudowane są z atomów wodoru i reszty kwasowej"),
    ("W roztworze wodnym kwasu siarkowodorowego jest dwa razy więcej kationów wodoru "
     "w porównaniu do roztworu wodnego kwasu azotowego(III)", "prawda", "patrz uwaga*"),
    ("Kwas siarkowy(IV) jest kwasem słabym", "prawda", "nietrwały, słaby kwas"),
]

ABC1 = ["kwas siarkowodorowy", "kwas siarkowy(VI)", "kwas siarkowy(IV)"]
ABC2 = ["1", "2", "3", "4"]
ABC5 = ["kwas siarkowy(VI), kwas fosforowy(V)",
        "kwas siarkowodorowy, kwas azotowy(V)",
        "kwas chlorowodorowy, kwas siarkowodorowy"]
ODP = {1: "c", 2: "b", 5: "c"}  # odpowiedzi zadań zamkniętych
T1 = f"Zaznacz prawidłową nazwę kwasu o wzorze sumarycznym {c('H2SO3')} (1p.)"
T2 = "Wartościowość reszty kwasowej kwasu węglowego wynosi(1p.)"
T3 = "Uzupełnij tabelę ( 5p.)"
T4 = ("Zaznacz reszty kwasowe i określi ich wartościowość w kwasach o podanych "
      "wzorach sumarycznych (2p.)")
T5 = "Zaznacz zestaw kwasów, które nie posiadają tlenków kwasowych(1p.)"
T6 = "Zaznacz czy zdanie jest prawdziwe czy fałszywe"
T7 = ("Uzupełnij i uzgodnij stechiometrycznie równania reakcji chemicznych oraz "
      "dysocjacji jonowej(6p.)")
WZORY4 = ["H2CO3", "HCl", "HNO2", "H2SO3"]
STRUKT_DRUK = "H – S – H"


def sheet() -> str:
    head = '<header><h1>Praca klasowa – KWASY</h1><span class="gr">gr. B</span></header>'
    rows = [[n if i == 0 else "", c(f) if i == 1 else "", STRUKT_DRUK if i == 2 else ""]
            for n, f, i in TABELA]
    pf = '<table class="pf">' + "".join(
        f'<tr><td class="l">{l})</td><td>{t}</td><td class="pfc">prawda/fałsz</td></tr>'
        for l, (t, _, _) in zip("abcd", PF)) + "</table>"
    p1 = [
        task(1, "Zad.1", T1, 1, g.abc(ABC1)),
        task(2, "Zad.2", T2, 1, g.abc(ABC2, "row")),
        task(3, "Zad.3", T3, 5, g.table(rows)),
        task(4, "Zad. 4", T4, 2, g.formulas(WZORY4)),
        task(5, "Zad. 5", T5, 1, g.abc(ABC5)),
    ]
    p2 = [
        task(6, "zad. 6", T6, 0, pf),  # w druku bez punktacji i małą literą
        task(7, "Zad. 7", T7, 6, g.eqs([t.format(x=B) for _, t, _, _ in ROWNANIA])),
    ]
    body = head + "".join(p1) + '<div class="page-break"></div>' + "".join(p2)
    return g.page("Praca klasowa – KWASY (test_ref)", body)


def key() -> str:
    def kq(nr, label, text, pkt, html):
        return (f'<div class="key-item" data-zad="{nr}" data-pkt="{pkt}">'
                f'<p class="kq">{label} {text}</p>{html}</div>')

    def kabc(opts, nr):
        return "<p>" + "<b>" + ODP[nr] + ") " + opts["abcd".index(ODP[nr])] + "</b></p>"

    rows = "".join(
        "<tr>" + "".join(
            f"<td>{v if i == j else '<b>' + v + '</b>'}</td>"
            for j, v in enumerate([n, c(f), g.S[f]])) + "</tr>"
        for n, f, i in TABELA)
    tab = ('<table class="acids key"><tr><th>nazwa kwasu</th><th>wzór sumaryczny</th>'
           f'<th>wzór strukturalny</th></tr>{rows}</table>'
           "<p class='sc'>Pogrubione = pola do uzupełnienia. 1 pkt za każdy poprawnie uzupełniony wiersz.</p>")
    reszty = {"H2CO3": ("H<sub>2</sub>", "CO<sub>3</sub>", "II"), "HCl": ("H", "Cl", "I"),
              "HNO2": ("H", "NO<sub>2</sub>", "I"), "H2SO3": ("H<sub>2</sub>", "SO<sub>3</sub>", "II")}
    z4 = "<p>" + "; ".join(f"{reszty[w][0]}<u><b>{reszty[w][1]}</b></u> – reszta {reszty[w][1]}, "
                           f"wartościowość <b>{reszty[w][2]}</b>" for w in WZORY4) + "</p>" \
         "<p class='sc'>4 poprawne – 2 pkt, 2–3 poprawne – 1 pkt (propozycja).</p>"
    z6 = ('<table class="pf">' + "".join(
        f'<tr><td class="l">{l})</td><td>{t}</td><td class="pfc"><b>{o}</b>{"*" if l == "c" else ""}</td></tr>'
        for l, (t, o, _) in zip("abcd", PF)) + "</table>"
        "<p class='sc'>a) " + PF[0][2] + "; b) " + PF[1][2] + "; d) " + PF[3][2] + ".<br>"
        "* c) Odpowiedź zgodna z intencją zadania – ze wzorów: H<sub>2</sub>S ↔ 2H<sup>+</sup> + S<sup>2–</sup>, "
        "HNO<sub>2</sub> ↔ H<sup>+</sup> + NO<sub>2</sub><sup>–</sup>. W rzeczywistości oba kwasy są słabe i "
        "dysocjują tylko częściowo, więc zdanie jest uproszczeniem – warto potwierdzić u nauczyciela.</p>")
    z7 = '<div class="eqs">' + "".join(
        f'<p class="eq"><span class="l">{l})</span> ' + (full or t.format(x=f"<b>{a}</b>")) + "</p>"
        for l, t, a, full in ROWNANIA) + "</div>" \
        "<p class='sc'>1 pkt za każde poprawnie uzupełnione i uzgodnione równanie. Pogrubione = to, co dopisuje uczeń. " \
        "W c) i f) trzeba dopisać współczynniki; w c) uznaje się też " \
        "P<sub>2</sub>O<sub>5</sub> + 3H<sub>2</sub>O → 2H<sub>3</sub>PO<sub>4</sub>.</p>"
    items = [
        kq(1, "Zad.1", T1, 1, kabc(ABC1, 1)),
        kq(2, "Zad.2", T2, 1, kabc(ABC2, 2) + "<p class='sc'>Reszta CO<sub>3</sub> jest dwuwartościowa "
                                              "(kwas H<sub>2</sub>CO<sub>3</sub> ma dwa atomy wodoru).</p>"),
        kq(3, "Zad.3", T3, 5, tab),
        kq(4, "Zad. 4", T4, 2, z4),
        kq(5, "Zad. 5", T5, 1, kabc(ABC5, 5) + "<p class='sc'>To kwasy beztlenowe.</p>"),
        kq(6, "zad. 6", T6, 0, z6),
        kq(7, "Zad. 7", T7, 6, z7),
    ]
    src = "".join(f'<li>{n}: <a href="{u}">{u}</a></li>' for n, u in g.ZRODLA[:-1])
    body = ('<header><h1>Praca klasowa – KWASY · klucz odpowiedzi</h1><span class="gr">gr. B</span></header>'
            '<p class="who">Klucz do testu referencyjnego (test_ref). Zadania w tej samej kolejności i w tym samym '
            'zapisie co na arkuszu; rozbicie punktów w zadaniach otwartych – propozycja.</p>'
            '<div class="key-ref">' + "".join(items) + "</div>"
            f'<div class="sources"><h2>Źródła</h2><ul>{src}</ul></div>')
    return g.page("Praca klasowa – KWASY (test_ref), klucz", body)


def main():
    s, k = sheet(), key()
    (g.OUT / f"{PREFIX}.html").write_text(s, encoding="utf-8")
    (g.OUT / f"{PREFIX}_klucz.html").write_text(k, encoding="utf-8")
    pat = r'data-zad="(\d+)" data-pkt="(\d+)"'
    ps, pk = re.findall(pat, s), re.findall(pat, k)
    if ps != pk or [n for n, _ in ps] != [str(i) for i in range(1, 8)]:
        sys.exit(f"BŁĄD: zadania/punkty arkusza i klucza się różnią: {ps} vs {pk}")
    print(f"test_ref: 7 zadań, {sum(int(p) for _, p in ps)} pkt (zad. 6 bez punktacji) - arkusz i klucz zgodne")


if __name__ == "__main__":
    main()
