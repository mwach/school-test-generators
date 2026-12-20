#!/usr/bin/env python3
"""Praca klasowa – fale (fizyka, klasa 8): generator wariantów (dane w warianty.py).

Generuje arkusz i klucz (HTML) w fizyka/fale/, liczy wyniki z danych (nie ręcznie)
i sprawdza punktację oraz losowość klucza przed renderowaniem PDF.
Uruchom z korzenia repo:  python3 fizyka/fale/tools/generuj_prace.py [N ...]  (bez N: najnowszy)
"""
from fractions import Fraction as F
from pathlib import Path
import sys

KAT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))
from warianty import WARIANTY  # noqa: E402

KROTNIE = {2: "dwukrotnie", 3: "trzykrotnie", 4: "czterokrotnie", 5: "pięciokrotnie"}
WARIANT = None


def liczba(x):
    """Liczba po polsku (przecinek), bez zbędnych zer."""
    x = float(x)
    s = f"{x:.4f}".rstrip("0").rstrip(".")
    return s.replace(".", ",")


def zaladuj(n):
    """Ustawia dane wariantu n jako zmienne modułu i liczy wyniki z danych."""
    global WARIANT, z4, z5, z6, z7, Z8, PF, QUIZ, LUKI, Z9, ZRODLA, MIEJSCE, NAZWA, OBL
    d = WARIANTY[n]
    WARIANT = n
    OBL = d.get("OBL")  # własne zadania obliczeniowe 4–7 (treść + klucz liczone w warianty.py)
    Z8, PF, QUIZ, LUKI, Z9 = d["Z8"], d["PF"], d["QUIZ"], d["LUKI"], d["Z9"]
    ZRODLA = ZRODLA_WSPOLNE + [z for z in d["ZRODLA"] if z not in ZRODLA_WSPOLNE]
    NAZWA = "oryginał" if n == 0 else f"wariant {n}"
    if OBL:
        return
    z4 = dict(d["z4"]); z4["v"] = z4["lam"] * z4["f"]; z4["T"] = F(1, z4["f"])
    z5 = dict(d["z5"]); z5["f"] = F(z5["n"], z5["t"]); z5["n2"] = z5["f"] * z5["t2"]
    z6 = dict(v1=340, v2=1500, **d["z6"]); z6["l1"] = F(z6["v1"], z6["f"]); z6["l2"] = F(z6["v2"], z6["f"])
    z7 = dict(d["z7"]); z7["l1"] = F(z7["v"], z7["f1"]); z7["l2"] = z7["l1"] / z7["k"]
    z7["f2"] = z7["v"] / z7["l2"]
    MIEJSCE = d.get("z4_miejsce", "jeziora")
    if d.get("przyblizone"):  # wynik zaokrąglany do 2 cyfr znaczących (jak w oryginale), bez kontroli dokładności
        return
    for nazwa, wart in [("z4.v", z4["v"]), ("z4.T", z4["T"]), ("z5.f", z5["f"]), ("z5.n2", z5["n2"]),
                        ("z6.l1", z6["l1"]), ("z6.l2", z6["l2"]), ("z7.l1", z7["l1"]),
                        ("z7.l2", z7["l2"]), ("z7.f2", z7["f2"])]:
        # wyniki dokładne (bez zaokrągleń) – dla klasy 8 bez sporu o cyfry znaczące
        if (wart * 100).denominator != 1:
            sys.exit(f"BŁĄD (wariant {n}): wynik {nazwa} = {float(wart)} nie jest dokładny do 0,01")


PUNKTY = {1: 6, 2: 3, 3: 3, 4: 3, 5: 3, 6: 4, 7: 4, 8: 2, 9: 2}
SKALA = [("0–11", "0% – 36%", "niedostateczny"), ("12–14", "37% – 49%", "dopuszczający"),
         ("15–20", "50% – 69%", "dostateczny"), ("21–25", "70% – 84%", "dobry"),
         ("26–29", "85% – 99%", "bardzo dobry"), ("30", "100%", "celujący")]

ZRODLA_WSPOLNE = [
    ("Fala mechaniczna", "https://pl.wikipedia.org/wiki/Fala_mechaniczna"),
    ("Długość fali", "https://pl.wikipedia.org/wiki/D%C5%82ugo%C5%9B%C4%87_fali"),
    ("Dźwięk", "https://pl.wikipedia.org/wiki/D%C5%BAwi%C4%99k"),
    ("Prędkość dźwięku", "https://pl.wikipedia.org/wiki/Pr%C4%99dko%C5%9B%C4%87_d%C5%BAwi%C4%99ku"),
    ("Amplituda", "https://pl.wikipedia.org/wiki/Amplituda"),
]


