#!/usr/bin/env python3
"""Generuje „test_ref mix”: ten sam test co test_ref, ale z przemieszaną kolejnością.

Treść merytoryczna jest dokładnie ta z test_ref (dane brane z generuj_test_ref.py) - zmienia
się tylko kolejność: zadań, odpowiedzi a/b/c/d, wierszy tabeli, wzorów, zdań prawda/fałsz
i równań. Tasowanie jest deterministyczne (SEED), a skrypt sam odrzuca układy przewidywalne.
Zapis poleceń ujednolicony („Zad. N … (Xp.)”, „określ”), bo to nowy zestaw, nie kopia druku.

    python3 chemia/kwasy/tools/generuj_test_ref_mix.py

Wynik: chemia/kwasy/praca_klasowa_kwasy_test_ref_mix.html, ..._test_ref_mix_klucz.html
"""
import random
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import generuj_prace as g  # noqa: E402
import generuj_test_ref as r  # noqa: E402

PREFIX = "praca_klasowa_kwasy_test_ref_mix"
ETYKIETA = "wersja M"
SEED = 2026_12_20
c = g.chem

RESZTY = {"H2CO3": ("H<sub>2</sub>", "CO<sub>3</sub>", "II"), "HCl": ("H", "Cl", "I"),
          "HNO2": ("H", "NO<sub>2</sub>", "I"), "H2SO3": ("H<sub>2</sub>", "SO<sub>3</sub>", "II")}

# zadania zamknięte: (id w test_ref, polecenie, opcje, indeks poprawnej w test_ref, układ, komentarz)
ZAMKNIETE = {
    1: (f"Zaznacz prawidłową nazwę kwasu o wzorze sumarycznym {c('H2SO3')}", r.ABC1, 2, "col", ""),
    2: ("Wartościowość reszty kwasowej kwasu węglowego wynosi", r.ABC2, 1, "row",
        "Reszta CO<sub>3</sub> jest dwuwartościowa (kwas H<sub>2</sub>CO<sub>3</sub> ma dwa atomy wodoru)."),
    5: ("Zaznacz zestaw kwasów, które nie posiadają tlenków kwasowych", r.ABC5, 2, "col",
        "To kwasy beztlenowe."),
}
for _nr, (_, _opts, _i, _, _) in ZAMKNIETE.items():  # indeksy muszą zgadzać się z kluczem test_ref
    assert "abcd"[_i] == r.ODP[_nr]


def uklad(rng):
    """Losuje kolejności; zwraca None, jeśli układ jest przewidywalny albo za bliski oryginałowi."""
    zad = [1, 2, 3, 4, 5, 6, 7]
    rng.shuffle(zad)
    if any(z == i + 1 for i, z in enumerate(zad)):  # żadne zadanie na swoim starym miejscu
        return None
    if any(b - a == 1 for a, b in zip(zad, zad[1:])):  # żadna para w starej kolejności obok siebie
        return None
    opcje, litery = {}, []
    for nr, (_, opts, ok, _, _) in ZAMKNIETE.items():
        p = list(range(len(opts)))
        rng.shuffle(p)
        if p == sorted(p) or "abcd"[p.index(ok)] == r.ODP[nr]:  # inna kolejność i inna litera niż w test_ref
            return None
        opcje[nr] = p
        litery.append((zad.index(nr), "abcd"[p.index(ok)]))
    lit = [l for _, l in sorted(litery)]  # litery w kolejności występowania na arkuszu
    if len(set(lit)) < 3 or lit == sorted(lit):  # nie ta sama litera i nie ciąg rosnący
        return None
    pf = list(range(4))
    rng.shuffle(pf)
    odp = [r.PF[i][1] for i in pf]
    if odp[0] == odp[1] or odp[2] == odp[3] or pf == [0, 1, 2, 3]:  # bez bloków PP/FF na brzegach
        return None

    def mieszaj(n):
        p = list(range(n))
        rng.shuffle(p)
        return None if any(i == v for i, v in enumerate(p)) else p  # żaden element na starym miejscu

    tab, wz, rown = mieszaj(5), mieszaj(4), mieszaj(6)
    if not (tab and wz and rown):
        return None
    typy = [i < 3 for i in rown]  # True = reakcja otrzymywania, False = dysocjacja
    if typy[:3] in ([True] * 3, [False] * 3):  # równania przemieszane, nie dwa bloki
        return None
    return {"zad": zad, "opcje": opcje, "pf": pf, "tab": tab, "wz": wz, "rown": rown}


