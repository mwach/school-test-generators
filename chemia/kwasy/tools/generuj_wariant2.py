#!/usr/bin/env python3
"""Generuje wariant 2 pracy klasowej „Kwasy” (grupy A i B) i klucz odpowiedzi.

Wariant 2 = nowy zestaw do ćwiczeń o układzie 1:1 jak oryginał (te same typy zadań, ta sama
kolejność i punktacja, zadanie w zadanie), ale z innymi kwasami, równaniami i zdaniami.
Korzysta z funkcji pomocniczych generatora kopii oryginału (generuj_prace.py).

    python3 chemia/kwasy/tools/generuj_wariant2.py

Wynik: chemia/kwasy/praca_klasowa_kwasy_wariant2_grupa_A.html, ..._grupa_B.html, ..._klucz.html
"""
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import generuj_prace as g  # noqa: E402

chem, task, abc, table, formulas, eqs = g.chem, g.task, g.abc, g.table, g.formulas, g.eqs
BLANK, ARROW, diss, kitem, key_table, DISS, R = g.BLANK, g.ARROW, g.diss, g.kitem, g.key_table, g.DISS, g.R

PREFIX = "praca_klasowa_kwasy_wariant2"
WARIANT = "wariant 2"

# poprawne litery w zadaniach zamkniętych (kontrola losowości i zgodności arkusz <-> klucz)
ABC = {"A": {1: "c", 2: "a", 6: "b"}, "B": {1: "a", 2: "c", 5: "a"}}
PF_B = "PFFP"  # zad. 6 grupy B