# ---------- kontrole ----------
def kontrola():
    bledy = []
    if sum(PUNKTY.values()) != 30:
        bledy.append(f"suma punktów {sum(PUNKTY.values())} ≠ 30")
    if int(SKALA[-1][0]) != sum(PUNKTY.values()):
        bledy.append("skala ocen nie kończy się na sumie punktów")
    wzor = "".join(o for _, o, _ in PF)
    if len(set(wzor)) < 2:
        bledy.append("P/F: same P albo same F")
    if wzor in ("PFPFPF", "FPFPFP"):
        bledy.append("P/F: naprzemienny wzór")
    if any(wzor[i] == wzor[i + 1] == wzor[i + 2] == wzor[i + 3] for i in range(len(wzor) - 3)):
        bledy.append("P/F: seria 4 jednakowych")
    litery = [q[2] for q in QUIZ]
    if len(set(litery)) == 1 or "".join(litery) in ("abc", "bcd"):
        bledy.append(f"quiz: przewidywalny klucz {litery}")
    for tresc, opcje, lit in QUIZ:
        if len(opcje) != 4 or lit not in "abcd":
            bledy.append(f"quiz: zła liczba opcji/litera w „{tresc[:30]}…”")
    if bledy:
        sys.exit("BŁĘDY KONTROLI:\n- " + "\n- ".join(bledy))
    return wzor, litery


# ---------- HTML ----------
def naglowek(tytul):
    return f"""<!DOCTYPE html>
<html lang="pl"><head><meta charset="utf-8"><title>{tytul}</title>
<link rel="stylesheet" href="fale.css"></head><body>
"""


