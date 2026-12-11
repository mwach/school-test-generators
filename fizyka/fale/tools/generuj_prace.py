#!/usr/bin/env python3
"""Praca klasowa – fale (fizyka, klasa 8): wariant 2.

Generuje arkusz i klucz (HTML) w fizyka/fale/, liczy wyniki z danych (nie ręcznie)
i sprawdza punktację oraz losowość klucza przed renderowaniem PDF.
Uruchom z korzenia repo:  python3 fizyka/fale/tools/generuj_prace.py
"""
from fractions import Fraction as F
from pathlib import Path
import sys

KAT = Path(__file__).resolve().parent.parent
WARIANT = 2


def liczba(x):
    """Liczba po polsku (przecinek), bez zbędnych zer."""
    x = float(x)
    s = f"{x:.4f}".rstrip("0").rstrip(".")
    return s.replace(".", ",")


# ---------- dane obliczeniowe (zadania 4–7) ----------
z4 = dict(lam=F(3, 2), f=4)
z4["v"] = z4["lam"] * z4["f"]
z4["T"] = F(1, z4["f"])

z5 = dict(n=150, t=30, t2=12)
z5["f"] = F(z5["n"], z5["t"])
z5["n2"] = z5["f"] * z5["t2"]

z6 = dict(v1=340, f=400, v2=1500)
z6["l1"] = F(z6["v1"], z6["f"])
z6["l2"] = F(z6["v2"], z6["f"])

z7 = dict(v=24, f1=3, k=2)
z7["l1"] = F(z7["v"], z7["f1"])
z7["l2"] = z7["l1"] / z7["k"]
z7["f2"] = z7["v"] / z7["l2"]

for nazwa, wart in [("z4.v", z4["v"]), ("z4.T", z4["T"]), ("z5.f", z5["f"]), ("z5.n2", z5["n2"]),
                    ("z6.l1", z6["l1"]), ("z6.l2", z6["l2"]), ("z7.l1", z7["l1"]),
                    ("z7.l2", z7["l2"]), ("z7.f2", z7["f2"])]:
    # wyniki dokładne (bez zaokrągleń) – dla klasy 8 bez sporu o cyfry znaczące
    if (wart * 100).denominator != 1:
        sys.exit(f"BŁĄD: wynik {nazwa} = {float(wart)} nie jest dokładny do 0,01")

# ---------- zadanie 1: P/F ----------
PF = [
    ("Jeżeli częstotliwość fali zmaleje dwukrotnie, a jej prędkość się nie zmieni, to długość fali "
     "wzrośnie dwukrotnie.", "P", "λ = v / f – przy stałej prędkości mniejsza częstotliwość daje dłuższą falę."),
    ("Korek unoszący się na wodzie, do którego dotarła fala, przemieszcza się razem z nią w stronę brzegu.",
     "F", "Cząsteczki ośrodka (i korek) drgają wokół swoich położeń; fala przenosi energię, nie materię."),
    ("Okres fali to czas, w którym fala przebywa odległość równą jednej długości fali.",
     "P", "W czasie jednego okresu fala przesuwa się o λ (v = λ / T)."),
    ("Dźwięk o większej częstotliwości odbieramy jako wyższy.",
     "P", "Wysokość dźwięku zależy od częstotliwości drgań."),
    ("Jeżeli okres drgań wynosi 0,5 s, to częstotliwość tych drgań jest równa 0,5 Hz.",
     "F", "f = 1 / T = 1 / 0,5 s = 2 Hz."),
    ("Dźwięk nie może rozchodzić się w ciałach stałych.",
     "F", "Dźwięk rozchodzi się w gazach, cieczach i ciałach stałych (np. w stali szybciej niż w powietrzu)."),
]

# ---------- zadanie 2: wybór jednokrotny ----------
QUIZ = [
    ("Największe wychylenie cząsteczki ośrodka z położenia równowagi podczas rozchodzenia się fali nazywamy:",
     ["długością fali", "amplitudą", "okresem", "częstotliwością"], "b"),
    ("Głośność dźwięku zależy przede wszystkim od:",
     ["częstotliwości drgań", "prędkości dźwięku", "długości fali", "amplitudy drgań"], "d"),
    ("Dźwięk odbity od przeszkody, który słyszymy jako powtórzenie dźwięku wysłanego, to:",
     ["echo", "rezonans", "amplituda", "okres"], "a"),
]

