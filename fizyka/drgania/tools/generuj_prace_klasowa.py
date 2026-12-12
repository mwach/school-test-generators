#!/usr/bin/env python3
"""Praca klasowa – drgania (poprawa/II termin), klasa 8: czysta kopia oryginału nauczyciela + klucz.

Treść 1:1 ze zdjęć (fizyka/drgania/skany/, tylko lokalnie), bez odpowiedzi ucznia i poprawek.
Wyniki w kluczu liczone z danych. Uruchom z korzenia repo:
    python3 fizyka/drgania/tools/generuj_prace_klasowa.py
Pliki trafiają do fizyka/drgania/praca_klasowa/ (potem PDF przez Chrome headless – patrz AGENTS.md).
"""
from decimal import Decimal, ROUND_HALF_UP
from math import pi, sin
from pathlib import Path
import sys

KAT = Path(__file__).resolve().parent.parent / "praca_klasowa"
BAZA = "praca_klasowa_drgania_oryginal"

# ---------- dane oryginału ----------
N4, T4 = 84, 45          # zad. 4: pełne drgania wahadła, czas [s]
A5, N5 = 8, 4            # zad. 5: amplituda [cm], liczba drgań
V7, G = Decimal("0.7"), Decimal("9.8")   # zad. 7
A8, T8 = 4, 2            # zad. 8: wykres – amplituda [cm], okres [s]

PUNKTY = {1: 1, 2: 3, 3: 3, 4: 4, 5: 2, 6: 5, 7: 5, 8: 3}
SKALA = [("0-9", "0% - 36 %", "niedostateczny"), ("10-12", "37% - 49%", "dopuszczający"),
         ("13-17", "50% - 69%", "dostateczny"), ("18-21", "70% - 84%", "dobry"),
         ("22-25", "85% - 99%", "bardzo dobry"), ("26", "100%", "celujący")]

RUCHY = [("drgania struny gitary", True), ("ruch windy w górę", False), ("ruch huśtawki", True),
         ("ruch rowerzysty po prostej", False), ("drgania linijki wychylonej na brzegu stołu", True),
         ("ruch pociągu", False)]

PF = [("W skrajnym położeniu prędkość drgającego ciężarka wynosi zero.", "P", ""),
      ("Częstotliwość 4 Hz oznacza cztery pełne drgania w ciągu minuty.", "F", "4 drgania w ciągu sekundy"),
      ("Jeżeli okres drgań wynosi 5 s, to częstotliwość wynosi 5 Hz.", "F", "f = 1 / 5 s = 0,2 Hz"),
      ("Skrócenie wahadła matematycznego zwiększa okres jego drgań.", "F",
       "okres maleje – T = 2π√(l/g) rośnie z długością wahadła"),
      ("Przy oddalaniu się wahadła od położenia równowagi jego energia potencjalna grawitacji rośnie.", "P",
       "kulka wznosi się")]

ZRODLA = [("Energia mechaniczna", "https://pl.wikipedia.org/wiki/Energia_mechaniczna"),
          ("Ruch drgający", "https://pl.wikipedia.org/wiki/Drgania"),
          ("Położenie równowagi / amplituda", "https://pl.wikipedia.org/wiki/Amplituda"),
          ("Okres (fizyka)", "https://pl.wikipedia.org/wiki/Okres_(fizyka)"),
          ("Herc", "https://pl.wikipedia.org/wiki/Herc"),
          ("Wahadło matematyczne", "https://pl.wikipedia.org/wiki/Wahad%C5%82o_matematyczne")]


def dwie_cyfry(x):
    x = Decimal(x)
    return x.quantize(Decimal(1).scaleb(x.adjusted() - 1), rounding=ROUND_HALF_UP)


def pl(x):
    s = format(Decimal(x).normalize(), "f")
    return s.replace(".", ",")