def arkusz():
    h = [naglowek(f"Praca klasowa – fale ({NAZWA})")]
    h.append('<h1><span class="kl">Klasa 8</span> Praca klasowa – fale</h1>')
    h.append('<div class="dane">Imię i nazwisko ........................................ Klasa ........ '
             'Data ..................</div>')
    h.append('<div class="skala"><b>Punktacja:</b><br>' +
             "<br>".join(f"{p} pkt ({pr}) {o}" for p, pr, o in SKALA) + "</div>")

    # zad 1
    h.append(f'<div class="zad"><div class="tresc"><b>Zadanie 1 ({PUNKTY[1]} pkt)</b> Oceń prawdziwość '
             'poniższych zdań. Wpisz P – prawda lub F – fałsz.</div><table class="pf">')
    for lit, (zd, _, _) in zip("ABCDEF", PF):
        h.append(f'<tr><td class="lit">{lit}.</td><td>{zd}</td><td class="odp">.........</td></tr>')
    h.append("</table></div>")

    # zad 2
    h.append(f'<div class="zad"><div class="tresc"><b>Zadanie 2 ({PUNKTY[2]} pkt)</b> '
             'Wybierz jedną poprawną odpowiedź.</div>')
    for i, (tr, op, _) in enumerate(QUIZ, 1):
        h.append(f'<div class="pod"><b>{i}.</b> {tr}</div><div class="opcje">' +
                 "".join(f"<div>{l}) {o}</div>" for l, o in zip("abcd", op)) + "</div>")
    h.append("</div>")

    # zad 3
    h.append(f'<div class="zad"><div class="tresc"><b>Zadanie 3 ({PUNKTY[3]} pkt)</b> '
             'Uzupełnij zdania odpowiednimi wyrazami.</div>')
    for lit, (pocz, kon, _) in zip("abc", LUKI):
        h.append(f'<div class="pod">{lit}) {pocz} ......................................{kon}</div>')
    h.append("</div>")

    # zad 4–7
    h.append('<div class="przerwa"></div>')
    h.append('<div class="uwaga">UWAGA! W zadaniach 4–7 zapisz dane, wzór, podstawienie i wynik z jednostką.</div>')
    if OBL:
        for nr in (4, 5, 6, 7):
            z = OBL[nr]
            if nr == 7:
                h.append('<div class="przerwa"></div>')
            h.append(f'<div class="zad"><div class="tresc"><b>Zadanie {nr} ({PUNKTY[nr]} pkt)</b> {z["tresc"]}</div>'
                     + "".join(f'<div class="pod">{l}) {t} ({p} pkt)</div>' for l, (t, p) in zip("ab", z["pod"]))
                     + f'<div class="miejsce{" duze" if z.get("duze") else ""}"></div></div>')
            if sum(p for _, p in z["pod"]) != PUNKTY[nr]:
                sys.exit(f"BŁĄD: punkty podpunktów zad. {nr} ≠ {PUNKTY[nr]}")
    else:
        h.append(f'<div class="zad"><div class="tresc"><b>Zadanie 4 ({PUNKTY[4]} pkt)</b> Na powierzchni {MIEJSCE} '
                 f'rozchodzi się fala o długości {liczba(z4["lam"])} m i częstotliwości {z4["f"]} Hz.</div>'
                 '<div class="pod">a) Oblicz prędkość rozchodzenia się fali. (2 pkt)</div>'
                 '<div class="pod">b) Oblicz okres tej fali. (1 pkt)</div><div class="miejsce"></div></div>')
        h.append(f'<div class="zad"><div class="tresc"><b>Zadanie 5 ({PUNKTY[5]} pkt)</b> W czasie {z5["t"]} sekund '
                 f'źródło fali wykonało {z5["n"]} pełnych drgań.</div>'
                 '<div class="pod">a) Oblicz częstotliwość drgań. (2 pkt)</div>'
                 f'<div class="pod">b) Podaj, ile pełnych drgań źródło wykona w ciągu {z5["t2"]} sekund. (1 pkt)</div>'
                 '<div class="miejsce"></div></div>')
        h.append(f'<div class="zad"><div class="tresc"><b>Zadanie 6 ({PUNKTY[6]} pkt)</b> Fala dźwiękowa rozchodzi się '
                 f'w powietrzu z prędkością {z6["v1"]} m/s. Jej częstotliwość wynosi {z6["f"]} Hz.</div>'
                 '<div class="pod">a) Oblicz długość tej fali. (2 pkt)</div>'
                 '<div class="pod">b) Oblicz długość fali dźwiękowej o tej samej częstotliwości w wodzie, wiedząc, '
                 f'że prędkość dźwięku w wodzie wynosi {z6["v2"]} m/s. (2 pkt)</div><div class="miejsce duze"></div></div>')
        h.append('<div class="przerwa"></div>')
        h.append(f'<div class="zad"><div class="tresc"><b>Zadanie 7 ({PUNKTY[7]} pkt)</b> Dwie fale mechaniczne '
                 f'rozchodzą się w tym samym ośrodku z prędkością {z7["v"]} m/s. Częstotliwość pierwszej fali wynosi '
                 f'{z7["f1"]} Hz, a długość drugiej fali jest {KROTNIE[z7["k"]]} mniejsza od długości pierwszej.</div>'
                 '<div class="pod">a) Oblicz długość pierwszej fali. (2 pkt)</div>'
                 '<div class="pod">b) Oblicz częstotliwość drugiej fali. (2 pkt)</div><div class="miejsce"></div></div>')

    # zad 8–9
    linie = lambda n: "".join('<div class="linia"></div>' for _ in range(n))
    h.append(f'<div class="zad"><div class="tresc"><b>Zadanie 8 ({PUNKTY[8]} pkt)</b> Fala mechaniczna przechodzi '
             'z jednego ośrodka do drugiego. W drugim ośrodku prędkość rozchodzenia się fali jest '
             f'{KROTNIE[Z8["k"]]} <b>{Z8["kier"]}</b> niż w pierwszym.</div>'
             '<div class="pod">a) Wyjaśnij, co stanie się z długością fali po przejściu do drugiego ośrodka. (1 pkt)</div>'
             + linie(2) +
             '<div class="pod" style="margin-top:8px">b) Czy częstotliwość fali ulegnie zmianie? Uzasadnij odpowiedź. (1 pkt)</div>'
             + linie(2) + "</div>")
    h.append(f'<div class="zad" style="margin-top:14px"><div class="tresc"><b>Zadanie 9 ({PUNKTY[9]} pkt)</b> '
             'Odpowiedz na pytania dotyczące dźwięku.</div>'
             + "".join(f'<div class="pod"{" style=\"margin-top:8px\"" if i else ""}>{l}) {pyt}&nbsp;(1&nbsp;pkt)</div>'
                       + linie(n) for i, (l, (pyt, n, _)) in enumerate(zip("ab", Z9))) + "</div>")
    h.append("</body></html>\n")
    return "\n".join(h)