# ---------- zadanie 3: uzupełnianie ----------
LUKI = [
    ("Odległość między dwoma sąsiednimi grzbietami fali to", ".", "długość fali"),
    ("Dźwięki o częstotliwości większej niż 20 000 Hz nazywamy", ".", "ultradźwiękami"),
    ("Fala, w której cząsteczki ośrodka drgają równolegle do kierunku rozchodzenia się fali, to fala",
     ".", "podłużna (dźwięk w powietrzu jest falą podłużną)"),
]

PUNKTY = {1: 6, 2: 3, 3: 3, 4: 3, 5: 3, 6: 4, 7: 4, 8: 2, 9: 2}
SKALA = [("0–11", "0% – 36%", "niedostateczny"), ("12–14", "37% – 49%", "dopuszczający"),
         ("15–20", "50% – 69%", "dostateczny"), ("21–25", "70% – 84%", "dobry"),
         ("26–29", "85% – 99%", "bardzo dobry"), ("30", "100%", "celujący")]

ZRODLA = [
    ("Fala mechaniczna", "https://pl.wikipedia.org/wiki/Fala_mechaniczna"),
    ("Długość fali", "https://pl.wikipedia.org/wiki/D%C5%82ugo%C5%9B%C4%87_fali"),
    ("Dźwięk", "https://pl.wikipedia.org/wiki/D%C5%BAwi%C4%99k"),
    ("Prędkość dźwięku", "https://pl.wikipedia.org/wiki/Pr%C4%99dko%C5%9B%C4%87_d%C5%BAwi%C4%99ku"),
    ("Ultradźwięki", "https://pl.wikipedia.org/wiki/Ultrad%C5%BAwi%C4%99ki"),
    ("Echo (akustyka)", "https://pl.wikipedia.org/wiki/Echo_(akustyka)"),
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
    h = [naglowek(f"Praca klasowa – fale (wariant {WARIANT})")]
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
    h.append(f'<div class="zad"><div class="tresc"><b>Zadanie 4 ({PUNKTY[4]} pkt)</b> Na powierzchni jeziora '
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
             f'{z7["f1"]} Hz, a długość drugiej fali jest dwukrotnie mniejsza od długości pierwszej.</div>'
             '<div class="pod">a) Oblicz długość pierwszej fali. (2 pkt)</div>'
             '<div class="pod">b) Oblicz częstotliwość drugiej fali. (2 pkt)</div><div class="miejsce"></div></div>')

    # zad 8–9
    linie = lambda n: "".join('<div class="linia"></div>' for _ in range(n))
    h.append(f'<div class="zad"><div class="tresc"><b>Zadanie 8 ({PUNKTY[8]} pkt)</b> Fala mechaniczna przechodzi '
             'z jednego ośrodka do drugiego. W drugim ośrodku prędkość rozchodzenia się fali jest dwukrotnie '
             '<b>mniejsza</b> niż w pierwszym.</div>'
             '<div class="pod">a) Wyjaśnij, co stanie się z długością fali po przejściu do drugiego ośrodka. (1 pkt)</div>'
             + linie(2) +
             '<div class="pod" style="margin-top:8px">b) Czy częstotliwość fali ulegnie zmianie? Uzasadnij odpowiedź. (1 pkt)</div>'
             + linie(2) + "</div>")
    h.append(f'<div class="zad" style="margin-top:14px"><div class="tresc"><b>Zadanie 9 ({PUNKTY[9]} pkt)</b> '
             'Odpowiedz na pytania dotyczące dźwięku.</div>'
             '<div class="pod">a) Wybuch na Słońcu można zaobserwować przez teleskop, ale nie da się go usłyszeć '
             'na Ziemi. Wyjaśnij dlaczego. (1 pkt)</div>' + linie(2) +
             '<div class="pod" style="margin-top:8px">b) Wyjaśnij, dlaczego podczas burzy najpierw widzimy '
             'błyskawicę, a dopiero po chwili słyszymy grzmot. (1 pkt)</div>' + linie(3) + "</div>")
    h.append("</body></html>\n")
    return "\n".join(h)


def klucz(wzor, litery):
    w = lambda x: liczba(x)
    wiersze = [
        (1, "A " + PF[0][1] + ", B " + PF[1][1] + ", C " + PF[2][1] + ", D " + PF[3][1] + ", E " + PF[4][1]
         + ", F " + PF[5][1] + "<br><small>" + "<br>".join(f"{l}. {u}" for l, (_, _, u) in zip("ABCDEF", PF))
         + "</small>", "6 × 1"),
        (2, ", ".join(f"{i} – {l}) {op['abcd'.index(l)]}" for i, ((_, op, _), l) in enumerate(zip(QUIZ, litery), 1)),
         "3 × 1"),
        (3, "a) " + LUKI[0][2] + "; b) " + LUKI[1][2] + "; c) " + LUKI[2][2], "3 × 1"),
        (4, f"a) v = λ · f = {w(z4['lam'])} m · {z4['f']} Hz = <b>{w(z4['v'])} m/s</b> "
            "(1 pkt wzór i podstawienie, 1 pkt wynik z jednostką)<br>"
            f"b) T = 1 / f = 1 / {z4['f']} Hz = <b>{w(z4['T'])} s</b>", "2 + 1"),
        (5, f"a) f = n / t = {z5['n']} / {z5['t']} s = <b>{w(z5['f'])} Hz</b> "
            "(1 pkt wzór i podstawienie, 1 pkt wynik z jednostką)<br>"
            f"b) n = f · t = {w(z5['f'])} Hz · {z5['t2']} s = <b>{w(z5['n2'])} drgań</b>", "2 + 1"),
        (6, f"a) λ = v / f = {z6['v1']} m/s / {z6['f']} Hz = <b>{w(z6['l1'])} m</b><br>"
            f"b) λ = {z6['v2']} m/s / {z6['f']} Hz = <b>{w(z6['l2'])} m</b> "
            "(w każdej części: 1 pkt wzór i podstawienie, 1 pkt wynik z jednostką)", "2 + 2"),
        (7, f"a) λ₁ = v / f₁ = {z7['v']} m/s / {z7['f1']} Hz = <b>{w(z7['l1'])} m</b><br>"
            f"b) λ₂ = λ₁ / 2 = {w(z7['l2'])} m (1 pkt); f₂ = v / λ₂ = {z7['v']} m/s / {w(z7['l2'])} m = "
            f"<b>{w(z7['f2'])} Hz</b> (1 pkt)", "2 + 2"),
        (8, "a) Długość fali zmaleje dwukrotnie (λ = v / f, częstotliwość się nie zmienia, a prędkość maleje "
            "dwukrotnie).<br>b) Nie – częstotliwość fali zależy tylko od źródła drgań, a nie od ośrodka "
            "(sama odpowiedź „nie” bez uzasadnienia – 0 pkt).", "1 + 1"),
        (9, "a) Dźwięk jest falą mechaniczną i do rozchodzenia się potrzebuje ośrodka; między Słońcem a Ziemią "
            "jest próżnia (praktycznie brak materii), przez którą dźwięk nie przejdzie – światło (fala "
            "elektromagnetyczna) przechodzi przez próżnię.<br>b) Światło rozchodzi się znacznie szybciej "
            "(ok. 300 000 km/s) niż dźwięk w powietrzu (ok. 340 m/s), więc błysk dociera do nas wcześniej.",
         "1 + 1"),
    ]
    h = [naglowek(f"Praca klasowa – fale (wariant {WARIANT}) – klucz")]
    h.append("<h1>Klucz odpowiedzi – Praca klasowa – fale</h1>")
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
    wzor, litery = kontrola()
    baza = f"praca_klasowa_fale_{WARIANT}"
    (KAT / f"{baza}_arkusz.html").write_text(arkusz(), encoding="utf-8")
    (KAT / f"{baza}_klucz.html").write_text(klucz(wzor, litery), encoding="utf-8")
    print(f"OK: {baza}_arkusz.html, {baza}_klucz.html | P/F {wzor} | quiz {''.join(litery)} | "
          f"suma {sum(PUNKTY.values())} pkt")


if __name__ == "__main__":
    main()