def wykres():
    """SVG wykresu x(t): x = A·sin(2πt/T), t od 0 do 4,5 s, siatka co 0,1 s i co 0,5 cm."""
    W, H, L, R, TOP, BOT = 640, 330, 55, 15, 12, 45
    pw, ph = W - L - R, H - TOP - BOT
    X = lambda t: L + t / 4.5 * pw
    Y = lambda x: TOP + (4 - x) / 8 * ph
    s = [f'<svg width="{W}" height="{H}" viewBox="0 0 {W} {H}" xmlns="http://www.w3.org/2000/svg" '
         'font-family="Arial, sans-serif" font-size="11">']
    for i in range(46):
        t = i / 10
        s.append(f'<line x1="{X(t):.1f}" y1="{TOP}" x2="{X(t):.1f}" y2="{TOP+ph}" '
                 f'stroke="{"#bbb" if i % 5 == 0 else "#e4e4e4"}" stroke-width="0.7"/>')
    for i in range(17):
        x = -4 + i / 2
        s.append(f'<line x1="{L}" y1="{Y(x):.1f}" x2="{L+pw}" y2="{Y(x):.1f}" '
                 f'stroke="{"#bbb" if i % 2 == 0 else "#e4e4e4"}" stroke-width="0.7"/>')
    s.append(f'<line x1="{L}" y1="{Y(0):.1f}" x2="{L+pw}" y2="{Y(0):.1f}" stroke="#000" stroke-width="1"/>')
    s.append(f'<rect x="{L}" y="{TOP}" width="{pw}" height="{ph}" fill="none" stroke="#000" stroke-width="1"/>')
    for i in range(10):
        t = i / 2
        s.append(f'<text x="{X(t):.1f}" y="{TOP+ph+15}" text-anchor="middle">{pl(Decimal(i) / 2) if i % 2 else str(i // 2) + ",0"}</text>')
    for x in range(-4, 5):
        lab = f"−{-x}" if x < 0 else str(x)
        s.append(f'<text x="{L-8}" y="{Y(x)+4:.1f}" text-anchor="end">{lab}</text>')
    s.append(f'<text x="{L+pw/2}" y="{H-8}" text-anchor="middle">t [s]</text>')
    s.append(f'<text transform="translate(14,{TOP+ph/2}) rotate(-90)" text-anchor="middle">x [cm]</text>')
    pts = " ".join(f"{X(k/200*4.5):.2f},{Y(A8*sin(2*pi*(k/200*4.5)/T8)):.2f}" for k in range(201))
    s.append(f'<polyline points="{pts}" fill="none" stroke="#000" stroke-width="1.6"/>')
    s.append("</svg>")
    return "".join(s)


def naglowek(tytul):
    return (f'<!DOCTYPE html>\n<html lang="pl"><head><meta charset="utf-8"><title>{tytul}</title>\n'
            '<link rel="stylesheet" href="praca_klasowa.css"></head><body>\n')


def arkusz():
    h = [naglowek("Praca klasowa – drgania (poprawa/II termin) – oryginał")]
    h.append('<h1><span class="kl">Klasa 8</span> Praca klasowa – drgania (poprawa/II termin)</h1>')
    h.append('<div class="dane">Imię i nazwisko ........................................ Klasa ........ '
             'Data ..................</div>')
    h.append('<div class="skala"><b>Punktacja:</b><br>' +
             "<br>".join(f"{p} pkt ({pr}) {'- ' if o == 'celujący' else ''}{o}" for p, pr, o in SKALA) + "</div>")
    z = lambda nr, txt: f'<div class="tresc"><b>{nr}.</b> ({PUNKTY[nr]}pkt) {txt}</div>'
    h.append('<div class="zad">' + z(1, "Wyjaśnij, co to jest energia mechaniczna.") +
             '<div class="miejsce male"></div></div>')
    h.append('<div class="zad">' + z(2, "Zaznacz przykłady ruchu drgającego.") + '<div class="opcje">' +
             "".join(f"<div>{l}. {r}</div>" for l, (r, _) in zip("ABCDEF", RUCHY)) + "</div></div>")
    h.append('<div class="zad">' + z(3, "Uzupełnij zdania.") +
             '<div class="pod">a) Położenie, wokół którego odbywają się drgania, to ........................................ .</div>'
             '<div class="pod">b) Jednostką okresu drgań jest ........................ .</div>'
             '<div class="pod">c) Jednostką częstotliwości drgań jest ........................ .</div></div>')
    h.append('<div class="zad">' + z(4, f"Wahadło wykonało {N4} pełne drgania w czasie {T4} s. Oblicz:") +
             '<div class="pod">a) okres drgań,</div><div class="pod">b) częstotliwość drgań.</div>'
             '<div class="uwaga2"><u><b>Wyniki podaj z dokładnością do dwóch cyfr znaczących.</b></u> '
             'Zapisz wzory, podstawienia i jednostki.</div><div class="miejsce"></div></div>')
    h.append('<div class="zad">' + z(5, f"Ciężarek drga z amplitudą {A5} cm. Oblicz:") +
             '<div class="pod">a) Jaką odległość pokonuje podczas jednego pełnego drgania?</div>'
             f'<div class="pod">b) Jaką odległość pokona podczas {N5} pełnych drgań?</div></div>')
    h.append('<div class="przerwa"></div>')
    h.append('<div class="zad">' + z(6, "Zaznacz P (prawda) lub F (fałsz).") + '<table class="pf">' +
             "".join(f'<tr><td class="lit">{l})</td><td>{t}</td><td class="odp">P / F</td></tr>'
                     for l, (t, _, _) in zip("abcde", PF)) + "</table></div>")
    h.append('<div class="zad">' + z(7, f"Gdy kulka wahadła przechodzi przez położenie równowagi, jej prędkość "
             f"jest równa {pl(V7)} m/s. Oblicz, na jaką maksymalną wysokość (ponad położenie równowagi) wzniesie się "
             f"ta kulka. Przyjmij, że przyspieszenie ziemskie ma wartość {pl(G)} m/s². "
             "<u><b>Wynik podaj z dokładnością do dwóch cyfr znaczących. Zapisz wzory, podstawienia i "
             "jednostki.</b></u>") + '<div class="miejsce"></div></div>')
    h.append('<div class="zad">' + z(8, "Na podstawie wykresu położenia ciężarka od czasu odczytaj amplitudę i "
             "okres drgań oraz oblicz częstotliwość.") + f'<div class="wykres">{wykres()}</div>'
             '<div class="pod">Amplituda: ................ &nbsp; Okres: ................ &nbsp; '
             'Częstotliwość: ................</div></div>')
    h.append("</body></html>\n")
    return "\n".join(h)