def sheet(group: str) -> str:
    head = (f'<header><h1>Praca klasowa – KWASY</h1><span class="gr">gr. {group} · {WARIANT}</span></header>'
            '<p class="who">Imię i nazwisko: <span class="line"></span> klasa: <span class="line s"></span></p>')
    if group == "A":
        p1 = [
            task(1, f"Zaznacz prawidłową nazwę kwasu o wzorze sumarycznym {chem('HNO3')}", 1,
                 abc(["kwas azotowy(III)", "kwas chlorowodorowy", "kwas azotowy(V)"])),
            task(2, "Wartościowość reszty kwasowej kwasu siarkowego(VI) wynosi", 1,
                 abc(["2", "4", "1", "6"], "row")),
            task(3, "Uzupełnij tabelę", 5, table([
                ["kwas siarkowy(IV)", "", ""],
                ["", chem("H3PO4"), ""],
                ["", "", "H – S – H"],
                ["", chem("H2CO3"), ""],
                ["kwas azotowy(V)", "", ""],
            ])),
            task(4, "Wymień właściwości fizyczne, chemiczne oraz zastosowanie kwasu siarkowego(VI)", 3,
                 '<div class="space tall"></div>'),
            task(5, "Zaznacz reszty kwasowe i określ ich wartościowość w kwasach o podanych "
                    "wzorach sumarycznych", 2, formulas(["H2SO4", "H3PO4", "HNO2", "H2S"])),
        ]
        p2 = [
            task(6, "Zaznacz zestaw kwasów, które nie posiadają tlenków kwasowych", 1, abc([
                "kwas chlorowodorowy, kwas węglowy",
                "kwas chlorowodorowy, kwas siarkowodorowy",
                "kwas siarkowy(IV), kwas siarkowodorowy"])),
            task(7, "Z tlenków o podanych wzorach sumarycznych wybierz tlenki kwasowe. Napisz "
                    "<b>równania reakcji tlenku kwasowego</b> z wodą. <b>Podaj nazwy otrzymanych kwasów</b>", 6,
                 formulas(["K2O", "SO3", "Fe2O3", "N2O5", "BaO", "SO2", "CuO", "CO2", "Al2O3"])
                 + '<div class="space mid"></div>'),
            task(8, "Uzupełnij i uzgodnij stechiometrycznie równania reakcji chemicznych oraz "
                    "dysocjacji jonowej kwasów", 6, eqs([
                f"{BLANK} + Cl<sub>2</sub> {ARROW} HCl",
                f"CO<sub>2</sub> + {BLANK} {ARROW} {chem('H2CO3')}",
                f"{BLANK} + H<sub>2</sub>O {ARROW} {chem('H2SO4')}",
                f"HCl {diss(True)} H<sup>+</sup> + {BLANK}",
                f"{BLANK} {diss(True)} 2H<sup>+</sup> + CO<sub>3</sub><sup>2–</sup>",
                f"{chem('H2SO3')} {diss(True)} H<sup>+</sup> + {BLANK}",
            ])),
            f'<p class="skala">{g.SKALA}</p>',
        ]
    else:
        p1 = [
            task(1, f"Zaznacz prawidłową nazwę kwasu o wzorze sumarycznym {chem('H2S')}", 1,
                 abc(["kwas siarkowodorowy", "kwas siarkowy(IV)", "kwas siarkowy(VI)"])),
            task(2, "Wartościowość reszty kwasowej kwasu fosforowego(V) wynosi", 1,
                 abc(["5", "4", "3", "1"], "row")),
            task(3, "Uzupełnij tabelę", 5, table([
                ["kwas węglowy", "", ""],
                ["", chem("HNO3"), ""],
                ["", "", "H – Cl"],
                ["", chem("H2SO3"), ""],
                ["kwas siarkowy(VI)", "", ""],
            ])),
            task(4, "Zaznacz reszty kwasowe i określ ich wartościowość w kwasach o podanych "
                    "wzorach sumarycznych", 2, formulas(["HNO3", "H2S", "H3PO4", "H2CO3"])),
            task(5, "Zaznacz zestaw kwasów, które nie posiadają tlenków kwasowych", 1, abc([
                "kwas siarkowodorowy, kwas chlorowodorowy",
                "kwas azotowy(V), kwas chlorowodorowy",
                "kwas węglowy, kwas siarkowy(IV)"])),
        ]
        pf = [
            "Roztwór kwasu chlorowodorowego barwi oranż metylowy na kolor czerwony",
            "Kwasy beztlenowe otrzymuje się w reakcji tlenku kwasowego z wodą",
            "W wyniku dysocjacji jonowej jednej cząsteczki kwasu fosforowego(V) powstaje tyle samo "
            "kationów wodoru, co w wyniku dysocjacji jednej cząsteczki kwasu siarkowego(VI)",
            "Kwas węglowy jest kwasem nietrwałym",
        ]
        pf_html = '<table class="pf">' + "".join(
            f'<tr><td class="l">{l})</td><td>{t}</td><td class="pfc">prawda / fałsz</td></tr>'
            for l, t in zip("abcd", pf)) + "</table>"
        p2 = [
            # jak w oryginale grupy B: zad. 6 bez podanej liczby punktów
            task(6, "Zaznacz, czy zdanie jest prawdziwe, czy fałszywe", None, pf_html),
            task(7, "Uzupełnij i uzgodnij stechiometrycznie równania reakcji chemicznych oraz "
                    "dysocjacji jonowej", 6, eqs([
                f"{BLANK} + S {ARROW} {chem('H2S')}",
                f"N<sub>2</sub>O<sub>5</sub> + {BLANK} {ARROW} {chem('HNO3')}",
                f"{BLANK} + H<sub>2</sub>O {ARROW} {chem('H2SO3')}",
                f"{chem('H2S')} {diss(False)} 2H<sup>+</sup> + {BLANK}",
                f"{BLANK} {diss(False)} H<sup>+</sup> + NO<sub>3</sub><sup>–</sup>",
                f"{chem('H2CO3')} {diss(False)} H<sup>+</sup> + {BLANK}",
            ])),
        ]
    body = head + "".join(p1) + '<div class="page-break"></div>' + "".join(p2)
    return g.page(f"Praca klasowa – KWASY, gr. {group}, {WARIANT}", body)


def eq(s):
    return f"<p class='eq'>{s}</p>"