def wiersze_klucza(litery):
    def w(x):
        if (x * 100).denominator == 1:
            return liczba(x)
        from decimal import Decimal, ROUND_HALF_UP
        d = Decimal(x.numerator) / Decimal(x.denominator)
        q = Decimal(1).scaleb(d.adjusted() - 1)  # 2 cyfry znaczące
        return "≈ " + liczba(d.quantize(q, rounding=ROUND_HALF_UP))
    wiersze = [
        (1, "A " + PF[0][1] + ", B " + PF[1][1] + ", C " + PF[2][1] + ", D " + PF[3][1] + ", E " + PF[4][1]
         + ", F " + PF[5][1] + "<br><small>" + "<br>".join(f"{l}. {u}" for l, (_, _, u) in zip("ABCDEF", PF))
         + "</small>", "6 × 1"),
        (2, ", ".join(f"{i} – {l}) {op['abcd'.index(l)]}" for i, ((_, op, _), l) in enumerate(zip(QUIZ, litery), 1)),
         "3 × 1"),
        (3, "a) " + LUKI[0][2] + "; b) " + LUKI[1][2] + "; c) " + LUKI[2][2], "3 × 1"),
    ]
    if OBL:
        wiersze += [(nr, OBL[nr]["klucz"], OBL[nr]["pkt"]) for nr in (4, 5, 6, 7)]
    else:
        wiersze += obliczeniowe_domyslne(w)
    wiersze += [
        (8, "a) " + Z8["odp_a"] + "<br>b) Nie – częstotliwość fali zależy tylko od źródła drgań, a nie od ośrodka "
            "(sama odpowiedź „nie” bez uzasadnienia – 0 pkt).", "1 + 1"),
        (9, "a) " + Z9[0][2] + "<br>b) " + Z9[1][2], "1 + 1"),
    ]
    return wiersze


def klucz(wzor, litery):
    return klucz_html(wiersze_klucza(litery))


def obliczeniowe_domyslne(w):
    return [
        (4, f"a) v = λ · f = {w(z4['lam'])} m · {z4['f']} Hz = <b>{w(z4['v'])} m/s</b> "
            "(1 pkt wzór i podstawienie, 1 pkt wynik z jednostką)<br>"
            f"b) T = 1 / f = 1 / {z4['f']} Hz = <b>{w(z4['T'])} s</b>", "2 + 1"),
        (5, f"a) f = n / t = {z5['n']} drgań / {z5['t']} s = <b>{w(z5['f'])} Hz</b> "
            "(1 pkt wzór i podstawienie, 1 pkt wynik z jednostką)<br>"
            f"b) n = f · t = {w(z5['f'])} Hz · {z5['t2']} s = <b>{w(z5['n2'])} drgań</b>", "2 + 1"),
        (6, f"a) λ = v / f = {z6['v1']} m/s / {z6['f']} Hz = <b>{w(z6['l1'])} m</b><br>"
            f"b) λ = {z6['v2']} m/s / {z6['f']} Hz = <b>{w(z6['l2'])} m</b> "
            "(w każdej części: 1 pkt wzór i podstawienie, 1 pkt wynik z jednostką)", "2 + 2"),
        (7, f"a) λ₁ = v / f₁ = {z7['v']} m/s / {z7['f1']} Hz = <b>{w(z7['l1'])} m</b><br>"
            f"b) λ₂ = λ₁ / {z7['k']} = {w(z7['l1'])} m / {z7['k']} = {w(z7['l2'])} m (1 pkt); f₂ = v / λ₂ = {z7['v']} m/s / {w(z7['l2'])} m = "
            f"<b>{w(z7['f2'])} Hz</b> (1 pkt)", "2 + 2"),
    ]


def klucz_html(wiersze):
    h = [naglowek(f"Praca klasowa – fale ({NAZWA}) – klucz")]
    h.append("<h1>Klucz odpowiedzi – Praca klasowa – fale</h1>")
    h.append(f'<div class="dane">({NAZWA})</div>')
    h.append('<table class="klucz"><tr><th class="nr">Zad.</th><th>Odpowiedź</th><th class="pkt">Pkt</th></tr>')
    for nr, odp, pkt in wiersze:
        if eval(pkt.replace("×", "*")) != PUNKTY[nr]:
            sys.exit(f"BŁĄD: punkty w kluczu zad. {nr} ({pkt}) ≠ {PUNKTY[nr]}")
        h.append(f'<tr><td class="nr">{nr}</td><td>{odp}</td><td class="pkt">{pkt}</td></tr>')
    h.append("</table>")
    h.append(f'<div class="suma">Razem: {sum(PUNKTY.values())} pkt. Skala: ' +
             "; ".join(f"{p} pkt – {o}" for p, _, o in SKALA) + ".</div>")
    h.append('<div class="zrodla"><b>Źródła (weryfikacja faktów):</b><ul>' +
             "".join(f'<li>{n}: <a href="{u}">{u}</a></li>' for n, u in ZRODLA) + "</ul></div>")
    h.append("</body></html>\n")
    return "\n".join(h).replace("= <b>≈ ", "≈ <b>")