def losuj():
    rng = random.Random(SEED)
    for _ in range(100000):
        u = uklad(rng)
        if u:
            return u
    sys.exit("BŁĄD: nie udało się wylosować układu")


U = losuj()


def budowa(stary):
    """Zwraca (polecenie, pkt, treść arkusza, treść klucza) zadania o numerze z test_ref."""
    if stary in ZAMKNIETE:
        tekst, opts, ok, cls, kom = ZAMKNIETE[stary]
        p = U["opcje"][stary]
        nowe = [opts[i] for i in p]
        lit = "abcd"[p.index(ok)]
        k = f"<p><b>{lit}) {opts[ok]}</b></p>" + (f"<p class='sc'>{kom}</p>" if kom else "")
        return tekst, 1, g.abc(nowe, cls), k
    if stary == 3:
        wiersze = [r.TABELA[i] for i in U["tab"]]
        ark = g.table([[n if i == 0 else "", c(f) if i == 1 else "", r.STRUKT_DRUK if i == 2 else ""]
                       for n, f, i in wiersze])
        rows = "".join("<tr>" + "".join(
            f"<td>{v if i == j else '<b>' + v + '</b>'}</td>"
            for j, v in enumerate([n, c(f), g.S[f]])) + "</tr>" for n, f, i in wiersze)
        k = ('<table class="acids key"><tr><th>nazwa kwasu</th><th>wzór sumaryczny</th>'
             f'<th>wzór strukturalny</th></tr>{rows}</table>'
             "<p class='sc'>Pogrubione = pola do uzupełnienia. 1 pkt za każdy poprawnie uzupełniony wiersz.</p>")
        return "Uzupełnij tabelę", 5, ark, k
    if stary == 4:
        wz = [r.WZORY4[i] for i in U["wz"]]
        k = "<p>" + "; ".join(
            f"{RESZTY[w][0]}<u><b>{RESZTY[w][1]}</b></u> – reszta {RESZTY[w][1]}, "
            f"wartościowość <b>{RESZTY[w][2]}</b>" for w in wz) + "</p>" \
            "<p class='sc'>4 poprawne – 2 pkt, 2–3 poprawne – 1 pkt (propozycja).</p>"
        return ("Zaznacz reszty kwasowe i określ ich wartościowość w kwasach o podanych "
                "wzorach sumarycznych"), 2, g.formulas(wz), k
    if stary == 6:
        zd = [(l, r.PF[i], i) for l, i in zip("abcd", U["pf"])]
        ark = '<table class="pf">' + "".join(
            f'<tr><td class="l">{l})</td><td>{t}</td><td class="pfc">prawda/fałsz</td></tr>'
            for l, (t, _, _), _ in zd) + "</table>"
        k = '<table class="pf">' + "".join(
            f'<tr><td class="l">{l})</td><td>{t}</td><td class="pfc"><b>{o}</b>{"*" if i == 2 else ""}</td></tr>'
            for l, (t, o, _), i in zd) + "</table>"
        k += "<p class='sc'>" + "; ".join(f"{l}) {w}" for l, (_, _, w), i in zd if i != 2) + ".<br>"
        k += ("* Odpowiedź zgodna z intencją zadania – ze wzorów: H<sub>2</sub>S ↔ 2H<sup>+</sup> + S<sup>2–</sup>, "
              "HNO<sub>2</sub> ↔ H<sup>+</sup> + NO<sub>2</sub><sup>–</sup>. W rzeczywistości oba kwasy są słabe i "
              "dysocjują tylko częściowo, więc zdanie jest uproszczeniem – warto potwierdzić u nauczyciela.</p>")
        return "Zaznacz, czy zdanie jest prawdziwe, czy fałszywe", 0, ark, k
    if stary == 7:
        rw = [r.ROWNANIA[i] for i in U["rown"]]
        ark = g.eqs([t.format(x=g.BLANK) for _, t, _, _ in rw])
        k = '<div class="eqs">' + "".join(
            f'<p class="eq"><span class="l">{l})</span> ' + (full or t.format(x=f"<b>{a}</b>")) + "</p>"
            for l, (_, t, a, full) in zip("abcdef", rw)) + "</div>"
        wsp = " i ".join(l + ")" for l, (_, _, _, full) in zip("abcdef", rw) if full)
        fos = next(l for l, (s, *_) in zip("abcdef", rw) if s == "c")
        k += ("<p class='sc'>1 pkt za każde poprawnie uzupełnione i uzgodnione równanie. Pogrubione = to, co "
              f"dopisuje uczeń. W {wsp} trzeba dopisać współczynniki; w {fos}) uznaje się też "
              "P<sub>2</sub>O<sub>5</sub> + 3H<sub>2</sub>O → 2H<sub>3</sub>PO<sub>4</sub>.</p>")
        return ("Uzupełnij i uzgodnij stechiometrycznie równania reakcji chemicznych oraz "
                "dysocjacji jonowej"), 6, ark, k
    raise ValueError(stary)