KEY_A = [
    kitem(1, 1, "<p><b>c)</b> kwas azotowy(V)</p>"),
    kitem(2, 1, "<p><b>a)</b> 2 (reszta SO<sub>4</sub> jest dwuwartościowa – w cząsteczce są 2 atomy wodoru)</p>"),
    kitem(3, 5, key_table([("kwas siarkowy(IV)", "H2SO3"), ("kwas fosforowy(V)", "H3PO4"),
                           ("kwas siarkowodorowy", "H2S"), ("kwas węglowy", "H2CO3"),
                           ("kwas azotowy(V)", "HNO3")])
          + "<p class='sc'>1 pkt za każdy poprawnie uzupełniony wiersz (wszystkie puste pola w wierszu).</p>"),
    kitem(4, 3, "<ul>"
          "<li><b>Właściwości fizyczne</b> (1 pkt za min. 2): bezbarwna, oleista ciecz, bez zapachu, "
          "gęstość prawie dwa razy większa od gęstości wody (ok. 1,84 g/cm<sup>3</sup>), higroskopijny "
          "(pochłania parę wodną), miesza się z wodą w każdym stosunku.</li>"
          "<li><b>Właściwości chemiczne</b> (1 pkt za min. 2): żrący, stężony zwęgla substancje organiczne "
          "(cukier, papier, drewno, tkaniny), rozpuszczaniu w wodzie towarzyszy wydzielanie dużej ilości "
          "ciepła (dlatego wlewa się kwas do wody, nigdy odwrotnie), w wodzie dysocjuje: "
          "H<sub>2</sub>SO<sub>4</sub> " + DISS + " 2H<sup>+</sup> + SO<sub>4</sub><sup>2–</sup>.</li>"
          "<li><b>Zastosowanie</b> (1 pkt za min. 2): elektrolit w akumulatorach ołowiowych, produkcja nawozów "
          "sztucznych, materiałów wybuchowych, barwników, włókien sztucznych, środków piorących, leków; "
          "osuszanie gazów.</li></ul>"
          "<p class='sc'>Higroskopijność bywa w podręcznikach wymieniana wśród właściwości fizycznych albo "
          "chemicznych – uznaje się w obu miejscach.</p>"),
    kitem(5, 2, "<p>H<sub>2</sub><u>SO<sub>4</sub></u> – SO<sub>4</sub>, II-wartościowa; "
          "H<sub>3</sub><u>PO<sub>4</sub></u> – PO<sub>4</sub>, III-wartościowa; "
          "H<u>NO<sub>2</sub></u> – NO<sub>2</sub>, I-wartościowa; H<sub>2</sub><u>S</u> – S, II-wartościowa</p>"
          "<p class='sc'>4 poprawne – 2 pkt, 2–3 poprawne – 1 pkt (reszta zaznaczona i wartościowość podana).</p>"),
    kitem(6, 1, "<p><b>b)</b> kwas chlorowodorowy, kwas siarkowodorowy (kwasy beztlenowe)</p>"),
    kitem(7, 6, "<p>Tlenki kwasowe: SO<sub>3</sub>, N<sub>2</sub>O<sub>5</sub>, SO<sub>2</sub>, CO<sub>2</sub> "
          "(K<sub>2</sub>O, BaO – zasadowe, z wodą dają zasady; Fe<sub>2</sub>O<sub>3</sub>, CuO – tlenki metali, "
          "nie reagują z wodą; Al<sub>2</sub>O<sub>3</sub> – amfoteryczny, nie reaguje z wodą).</p>"
          + eq("SO<sub>3</sub> + H<sub>2</sub>O" + R + "H<sub>2</sub>SO<sub>4</sub> – kwas siarkowy(VI)")
          + eq("N<sub>2</sub>O<sub>5</sub> + H<sub>2</sub>O" + R + "2HNO<sub>3</sub> – kwas azotowy(V)")
          + eq("SO<sub>2</sub> + H<sub>2</sub>O" + R + "H<sub>2</sub>SO<sub>3</sub> – kwas siarkowy(IV)")
          + eq("CO<sub>2</sub> + H<sub>2</sub>O" + R + "H<sub>2</sub>CO<sub>3</sub> – kwas węglowy")
          + "<p class='sc'>Proponowana punktacja (jak w kluczu oryginału): 4 × 1 pkt za poprawne, uzgodnione "
          "równanie; 2 pkt za nazwy kwasów (4 nazwy – 2 pkt, 2–3 nazwy – 1 pkt).</p>"),
    kitem(8, 6,
          eq("a) <b>H<sub>2</sub></b> + Cl<sub>2</sub>" + R + "<b>2</b>HCl")
          + eq("b) CO<sub>2</sub> + <b>H<sub>2</sub>O</b>" + R + "H<sub>2</sub>CO<sub>3</sub>")
          + eq("c) <b>SO<sub>3</sub></b> + H<sub>2</sub>O" + R + "H<sub>2</sub>SO<sub>4</sub>")
          + eq("d) HCl " + DISS + " H<sup>+</sup> + <b>Cl<sup>–</sup></b>")
          + eq("e) <b>H<sub>2</sub>CO<sub>3</sub></b> " + DISS + " 2H<sup>+</sup> + CO<sub>3</sub><sup>2–</sup>")
          + eq("f) H<sub>2</sub>SO<sub>3</sub> " + DISS + " <b>2</b>H<sup>+</sup> + <b>SO<sub>3</sub><sup>2–</sup></b>")
          + "<p class='sc'>1 pkt za każde poprawnie uzupełnione i uzgodnione równanie (w a, f konieczne współczynniki).</p>"),
]