WZORY = [
    ("Okres", "T = 1 / f", "T – okres [s], f – częstotliwość [Hz]"),
    ("Częstotliwość", "f = 1 / T", "f [Hz] = [1/s], T [s]"),
    ("Częstotliwość z liczby drgań", "f = n / t", "n – liczba pełnych drgań [bez jednostki], t – czas [s]"),
    ("Liczba drgań", "n = f · t", "n [bez jednostki], f [Hz], t [s]"),
    ("Okres z liczby drgań", "T = t / n", "T [s], t – czas [s], n [bez jednostki]"),
    ("Czas n drgań", "t = n · T  albo  t = n / f", "t [s], n [bez jednostki], T [s], f [Hz]"),
    ("Prędkość fali", "v = λ · f", "v – prędkość [m/s], λ – długość fali [m], f [Hz]"),
    ("Prędkość fali (przez okres)", "v = λ / T", "v [m/s], λ [m], T [s]"),
    ("Długość fali", "λ = v / f", "λ [m], v [m/s], f [Hz]"),
    ("Długość fali (przez okres)", "λ = v · T", "λ [m], v [m/s], T [s]"),
]
PORADY = [
    "1 Hz = 1/s, czyli jedno drganie w ciągu jednej sekundy. Dlatego m/s : Hz = m oraz m · Hz = m/s.",
    "Przed liczeniem zamień czas na sekundy (1 min = 60 s) i sprawdź, czy długość fali jest w metrach.",
    "Przy przejściu fali do innego ośrodka <b>częstotliwość się nie zmienia</b>, zmieniają się v i λ.",
    "Prędkość dźwięku (podana w zadaniu): w powietrzu 340 m/s, w wodzie 1500 m/s.",
    "Liczba drgań n nie ma jednostki – w odpowiedzi pisz „n drgań”.",
]


def karta(litery):
    """Karta dla ucznia (po rozwiązaniu): wzory z jednostkami + odpowiedzi bez punktacji."""
    import re
    h = [naglowek(f"Fale – karta wzorów i odpowiedzi ({NAZWA})")]
    h.append("<h1>Fale – karta wzorów i odpowiedzi</h1>")
    h.append(f'<div class="dane">({NAZWA}) Sprawdź swoją pracę: najpierw wzory, potem odpowiedzi.</div>')
    h.append("<h2>Wzory i jednostki</h2>")
    h.append('<table class="klucz"><tr><th>Wielkość</th><th>Wzór</th><th>Jednostki</th></tr>')
    for nazwa, wzor, jedn in WZORY:
        h.append(f"<tr><td>{nazwa}</td><td><b>{wzor}</b></td><td>{jedn}</td></tr>")
    h.append("</table>")
    h.append('<ul class="porady">' + "".join(f"<li>{p}</li>" for p in PORADY) + "</ul>")
    h.append('<div class="przerwa"></div><h2>Odpowiedzi do pracy</h2>')
    h.append('<table class="klucz"><tr><th class="nr">Zad.</th><th>Odpowiedź</th></tr>')
    for nr, odp, _ in wiersze_klucza(litery):
        odp = re.sub(r"\s*\([^()]*pkt[^()]*\)", "", odp)
        h.append(f'<tr><td class="nr">{nr}</td><td>{odp}</td></tr>')
    h.append("</table></body></html>\n")
    return "\n".join(h).replace("= <b>≈ ", "≈ <b>")


def main():
    numery = [int(a) for a in sys.argv[1:]] or [max(WARIANTY)]  # 0 = oryginał
    for n in numery:
        zaladuj(n)
        generuj()


def generuj():
    wzor, litery = kontrola()
    baza = "praca_klasowa_fale_oryginal" if WARIANT == 0 else f"praca_klasowa_fale_{WARIANT}"
    (KAT / f"{baza}_arkusz.html").write_text(arkusz(), encoding="utf-8")
    (KAT / f"{baza}_klucz.html").write_text(klucz(wzor, litery), encoding="utf-8")
    (KAT / f"{baza}_karta.html").write_text(karta(litery), encoding="utf-8")
    print(f"OK: {baza}_arkusz.html, {baza}_klucz.html | P/F {wzor} | quiz {''.join(litery)} | "
          f"suma {sum(PUNKTY.values())} pkt")


if __name__ == "__main__":
    main()