def klucz():
    t4, f4 = dwie_cyfry(Decimal(T4) / N4), dwie_cyfry(Decimal(N4) / T4)
    d1 = 4 * A5
    h7 = V7 ** 2 / (2 * G)
    f8 = Decimal(1) / T8
    wiersze = [
        (1, "Energia mechaniczna to suma energii kinetycznej i energii potencjalnej ciała.", "1"),
        (2, ", ".join(l for l, (_, ok) in zip("ABCDEF", RUCHY) if ok) +
         " (po 1 pkt za każdy poprawnie zaznaczony przykład)", "3 × 1"),
        (3, "a) położenie równowagi; b) sekunda (s); c) herc (Hz)", "3 × 1"),
        (4, f"a) T = t / n = {T4} s / {N4} ≈ <b>{pl(t4)} s</b><br>b) f = n / t = {N4} / {T4} s ≈ <b>{pl(f4)} Hz</b> "
            "(w każdej części: 1 pkt wzór i podstawienie, 1 pkt wynik z jednostką i dokładnością)", "2 + 2"),
        (5, f"a) s = 4 · A = 4 · {A5} cm = <b>{d1} cm</b><br>b) {N5} · {d1} cm = <b>{N5 * d1} cm</b>", "1 + 1"),
        (6, ", ".join(f"{l}) {o}" + (f" ({u})" if u and o == "F" else "") for l, (_, o, u) in zip("abcde", PF)), "5 × 1"),
        (7, f"Zasada zachowania energii: m·v²/2 = m·g·h (1 pkt) → h = v² / (2g) (1 pkt) = "
            f"({pl(V7)} m/s)² / (2 · {pl(G)} m/s²) (1 pkt) = {pl(V7 ** 2)} / {pl(2 * G)} = "
            f"<b>{pl(dwie_cyfry(h7))} m</b> = {pl(h7 * 100)} cm (1 pkt wynik, 1 pkt jednostka i dokładność; "
            "rozbicie punktów proponowane – oryginał go nie podaje)", "5"),
        (8, f"A = <b>{A8} cm</b>, T = <b>{T8} s</b>, f = 1 / T = <b>{pl(f8)} Hz</b>", "3 × 1"),
    ]
    h = [naglowek("Praca klasowa – drgania (poprawa/II termin) – klucz")]
    h.append("<h1>Klucz odpowiedzi – Praca klasowa – drgania (poprawa/II termin)</h1>")
    h.append('<div class="dane">(oryginał)</div>')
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
    return "\n".join(h)


def main():
    if sum(PUNKTY.values()) != 26 or SKALA[-1][0] != "26":
        sys.exit("BŁĄD: suma punktów / skala ≠ 26")
    KAT.mkdir(exist_ok=True)
    (KAT / f"{BAZA}_arkusz.html").write_text(arkusz(), encoding="utf-8")
    (KAT / f"{BAZA}_klucz.html").write_text(klucz(), encoding="utf-8")
    print(f"OK: {BAZA}_arkusz.html, {BAZA}_klucz.html | suma {sum(PUNKTY.values())} pkt")


if __name__ == "__main__":
    main()