KEY_B = [
    kitem(1, 1, "<p><b>a)</b> kwas siarkowodorowy</p>"),
    kitem(2, 1, "<p><b>c)</b> 3 (reszta PO<sub>4</sub> jest trójwartościowa – w cząsteczce są 3 atomy wodoru)</p>"),
    kitem(3, 5, key_table([("kwas węglowy", "H2CO3"), ("kwas azotowy(V)", "HNO3"),
                           ("kwas chlorowodorowy", "HCl"), ("kwas siarkowy(IV)", "H2SO3"),
                           ("kwas siarkowy(VI)", "H2SO4")])
          + "<p class='sc'>1 pkt za każdy poprawnie uzupełniony wiersz (wszystkie puste pola w wierszu).</p>"),
    kitem(4, 2, "<p>H<u>NO<sub>3</sub></u> – NO<sub>3</sub>, I-wartościowa; H<sub>2</sub><u>S</u> – S, II-wartościowa; "
          "H<sub>3</sub><u>PO<sub>4</sub></u> – PO<sub>4</sub>, III-wartościowa; "
          "H<sub>2</sub><u>CO<sub>3</sub></u> – CO<sub>3</sub>, II-wartościowa</p>"
          "<p class='sc'>4 poprawne – 2 pkt, 2–3 poprawne – 1 pkt.</p>"),
    kitem(5, 1, "<p><b>a)</b> kwas siarkowodorowy, kwas chlorowodorowy (kwasy beztlenowe)</p>"),
    kitem(6, 0, "<p>a) <b>prawda</b>; "
          "b) <b>fałsz</b> (tak otrzymuje się kwasy tlenowe; kwasy beztlenowe – przez rozpuszczenie w wodzie "
          "gazowego wodorku: chlorowodoru, siarkowodoru); "
          "c) <b>fałsz</b> (H<sub>3</sub>PO<sub>4</sub> – trzy kationy wodoru, H<sub>2</sub>SO<sub>4</sub> – dwa); "
          "d) <b>prawda</b> (rozkłada się na tlenek węgla(IV) i wodę: "
          "H<sub>2</sub>CO<sub>3</sub> → CO<sub>2</sub> + H<sub>2</sub>O)</p>"),
    kitem(7, 6,
          eq("a) <b>H<sub>2</sub></b> + S" + R + "H<sub>2</sub>S")
          + eq("b) N<sub>2</sub>O<sub>5</sub> + <b>H<sub>2</sub>O</b>" + R + "<b>2</b>HNO<sub>3</sub>")
          + eq("c) <b>SO<sub>2</sub></b> + H<sub>2</sub>O" + R + "H<sub>2</sub>SO<sub>3</sub>")
          + eq("d) H<sub>2</sub>S " + DISS + " 2H<sup>+</sup> + <b>S<sup>2–</sup></b>")
          + eq("e) <b>HNO<sub>3</sub></b> " + DISS + " H<sup>+</sup> + NO<sub>3</sub><sup>–</sup>")
          + eq("f) H<sub>2</sub>CO<sub>3</sub> " + DISS + " <b>2</b>H<sup>+</sup> + <b>CO<sub>3</sub><sup>2–</sup></b>")
          + "<p class='sc'>1 pkt za każde poprawnie uzupełnione i uzgodnione równanie (w b, f konieczne współczynniki).</p>"),
]