def dokumenty():
    ark, klucz = [], []
    for nowy, stary in enumerate(U["zad"], 1):
        tekst, pkt, a, k = budowa(stary)
        pol = f"Zad. {nowy} {tekst}" + (f" ({pkt}p.)" if pkt else "")
        ark.append(f'<div class="task" data-zad="{nowy}" data-pkt="{pkt}" data-ref="{stary}">'
                   f'<p class="q">{pol}</p>{a}</div>')
        klucz.append(f'<div class="key-item" data-zad="{nowy}" data-pkt="{pkt}" data-ref="{stary}">'
                     f'<p class="kq">{pol} <span class="pk">[w test_ref: zad. {stary}]</span></p>{k}</div>')
    head = f'<header><h1>Praca klasowa – KWASY</h1><span class="gr">{ETYKIETA}</span></header>'
    s = g.page("Praca klasowa – KWASY (test_ref mix)", head + "".join(ark))
    src = "".join(f'<li>{n}: <a href="{u}">{u}</a></li>' for n, u in g.ZRODLA[:-1])
    kb = (f'<header><h1>Praca klasowa – KWASY · klucz odpowiedzi</h1><span class="gr">{ETYKIETA}</span></header>'
          '<p class="who">Klucz do wersji z przemieszaną kolejnością (ten sam test co test_ref). Zadania w tej samej '
          'kolejności co na arkuszu; rozbicie punktów w zadaniach otwartych – propozycja.</p>'
          '<div class="key-ref">' + "".join(klucz) + "</div>"
          f'<div class="sources"><h2>Źródła</h2><ul>{src}</ul></div>')
    return s, g.page("Praca klasowa – KWASY (test_ref mix), klucz", kb)


def main():
    s, k = dokumenty()
    (g.OUT / f"{PREFIX}.html").write_text(s, encoding="utf-8")
    (g.OUT / f"{PREFIX}_klucz.html").write_text(k, encoding="utf-8")
    pat = r'data-zad="(\d+)" data-pkt="(\d+)" data-ref="(\d+)"'
    ps, pk = re.findall(pat, s), re.findall(pat, k)
    suma = sum(int(p) for _, p, _ in ps)
    if ps != pk or suma != 16 or sorted(x for _, _, x in ps) != list("1234567"):
        sys.exit(f"BŁĄD: arkusz i klucz niezgodne albo zła suma punktów: {ps} vs {pk}")
    lit = {n: "abcd"[U["opcje"][n].index(ZAMKNIETE[n][2])] for n in ZAMKNIETE}
    print("kolejność zadań (numery z test_ref):", U["zad"])
    print("litery zadań zamkniętych (wg test_ref nr):", lit, "| P/F:", [r.PF[i][1] for i in U["pf"]])
    print(f"test_ref mix: 7 zadań, {suma} pkt (P/F bez punktacji) - arkusz i klucz zgodne")


if __name__ == "__main__":
    main()