ZRODLA = g.ZRODLA + [
    ("Kwas solny (Wikipedia)", "https://pl.wikipedia.org/wiki/Kwas_solny"),
    ("Oranż metylowy (Wikipedia)", "https://pl.wikipedia.org/wiki/Oran%C5%BC_metylowy"),
    ("Tlenek glinu (Wikipedia)", "https://pl.wikipedia.org/wiki/Tlenek_glinu"),
    ("Tlenki kwasowe (Wikipedia)", "https://pl.wikipedia.org/wiki/Tlenki_kwasowe"),
]


def key() -> str:
    src = "".join(f'<li>{n}: <a href="{u}">{u}</a></li>' for n, u in ZRODLA)
    body = (f'<header><h1>Praca klasowa – KWASY · {WARIANT} · klucz odpowiedzi</h1></header>'
            '<p class="who">Klucz do wariantu 2 (grupy A i B) – zestaw o układzie i punktacji oryginału; '
            'rozbicie punktów w zadaniach otwartych – propozycja.</p>'
            '<div class="key-group" data-grupa="A"><h2>Grupa A (25 pkt)</h2>' + "".join(KEY_A) + "</div>"
            '<div class="key-group page-break" data-grupa="B"><h2>Grupa B</h2>' + "".join(KEY_B) + "</div>"
            f'<div class="sources"><h2>Źródła</h2><ul>{src}</ul></div>')
    return g.page(f"Praca klasowa – KWASY, {WARIANT}, klucz", body)


def check():
    err = []
    a = sum(int(x) for x in re.findall(r'class="task[^"]*" data-zad="\d+" data-pkt="(\d+)"', sheet("A")))
    ka = sum(int(x) for x in re.findall(r'data-pkt="(\d+)"', "".join(KEY_A)))
    print(f"grupa A: arkusz {a} pkt, klucz {ka} pkt")
    if a != 25 or ka != 25:
        err.append("suma punktów grupy A ≠ 25")
    # punktacja zadanie w zadanie: arkusz == klucz
    for grp, keyl in (("A", KEY_A), ("B", KEY_B)):
        s = re.findall(r'class="task[^"]*" data-zad="(\d+)" data-pkt="(\d+)"', sheet(grp))
        k = re.findall(r'class="key-item" data-zad="(\d+)" data-pkt="(\d+)"', "".join(keyl))
        if s != k:
            err.append(f"grupa {grp}: punktacja arkusza i klucza różni się: {s} vs {k}")
        # litery z ABC muszą zgadzać się z kluczem
        for nr, lit in ABC[grp].items():
            item = next(x for x in keyl if f'data-zad="{nr}"' in x)
            if f"<b>{lit})</b>" not in item:
                err.append(f"grupa {grp} zad. {nr}: klucz nie wskazuje litery {lit}")
        lits = "".join(ABC[grp][n] for n in sorted(ABC[grp]))
        if len(set(lits)) == 1 or lits == "".join(sorted(lits)):
            err.append(f"grupa {grp}: przewidywalny wzór liter {lits}")
    if len(set(PF_B)) < 2 or PF_B in ("PFPF", "FPFP"):
        err.append("P/F grupy B: przewidywalny wzór")
    pf_key = "".join("P" if w == "prawda" else "F"
                     for w in re.findall(r"[abcd]\) <b>(prawda|fałsz)</b>", KEY_B[5]))
    if pf_key != PF_B:
        err.append(f"P/F grupy B: klucz {pf_key} ≠ {PF_B}")
    if err:
        sys.exit("BŁĄD: " + "; ".join(err))
    print("kontrole OK")


def main():
    check()
    for grp in "AB":
        (g.OUT / f"{PREFIX}_grupa_{grp}.html").write_text(sheet(grp), encoding="utf-8")
    (g.OUT / f"{PREFIX}_klucz.html").write_text(key(), encoding="utf-8")


if __name__ == "__main__":
    main()
