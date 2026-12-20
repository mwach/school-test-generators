"""Dane wariantów pracy klasowej – fale. Klucz słownika = numer wariantu.

z4: λ [m], f [Hz] · z5: n drgań w t [s], ile w t2 [s] · z6: f [Hz] (v powietrze 340, woda 1500)
z7: v [m/s], f1 [Hz], k (ile razy krótsza druga fala) · Z8: k, kierunek zmiany prędkości, odpowiedź a)
PF: (zdanie, P/F, uzasadnienie) · QUIZ: (pytanie, 4 opcje, litera) · LUKI: (początek, koniec, odpowiedź)
Z9: (pytanie, liczba linii, odpowiedź) · ZRODLA: dodatkowe źródła (poza wspólnymi w generatorze)

Zasada: nowe liczby w każdym wariancie, pytania teoretyczne nie powtarzają się i nie podpowiadają
sobie nawzajem w obrębie wariantu (patrz WYMAGANIA.md).
"""
from copy import deepcopy
from fractions import Fraction as F

WIKI = "https://pl.wikipedia.org/wiki/"

WARIANTY = {
    4: dict(
        z4=dict(lam=F(9, 10), f=10), z5=dict(n=108, t=18, t2=7), z6=dict(f=250), z7=dict(v=36, f1=4, k=2),
        Z8=dict(k=3, kier="mniejsza",
                odp_a="Długość fali zmaleje trzykrotnie (λ = v / f, częstotliwość się nie zmienia, a prędkość "
                      "maleje trzykrotnie)."),
        PF=[
            ("Fala mechaniczna może rozchodzić się bez ośrodka.",
             "F", "Fala mechaniczna potrzebuje ośrodka (ciała stałego, cieczy lub gazu); w próżni się nie rozchodzi."),
            ("Fala o długości 2 m i częstotliwości 5 Hz rozchodzi się z prędkością 10 m/s.",
             "P", "v = λ · f = 2 m · 5 Hz = 10 m/s."),
            ("Nietoperze i delfiny wykorzystują ultradźwięki do orientacji w otoczeniu.",
             "P", "Echolokacja – zwierzęta wysyłają ultradźwięki i odbierają ich echo."),
            ("Częstotliwość 50 Hz oznacza 50 pełnych drgań w ciągu minuty.",
             "F", "1 Hz to jedno drganie na sekundę – 50 Hz to 50 drgań w ciągu sekundy."),
            ("Im większa częstotliwość fali, tym krótszy jest jej okres.",
             "P", "T = 1 / f – okres jest odwrotnością częstotliwości."),
            ("Grzbiet fali to miejsce, w którym wychylenie cząsteczek ośrodka w górę jest największe.",
             "P", "Grzbiet – największe wychylenie w górę, dolina – największe wychylenie w dół."),
        ],
        QUIZ=[
            ("Jednostką okresu drgań jest:", ["herc", "metr", "sekunda", "metr na sekundę"], "c"),
            ("Dźwięk rozchodzi się najszybciej w:", ["stali", "powietrzu", "wodzie", "oleju"], "a"),
            ("Dźwięki o częstotliwości mniejszej niż 20 Hz nazywamy:",
             ["ultradźwiękami", "dźwiękami słyszalnymi", "echem", "infradźwiękami"], "d"),
        ],
        LUKI=[
            ("Największe wychylenie cząsteczki ośrodka z położenia równowagi to", ".", "amplituda"),
            ("Fale, w których cząsteczki ośrodka drgają prostopadle do kierunku rozchodzenia się fali, nazywamy "
             "falami", ".", "poprzecznymi"),
            ("Jednostką długości fali w układzie SI jest", ".", "metr (m)"),
        ],
        Z9=[
            ("Wyjaśnij, jak poruszają się cząsteczki powietrza, gdy przechodzi przez nie fala dźwiękowa.", 2,
             "Cząsteczki powietrza drgają wokół swoich położeń równowagi wzdłuż kierunku rozchodzenia się dźwięku "
             "(fala podłużna) – nie przemieszczają się razem z falą; fala przenosi energię, a nie powietrze."),
            ("Wyjaśnij, dlaczego dźwięk gwizdka jest wyższy niż dźwięk dużego bębna.", 3,
             "Źródło dźwięku w gwizdku drga z większą częstotliwością niż membrana bębna, a wysokość dźwięku "
             "zależy od częstotliwości drgań."),
        ],
        ZRODLA=[("Infradźwięki", WIKI + "Infrad%C5%BAwi%C4%99ki"), ("Ultradźwięki", WIKI + "Ultrad%C5%BAwi%C4%99ki"),
                ("Echolokacja", WIKI + "Echolokacja"), ("Fala poprzeczna", WIKI + "Fala_poprzeczna"),
                ("Herc", WIKI + "Herc")],
    ),
    5: dict(
        z4=dict(lam=F(2, 5), f=20), z5=dict(n=175, t=25, t2=8), z6=dict(f=1000), z7=dict(v=40, f1=8, k=4),
        Z8=dict(k=5, kier="większa",
                odp_a="Długość fali wzrośnie pięciokrotnie (λ = v / f, częstotliwość się nie zmienia, a prędkość "
                      "rośnie pięciokrotnie)."),
        PF=[
            ("Fala dźwiękowa w powietrzu jest falą podłużną.",
             "P", "Cząsteczki powietrza drgają wzdłuż kierunku rozchodzenia się dźwięku."),
            ("Jeżeli prędkość fali się nie zmienia, a jej częstotliwość wzrośnie czterokrotnie, to długość fali "
             "wzrośnie czterokrotnie.", "F", "λ = v / f – długość fali zmaleje czterokrotnie."),
            ("Echo powstaje, gdy dźwięk odbije się od przeszkody i powróci do słuchacza.",
             "P", "Echo to odbity dźwięk, który dociera do nas osobno, po dźwięku pierwotnym."),
            ("Fala przenosi energię.",
             "P", "Fala mechaniczna przenosi energię bez przenoszenia materii."),
            ("Częstotliwość fali to liczba pełnych drgań źródła w ciągu jednej minuty.",
             "F", "Częstotliwość to liczba drgań w ciągu jednej sekundy (1 Hz = 1/s)."),
            ("Ultradźwięki wykorzystuje się w medycynie, np. w badaniu USG.",
             "P", "Ultrasonografia (USG) wykorzystuje ultradźwięki."),
        ],
        QUIZ=[
            ("Odległość, na jaką rozchodzi się fala w czasie jednego okresu, to:",
             ["długość fali", "amplituda", "częstotliwość", "wychylenie"], "a"),
            ("Dźwięk wyższy od innego dźwięku ma:",
             ["większą amplitudę", "mniejszą częstotliwość", "większą częstotliwość", "mniejszą prędkość"], "c"),
            ("Człowiek słyszy dźwięki o częstotliwościach w przybliżeniu:",
             ["od 20 Hz do 20 000 Hz", "od 2 Hz do 2000 Hz", "od 200 Hz do 200 000 Hz", "od 0 Hz do 20 Hz"], "a"),
        ],
        LUKI=[
            ("Najwyższy punkt fali na wodzie nazywamy", ", a najniższy – doliną fali.", "grzbietem (fali)"),
            ("Fala, w której cząsteczki ośrodka drgają prostopadle do kierunku jej rozchodzenia się, to fala",
             ".", "poprzeczna"),
            ("Jednostką częstotliwości jest", ".", "herc (Hz)"),
        ],
        Z9=[
            ("Dlaczego astronauci pracujący w przestrzeni kosmicznej poza statkiem nie usłyszeliby wybuchu "
             "pobliskiego satelity?", 2,
             "W przestrzeni kosmicznej jest próżnia, a dźwięk jako fala mechaniczna potrzebuje ośrodka – w próżni "
             "się nie rozchodzi."),
            ("Wyjaśnij, dlaczego stojąc przy torach, słyszymy pociąg głośniej, gdy jest blisko, niż gdy jest daleko.", 3,
             "Im dalej od źródła, tym mniejsza energia fali docierająca do ucha (rozprasza się) i mniejsza "
             "amplituda drgań, a głośność zależy od amplitudy – dlatego dźwięk jest cichszy."),
        ],
        ZRODLA=[("Ultrasonografia", WIKI + "Ultrasonografia"), ("Echo (akustyka)", WIKI + "Echo_(akustyka)"),
                ("Fala podłużna", WIKI + "Fala_pod%C5%82u%C5%BCna"), ("Fala poprzeczna", WIKI + "Fala_poprzeczna"),
                ("Herc", WIKI + "Herc")],
    ),
}


# ---------- oryginał nauczyciela (praca z 24.11.2026, zdjęcia w skany/) – treść 1:1 ----------
WARIANTY[0] = dict(
    z4_miejsce="wody",
    z4=dict(lam=F(4, 5), f=5), z5=dict(n=80, t=20, t2=5), z6=dict(f=680), z7=dict(v=12, f1=4, k=2),
    przyblizone=True,  # 1500 / 680 ≈ 2,2 m
    Z8=dict(k=2, kier="większa",
            odp_a="Długość fali wzrośnie dwukrotnie (λ = v / f, częstotliwość się nie zmienia, a prędkość "
                  "rośnie dwukrotnie)."),
    PF=[
        ("Jeżeli częstotliwość fali wzrośnie dwukrotnie, a jej prędkość pozostanie stała, to długość fali również "
         "wzrośnie dwukrotnie.", "F", "λ = v / f – długość fali zmaleje dwukrotnie."),
        ("Podczas rozchodzenia się fali mechanicznej cząsteczki ośrodka przemieszczają się wraz z falą od źródła "
         "do odbiorcy.", "F", "Cząsteczki drgają wokół swoich położeń równowagi; fala przenosi energię, nie materię."),
        ("Dwie fale rozchodzące się w tym samym ośrodku z jednakową prędkością mogą mieć różne długości.",
         "P", "λ = v / f – przy tej samej prędkości fale o różnych częstotliwościach mają różne długości."),
        ("Zwiększenie amplitudy drgań źródła dźwięku powoduje wzrost częstotliwości wytwarzanego dźwięku.",
         "F", "Większa amplituda daje głośniejszy dźwięk, częstotliwość (wysokość) się nie zmienia."),
        ("Jeżeli okres drgań wynosi 0,25 s, to częstotliwość tych drgań jest równa 4 Hz.",
         "P", "f = 1 / T = 1 / 0,25 s = 4 Hz."),
        ("Podczas przejścia fali z jednego ośrodka do drugiego jej częstotliwość pozostaje stała, natomiast "
         "prędkość i długość fali mogą się zmienić.", "P", "Częstotliwość zależy od źródła; v i λ zależą od ośrodka."),
    ],
    QUIZ=[
        ("Odległość między dwoma sąsiednimi grzbietami fali nazywamy:",
         ["amplitudą", "okresem", "długością fali", "częstotliwością"], "c"),
        ("Wysokość dźwięku zależy przede wszystkim od:",
         ["amplitudy drgań", "częstotliwości drgań", "prędkości dźwięku", "odległości od źródła"], "b"),
        ("Dźwięki o częstotliwości większej niż 20 000 Hz nazywamy:",
         ["infradźwiękami", "ultradźwiękami", "dźwiękami słyszalnymi", "echami"], "b"),
    ],
    LUKI=[
        ("Fala mechaniczna do rozchodzenia się potrzebuje", ".", "ośrodka (substancji: ciała stałego, cieczy lub gazu)"),
        ("Głośność dźwięku zależy przede wszystkim od", " drgań.", "amplitudy"),
        ("Fale dźwiękowe rozchodzące się w powietrzu są falami",
         ", ponieważ cząsteczki powietrza drgają równolegle do kierunku rozchodzenia się fali.", "podłużnymi"),
    ],
    Z9=[
        ("Dlaczego na Księżycu dwie osoby nie mogą porozumiewać się bezpośrednio za pomocą głosu, nawet gdy "
         "znajdują się blisko siebie?", 2,
         "Na Księżycu nie ma powietrza (atmosfery), a dźwięk jako fala mechaniczna nie rozchodzi się w próżni."),
        ("Wyjaśnij, czym różni się wysokość dźwięku od jego głośności.", 3,
         "Wysokość dźwięku zależy od częstotliwości drgań (wyższa częstotliwość – wyższy dźwięk), a głośność – "
         "od amplitudy drgań (większa amplituda – głośniejszy dźwięk)."),
    ],
    ZRODLA=[("Ultradźwięki", WIKI + "Ultrad%C5%BAwi%C4%99ki"), ("Fala podłużna", WIKI + "Fala_pod%C5%82u%C5%BCna"),
            ("Księżyc", WIKI + "Ksi%C4%99%C5%BCyc")],
)


def z_oryginalu(z4, z5, z6, z7, z8_k, kolejnosc_pf, pf_a_k, pf_e_T, quiz_opcje, przyblizone=False):
    """Wariant o treści oryginału: inne liczby, inna kolejność zdań P/F i opcji quizu (klucz liczony z danych)."""
    o = deepcopy(WARIANTY[0])
    o.update(z4=z4, z5=z5, z6=z6, z7=z7, przyblizone=przyblizone)
    s = {2: "dwukrotnie", 3: "trzykrotnie", 4: "czterokrotnie"}[pf_a_k]
    o["PF"][0] = (f"Jeżeli częstotliwość fali wzrośnie {s}, a jej prędkość pozostanie stała, to długość fali "
                  f"również wzrośnie {s}.", "F", f"λ = v / f – długość fali zmaleje {s}.")
    f_e = F(1) / pf_e_T
    pl = lambda x: str(float(x)).rstrip("0").rstrip(".").replace(".", ",")
    o["PF"][4] = (f"Jeżeli okres drgań wynosi {pl(pf_e_T)} s, to częstotliwość tych drgań jest równa {pl(f_e)} Hz.",
                  "P", f"f = 1 / T = 1 / {pl(pf_e_T)} s = {pl(f_e)} Hz.")
    o["PF"] = [o["PF"][i] for i in kolejnosc_pf]
    for qi, opcje in enumerate(quiz_opcje):
        tresc, stare, lit = o["QUIZ"][qi]
        poprawna = stare["abcd".index(lit)]
        assert sorted(opcje) == sorted(stare)
        o["QUIZ"][qi] = (tresc, opcje, "abcd"[opcje.index(poprawna)])
    kier = {2: "dwukrotnie", 3: "trzykrotnie", 4: "czterokrotnie", 5: "pięciokrotnie"}[z8_k]
    o["Z8"] = dict(k=z8_k, kier="większa",
                   odp_a=f"Długość fali wzrośnie {kier} (λ = v / f, częstotliwość się nie zmienia, a prędkość "
                         f"rośnie {kier}).")
    return o


WARIANTY[6] = z_oryginalu(
    z4=dict(lam=F(3, 5), f=4), z5=dict(n=72, t=12, t2=4), z6=dict(f=100), z7=dict(v=15, f1=5, k=2), z8_k=3,
    kolejnosc_pf=[3, 2, 0, 5, 4, 1], pf_a_k=3, pf_e_T=F(1, 2),
    quiz_opcje=[["długością fali", "częstotliwością", "amplitudą", "okresem"],
                ["odległości od źródła", "prędkości dźwięku", "częstotliwości drgań", "amplitudy drgań"],
                ["echami", "ultradźwiękami", "infradźwiękami", "dźwiękami słyszalnymi"]])

WARIANTY[7] = z_oryginalu(
    z4=dict(lam=F(8, 5), f=5), z5=dict(n=135, t=27, t2=9), z6=dict(f=850), z7=dict(v=20, f1=2, k=2), z8_k=4,
    kolejnosc_pf=[5, 0, 1, 4, 3, 2], pf_a_k=4, pf_e_T=F(1, 10), przyblizone=True,  # 1500 / 850 ≈ 1,8 m
    quiz_opcje=[["okresem", "amplitudą", "częstotliwością", "długością fali"],
                ["częstotliwości drgań", "odległości od źródła", "amplitudy drgań", "prędkości dźwięku"],
                ["dźwiękami słyszalnymi", "infradźwiękami", "echami", "ultradźwiękami"]])


# ---------- wariant 8: P/F i zad. 2, 3, 9 jak w oryginale (inna kolejność), zad. 4–7 z inną niewiadomą ----------
def _obl_wariant8():
    pl = lambda x: (str(float(x)).rstrip("0").rstrip(".") if float(x) != int(x) else str(int(x))).replace(".", ",")
    def dokl(*xs):
        for x in xs:
            assert (F(x) * 100).denominator == 1, x
    PS = " (1 pkt wzór i podstawienie, 1 pkt wynik z jednostką)"
    # zad. 4: dane v i T → f, λ
    v4, T4 = F(12, 5), F(1, 2); f4 = 1 / T4; l4 = v4 / f4; dokl(f4, l4)
    # zad. 5: dane f i n → czas t, liczba drgań w minucie
    f5, n5 = 5, 75; t5 = F(n5, f5); n5m = f5 * 60; dokl(t5)
    # zad. 6: dane λ w powietrzu → f, potem λ w wodzie
    l6, v1, v2 = F(17, 20), 340, 1500; f6 = v1 / l6; l6w = v2 / f6; dokl(f6, l6w)
    # zad. 7: dane λ₁ i f₁ → v, druga fala k razy większa częstotliwość → λ₂
    l7, f7, k7 = F(5, 2), 8, 5; v7 = l7 * f7; f72 = f7 * k7; l72 = v7 / f72; dokl(v7, l72)
    return {
        4: dict(tresc=f"Na powierzchni wody rozchodzi się fala z prędkością {pl(v4)} m/s. Okres drgań cząsteczek "
                      f"wody wynosi {pl(T4)} s.",
                pod=[("Oblicz częstotliwość tej fali.", 1), ("Oblicz długość tej fali.", 2)],
                klucz=f"a) f = 1 / T = 1 / {pl(T4)} s = <b>{pl(f4)} Hz</b><br>"
                      f"b) λ = v / f = {pl(v4)} m/s / {pl(f4)} Hz = <b>{pl(l4)} m</b>" + PS
                      + " (dopuszczalne też λ = v · T)", pkt="1 + 2"),
        5: dict(tresc=f"Źródło fali drga z częstotliwością {f5} Hz.",
                pod=[(f"Oblicz, w jakim czasie źródło wykona {n5} pełnych drgań.", 2),
                     ("Podaj, ile pełnych drgań źródło wykona w ciągu jednej minuty.", 1)],
                klucz=f"a) t = n / f = {n5} / {f5} Hz = <b>{pl(t5)} s</b>" + PS
                      + f"<br>b) n = f · t = {f5} Hz · 60 s = <b>{n5m} drgań</b>", pkt="2 + 1"),
        6: dict(tresc=f"Fala dźwiękowa rozchodzi się w powietrzu z prędkością {v1} m/s. Jej długość wynosi "
                      f"{pl(l6)} m.", duze=True,
                pod=[("Oblicz częstotliwość tej fali.", 2),
                     ("Oblicz długość fali dźwiękowej o tej samej częstotliwości w wodzie, wiedząc, że prędkość "
                      f"dźwięku w wodzie wynosi {v2} m/s.", 2)],
                klucz=f"a) f = v / λ = {v1} m/s / {pl(l6)} m = <b>{pl(f6)} Hz</b><br>"
                      f"b) λ = v / f = {v2} m/s / {pl(f6)} Hz = <b>{pl(l6w)} m</b> "
                      "(w każdej części: 1 pkt wzór i podstawienie, 1 pkt wynik z jednostką)", pkt="2 + 2"),
        7: dict(tresc=f"Dwie fale mechaniczne rozchodzą się w tym samym ośrodku z jednakową prędkością. Pierwsza fala "
                      f"ma długość {pl(l7)} m i częstotliwość {f7} Hz, a częstotliwość drugiej fali jest "
                      "pięciokrotnie większa od częstotliwości pierwszej.",
                pod=[("Oblicz prędkość rozchodzenia się fal w tym ośrodku.", 2), ("Oblicz długość drugiej fali.", 2)],
                klucz=f"a) v = λ₁ · f₁ = {pl(l7)} m · {f7} Hz = <b>{pl(v7)} m/s</b>" + PS
                      + f"<br>b) f₂ = 5 · {f7} Hz = {f72} Hz (1 pkt); λ₂ = v / f₂ = {pl(v7)} m/s / {f72} Hz = "
                      f"<b>{pl(l72)} m</b> (1 pkt)", pkt="2 + 2"),
    }


WARIANTY[8] = deepcopy(WARIANTY[0])
_o = WARIANTY[8]
_o.pop("przyblizone"); _o.pop("z4"); _o.pop("z5"); _o.pop("z6"); _o.pop("z7")
_o["OBL"] = _obl_wariant8()
_o["PF"] = [WARIANTY[0]["PF"][i] for i in [2, 0, 5, 3, 1, 4]]  # zdania bez zmian, tylko kolejność
for _qi, _opcje in enumerate([["amplitudą", "długością fali", "okresem", "częstotliwością"],
                              ["amplitudy drgań", "prędkości dźwięku", "odległości od źródła", "częstotliwości drgań"],
                              ["ultradźwiękami", "infradźwiękami", "echami", "dźwiękami słyszalnymi"]]):
    _t, _stare, _l = _o["QUIZ"][_qi]
    assert sorted(_opcje) == sorted(_stare)
    _o["QUIZ"][_qi] = (_t, _opcje, "abcd"[_opcje.index(_stare["abcd".index(_l)])])
_o["Z8"] = dict(k=3, kier="mniejsza",
                odp_a="Długość fali zmaleje trzykrotnie (λ = v / f, częstotliwość się nie zmienia, a prędkość "
                      "maleje trzykrotnie).")


# ---------- wariant 9: treść oryginału, inne liczby, inna kolejność zdań P/F i opcji quizu ----------
WARIANTY[9] = z_oryginalu(
    z4=dict(lam=F(5, 2), f=4), z5=dict(n=96, t=16, t2=7), z6=dict(f=500), z7=dict(v=24, f1=3, k=4), z8_k=5,
    kolejnosc_pf=[1, 4, 2, 0, 5, 3], pf_a_k=4, pf_e_T=F(1, 5),
    quiz_opcje=[["okresem", "amplitudą", "długością fali", "częstotliwością"],
                ["częstotliwości drgań", "prędkości dźwięku", "amplitudy drgań", "odległości od źródła"],
                ["echami", "dźwiękami słyszalnymi", "infradźwiękami", "ultradźwiękami"]])


# ---------- wariant 10: treść oryginału, inne liczby, inna kolejność zdań P/F i opcji quizu ----------
WARIANTY[10] = z_oryginalu(
    z4=dict(lam=F(3), f=2), z5=dict(n=63, t=9, t2=4), z6=dict(f=400), z7=dict(v=30, f1=5, k=3), z8_k=4,
    kolejnosc_pf=[2, 5, 1, 3, 4, 0], pf_a_k=3, pf_e_T=F(1, 20),
    quiz_opcje=[["częstotliwością", "długością fali", "amplitudą", "okresem"],
                ["częstotliwości drgań", "amplitudy drgań", "prędkości dźwięku", "odległości od źródła"],
                ["echami", "infradźwiękami", "ultradźwiękami", "dźwiękami słyszalnymi"]])

# wariant 10: zadania teoretyczne (1, 2, 3, 9) przeformułowane – ten sam sens, inne słowa (nie do wykucia na pamięć)
WARIANTY[10]["PF"] = [
    ("W jednym ośrodku mogą się rozchodzić z tą samą prędkością dwie fale o różnych długościach.",
     "P", "λ = v / f – przy tej samej prędkości fale o różnych częstotliwościach mają różne długości."),
    ("Fala przechodząca z powietrza do wody zachowuje swoją częstotliwość, natomiast jej prędkość i długość "
     "mogą być inne.", "P", "Częstotliwość zależy od źródła; v i λ zależą od ośrodka."),
    ("Cząsteczki wody w fali na jeziorze płyną razem z falą aż do brzegu.",
     "F", "Cząsteczki drgają wokół swoich położeń równowagi; fala przenosi energię, nie materię."),
    ("Gdy źródło dźwięku drga z większą amplitudą, wydaje dźwięk o wyższej częstotliwości.",
     "F", "Większa amplituda daje głośniejszy dźwięk, częstotliwość (wysokość) się nie zmienia."),
    ("Okres drgań 0,05 s odpowiada częstotliwości 20 Hz.", "P", "f = 1 / T = 1 / 0,05 s = 20 Hz."),
    ("Gdy prędkość fali jest stała, a jej częstotliwość wzrasta trzykrotnie, długość fali również rośnie "
     "trzykrotnie.", "F", "λ = v / f – długość fali zmaleje trzykrotnie."),
]
WARIANTY[10]["QUIZ"] = [
    ("Odległość między dwoma kolejnymi grzbietami fali to:",
     ["częstotliwość", "długość fali", "amplituda", "okres"], "b"),
    ("Dźwięk jest tym wyższy, im większa jest jego:",
     ["częstotliwość", "amplituda", "prędkość rozchodzenia się", "odległość od źródła"], "a"),
    ("Fale dźwiękowe o częstotliwości powyżej 20 000 Hz to:",
     ["echa", "infradźwięki", "ultradźwięki", "dźwięki słyszalne"], "c"),
]
WARIANTY[10]["LUKI"] = [
    ("Do rozchodzenia się fali mechanicznej niezbędny jest", ".", "ośrodek (ciało stałe, ciecz lub gaz)"),
    ("O głośności dźwięku decyduje przede wszystkim", " drgań źródła.", "amplituda"),
    ("Dźwięk w powietrzu to fala", ", bo cząsteczki powietrza drgają wzdłuż kierunku rozchodzenia się fali.",
     "podłużna"),
]
WARIANTY[10]["Z9"] = [
    ("Dlaczego dwaj astronauci stojący tuż obok siebie na Księżycu nie mogą rozmawiać bez radia?", 2,
     "Na Księżycu nie ma powietrza (atmosfery), a dźwięk jako fala mechaniczna nie rozchodzi się w próżni."),
    ("Wyjaśnij, od jakich wielkości zależą wysokość i głośność dźwięku.", 3,
     "Wysokość dźwięku zależy od częstotliwości drgań (wyższa częstotliwość – wyższy dźwięk), a głośność – "
     "od amplitudy drgań (większa amplituda – głośniejszy dźwięk)."),
]


# ---------- wariant 11: nowe liczby i inne niewiadome w zad. 4–7, zadania teoretyczne przeformułowane ----------
def _obl_wariant11():
    pl = lambda x: (str(float(x)).rstrip("0").rstrip(".") if float(x) != int(x) else str(int(x))).replace(".", ",")
    def dokl(*xs):
        for x in xs:
            assert (F(x) * 100).denominator == 1, x
    PS = " (1 pkt wzór i podstawienie, 1 pkt wynik z jednostką)"
    # zad. 4: dane v i f → λ, T
    v4, f4 = 18, 4; l4 = F(v4, f4); T4 = F(1, f4); dokl(l4, T4)
    # zad. 5: dane T → f, liczba drgań w 2 minuty (zamiana minut na sekundy)
    T5 = F(2, 5); f5 = 1 / T5; t5 = 120; n5 = f5 * t5; dokl(f5, n5)
    # zad. 6: dane T dźwięku → λ w powietrzu i w wodzie
    T6 = F(8, 1000); v1, v2 = 340, 1500; l6p = v1 * T6; l6w = v2 * T6; dokl(l6p, l6w)
    # zad. 7: dane λ₁, f₁, λ₂ → v, f₂
    l71, f71, l72 = 3, 6, 2; v7 = l71 * f71; f72 = F(v7, l72); dokl(v7, f72)
    return {
        4: dict(tresc=f"Fala rozchodzi się po linie z prędkością {v4} m/s. Częstotliwość tej fali wynosi {f4} Hz.",
                pod=[("Oblicz długość tej fali.", 2), ("Oblicz okres tej fali.", 1)],
                klucz=f"a) λ = v / f = {v4} m/s / {f4} Hz = <b>{pl(l4)} m</b>" + PS
                      + f"<br>b) T = 1 / f = 1 / {f4} Hz = <b>{pl(T4)} s</b>", pkt="2 + 1"),
        5: dict(tresc=f"Okres drgań źródła fali wynosi {pl(T5)} s.",
                pod=[("Oblicz częstotliwość drgań źródła.", 1),
                     ("Oblicz, ile pełnych drgań źródło wykona w ciągu 2 minut.", 2)],
                klucz=f"a) f = 1 / T = 1 / {pl(T5)} s = <b>{pl(f5)} Hz</b><br>"
                      f"b) t = 2 min = {t5} s; n = f · t = {pl(f5)} Hz · {t5} s = <b>{pl(n5)} drgań</b>"
                      " (1 pkt zamiana minut na sekundy i wzór, 1 pkt wynik)", pkt="1 + 2"),
        6: dict(tresc=f"Źródło wytwarza dźwięk o okresie drgań {pl(T6)} s. Prędkość dźwięku w powietrzu wynosi "
                      f"{v1} m/s, a w wodzie {v2} m/s.", duze=True,
                pod=[("Oblicz długość fali tego dźwięku w powietrzu.", 2),
                     ("Oblicz długość fali tego dźwięku w wodzie.", 2)],
                klucz=f"a) λ = v · T = {v1} m/s · {pl(T6)} s = <b>{pl(l6p)} m</b><br>"
                      f"b) λ = v · T = {v2} m/s · {pl(T6)} s = <b>{pl(l6w)} m</b> "
                      "(w każdej części: 1 pkt wzór i podstawienie, 1 pkt wynik z jednostką; "
                      "dopuszczalne też λ = v / f, f = 1 / T = 125 Hz)", pkt="2 + 2"),
        7: dict(tresc=f"Dwie fale mechaniczne rozchodzą się w tym samym ośrodku z jednakową prędkością. Pierwsza fala "
                      f"ma długość {l71} m i częstotliwość {f71} Hz, a druga fala ma długość {l72} m.",
                pod=[("Oblicz prędkość rozchodzenia się fal w tym ośrodku.", 2),
                     ("Oblicz częstotliwość drugiej fali.", 2)],
                klucz=f"a) v = λ₁ · f₁ = {l71} m · {f71} Hz = <b>{pl(v7)} m/s</b>" + PS
                      + f"<br>b) f₂ = v / λ₂ = {pl(v7)} m/s / {l72} m = <b>{pl(f72)} Hz</b>" + PS, pkt="2 + 2"),
    }


WARIANTY[11] = deepcopy(WARIANTY[0])
_o = WARIANTY[11]
for _k in ("przyblizone", "z4", "z5", "z6", "z7"):
    _o.pop(_k)
_o["OBL"] = _obl_wariant11()
_o["Z8"] = dict(k=2, kier="mniejsza",
                odp_a="Długość fali zmaleje dwukrotnie (λ = v / f, częstotliwość się nie zmienia, a prędkość "
                      "maleje dwukrotnie).")
_o["PF"] = [
    ("Źródło o częstotliwości 10 Hz wykonuje jedno pełne drganie w czasie 0,1 s.",
     "P", "T = 1 / f = 1 / 10 Hz = 0,1 s."),
    ("Im głośniejszy dźwięk, tym większa jest jego częstotliwość.",
     "F", "Głośność zależy od amplitudy; częstotliwość (wysokość) może się nie zmieniać."),
    ("Dźwięk wysłany przez głośnik w powietrzu ma po przejściu do wody tę samą częstotliwość, ale inną długość fali.",
     "P", "Częstotliwość zależy od źródła; v i λ zależą od ośrodka."),
    ("Jeżeli dwie fale w tym samym ośrodku mają różne częstotliwości, to mają też różne długości.",
     "P", "λ = v / f – przy tej samej prędkości różne f dają różne λ."),
    ("Dwukrotne zmniejszenie częstotliwości fali przy stałej prędkości powoduje dwukrotne zmniejszenie jej długości.",
     "F", "λ = v / f – długość fali wzrośnie dwukrotnie."),
    ("Fala na wodzie przenosi cząsteczki wody od źródła aż do brzegu.",
     "F", "Cząsteczki drgają wokół swoich położeń równowagi; fala przenosi energię, nie materię."),
]
_o["QUIZ"] = [
    ("Czas jednego pełnego drgania to:", ["częstotliwość", "długość fali", "amplituda", "okres"], "d"),
    ("Głośność dźwięku zależy przede wszystkim od jego:",
     ["częstotliwości", "amplitudy", "prędkości", "długości fali"], "b"),
    ("Dźwięki o częstotliwości poniżej 20 Hz to:",
     ["ultradźwięki", "echa", "infradźwięki", "dźwięki słyszalne"], "c"),
]
_o["LUKI"] = [
    ("Fala, w której drgania są równoległe do kierunku jej rozchodzenia się, to fala", ".", "podłużna"),
    ("Liczbę pełnych drgań wykonanych w ciągu jednej sekundy nazywamy", ".", "częstotliwością"),
    ("Odległość, na jaką fala rozchodzi się w czasie jednego okresu, to", ".", "długość fali"),
]
_o["Z9"] = [
    ("Dlaczego w przestrzeni kosmicznej nie słychać odgłosu wybuchu, choć jego błysk jest widoczny?", 2,
     "W przestrzeni kosmicznej jest próżnia, a dźwięk jako fala mechaniczna potrzebuje ośrodka – w próżni się "
     "nie rozchodzi."),
    ("Opisz, jak zmieni się dźwięk struny, gdy zwiększymy amplitudę jej drgań, a jak – gdy zwiększymy "
     "częstotliwość jej drgań.", 3,
     "Większa amplituda – dźwięk głośniejszy (wysokość bez zmian); większa częstotliwość – dźwięk wyższy "
     "(głośność bez zmian)."),
]


# ---------- warianty 12–14 (2026-12-14): jak wariant 11 – nowe liczby, inne niewiadome, teoria innymi słowami ----------
def _pl(x):
    return (str(float(x)).rstrip("0").rstrip(".") if float(x) != int(x) else str(int(x))).replace(".", ",")


def _dokl(*xs):
    for x in xs:
        assert (F(x) * 100).denominator == 1, x


_PS = " (1 pkt wzór i podstawienie, 1 pkt wynik z jednostką)"
_PS2 = " (w każdej części: 1 pkt wzór i podstawienie, 1 pkt wynik z jednostką)"
_DWIE = "Dwie fale mechaniczne rozchodzą się w tym samym ośrodku z jednakową prędkością. "
_KR = {2: "dwukrotnie", 3: "trzykrotnie", 4: "czterokrotnie", 5: "pięciokrotnie"}


def _wariant_obl(obl, z8_k, z8_kier, **teoria):
    o = dict(OBL=obl, **teoria)
    a, b = ("wzrośnie", "rośnie") if z8_kier == "większa" else ("zmaleje", "maleje")
    o["Z8"] = dict(k=z8_k, kier=z8_kier,
                   odp_a=f"Długość fali {a} {_KR[z8_k]} (λ = v / f, częstotliwość się nie zmienia, a prędkość "
                         f"{b} {_KR[z8_k]}).")
    return o


def _obl_wariant12():
    # zad. 4: dane λ i T → v, f
    l4, T4 = F(7, 5), F(1, 5); v4 = l4 / T4; f4 = 1 / T4; _dokl(v4, f4)
    # zad. 5: dane n w 1 minucie → f (min → s), czas n2 drgań
    n5, t5, n52 = 180, 60, 45; f5 = F(n5, t5); t52 = n52 / f5; _dokl(f5, t52)
    # zad. 6: dane λ w wodzie → f, λ w powietrzu
    l6w, v1, v2 = F(3, 4), 340, 1500; f6 = v2 / l6w; l6p = v1 / f6; _dokl(f6, l6p)
    # zad. 7: dane λ₁, T₁, f₂ → v, λ₂
    l71, T71, f72 = 4, F(1, 2), 4; v7 = l71 / T71; l72 = v7 / f72; _dokl(v7, l72)
    return {
        4: dict(tresc=f"Po powierzchni stawu rozchodzi się fala o długości {_pl(l4)} m. Okres drgań cząsteczek wody "
                      f"wynosi {_pl(T4)} s.",
                pod=[("Oblicz prędkość rozchodzenia się tej fali.", 2), ("Oblicz częstotliwość tej fali.", 1)],
                klucz=f"a) v = λ / T = {_pl(l4)} m / {_pl(T4)} s = <b>{_pl(v4)} m/s</b>" + _PS
                      + f"<br>b) f = 1 / T = 1 / {_pl(T4)} s = <b>{_pl(f4)} Hz</b>", pkt="2 + 1"),
        5: dict(tresc=f"W ciągu 1 minuty źródło fali wykonało {n5} pełnych drgań.",
                pod=[("Oblicz częstotliwość drgań źródła.", 2),
                     (f"Oblicz, w jakim czasie źródło wykona {n52} pełnych drgań.", 1)],
                klucz=f"a) t = 1 min = {t5} s; f = n / t = {n5} drgań / {t5} s = <b>{_pl(f5)} Hz</b>"
                      " (1 pkt zamiana minut na sekundy i wzór, 1 pkt wynik z jednostką)"
                      f"<br>b) t = n / f = {n52} drgań / {_pl(f5)} Hz = <b>{_pl(t52)} s</b>", pkt="2 + 1"),
        6: dict(tresc=f"Fala dźwiękowa rozchodzi się w wodzie z prędkością {v2} m/s. Jej długość wynosi {_pl(l6w)} m.",
                duze=True,
                pod=[("Oblicz częstotliwość tej fali.", 2),
                     ("Oblicz długość fali dźwiękowej o tej samej częstotliwości w powietrzu, wiedząc, że prędkość "
                      f"dźwięku w powietrzu wynosi {v1} m/s.", 2)],
                klucz=f"a) f = v / λ = {v2} m/s / {_pl(l6w)} m = <b>{_pl(f6)} Hz</b><br>"
                      f"b) λ = v / f = {v1} m/s / {_pl(f6)} Hz = <b>{_pl(l6p)} m</b>" + _PS2, pkt="2 + 2"),
        7: dict(tresc=_DWIE + f"Pierwsza fala ma długość {l71} m i okres {_pl(T71)} s, a częstotliwość drugiej fali "
                              f"wynosi {f72} Hz.",
                pod=[("Oblicz prędkość rozchodzenia się fal w tym ośrodku.", 2), ("Oblicz długość drugiej fali.", 2)],
                klucz=f"a) v = λ₁ / T₁ = {l71} m / {_pl(T71)} s = <b>{_pl(v7)} m/s</b>" + _PS
                      + f"<br>b) λ₂ = v / f₂ = {_pl(v7)} m/s / {f72} Hz = <b>{_pl(l72)} m</b>" + _PS, pkt="2 + 2"),
    }


WARIANTY[12] = _wariant_obl(
    _obl_wariant12(), 4, "mniejsza",
    PF=[
        ("Korek pływający na jeziorze jest przenoszony przez falę aż do brzegu.",
         "F", "Korek (tak jak cząsteczki wody) drga wokół położenia równowagi; fala przenosi energię, nie materię."),
        ("Źródło o częstotliwości 2 Hz wykonuje jedno pełne drganie w czasie 0,5 s.",
         "P", "T = 1 / f = 1 / 2 Hz = 0,5 s."),
        ("Dwie fale biegnące w tym samym ośrodku z tą samą prędkością muszą mieć jednakowe częstotliwości.",
         "F", "Częstotliwość zależy od źródła; przy tej samej prędkości fale o różnych f mają różne długości (λ = v / f)."),
        ("Amplituda to odległość między grzbietem a doliną fali.",
         "F", "Amplituda to największe wychylenie z położenia równowagi (połowa różnicy wysokości grzbietu i doliny)."),
        ("Jeżeli prędkość fali się nie zmienia, to trzykrotne zmniejszenie jej częstotliwości powoduje trzykrotne "
         "zwiększenie długości fali.", "P", "λ = v / f – mniejsza częstotliwość to dłuższa fala."),
        ("Dźwięk rozchodzi się w stali szybciej niż w powietrzu.",
         "P", "W powietrzu ok. 340 m/s, w stali ok. 5000–6000 m/s."),
    ],
    QUIZ=[
        ("Długość fali to odległość między:",
         ["źródłem fali a odbiorcą", "grzbietem a sąsiednią doliną", "położeniem równowagi a grzbietem",
          "dwoma sąsiednimi grzbietami"], "d"),
        ("Dźwięk o częstotliwości 30 000 Hz jest dla człowieka niesłyszalny. Taki dźwięk to:",
         ["ultradźwięk", "infradźwięk", "echo", "szum"], "a"),
        ("Echo powstaje, gdy dźwięk:",
         ["zostaje pochłonięty przez przeszkodę", "przechodzi z powietrza do wody",
          "odbija się od przeszkody i wraca do słuchacza", "zwiększa swoją częstotliwość"], "c"),
    ],
    LUKI=[
        ("Fale, w których cząsteczki ośrodka drgają prostopadle do kierunku rozchodzenia się fali, to fale",
         ".", "poprzeczne"),
        ("Fala mechaniczna nie przenosi materii, lecz", ".", "energię"),
        ("Jednostką częstotliwości jest", ".", "herc (Hz)"),
    ],
    Z9=[
        ("Pod szklanym kloszem dzwoni budzik. Po wypompowaniu powietrza spod klosza dzwonek przestaje być słyszalny. "
         "Wyjaśnij dlaczego.", 2,
         "Po wypompowaniu powietrza pod kloszem jest (prawie) próżnia, a dźwięk jako fala mechaniczna potrzebuje "
         "ośrodka – w próżni się nie rozchodzi."),
        ("Dwa dźwięki mają tę samą częstotliwość, ale różne amplitudy. Wyjaśnij, którą cechą różnią się one dla "
         "słuchacza, a którą mają jednakową.", 3,
         "Różnią się głośnością (większa amplituda – głośniejszy dźwięk), a mają jednakową wysokość (zależy ona od "
         "częstotliwości)."),
    ],
    ZRODLA=[("Echo (akustyka)", WIKI + "Echo_(akustyka)"), ("Ultradźwięki", WIKI + "Ultrad%C5%BAwi%C4%99ki"),
            ("Fala poprzeczna", WIKI + "Fala_poprzeczna"), ("Herc", WIKI + "Herc")],
)


def _obl_wariant13():
    # zad. 4: dane v i λ → f, T
    v4, l4 = 6, F(3, 5); f4 = v4 / l4; T4 = 1 / f4; _dokl(f4, T4)
    # zad. 5: dane n w t → T, czas n2 drgań
    n5, t5, n52 = 12, 9, 40; T5 = F(t5, n5); t52 = n52 * T5; _dokl(T5, t52)
    # zad. 6: dane λ w powietrzu → f, λ w wodzie
    l6p, v1, v2 = F(17, 4), 340, 1500; f6 = v1 / l6p; l6w = v2 / f6; _dokl(f6, l6w)
    # zad. 7: dane v, λ₁, λ₂ → f₁, ile razy f₂ większa od f₁
    v7, l71, l72 = 45, 9, F(3, 2); f71 = F(v7, l71); f72 = v7 / l72; kr = f72 / f71; _dokl(f71, f72, kr)
    return {
        4: dict(tresc=f"Fala biegnie po napiętej linie z prędkością {v4} m/s. Długość tej fali wynosi {_pl(l4)} m.",
                pod=[("Oblicz częstotliwość tej fali.", 2), ("Oblicz okres tej fali.", 1)],
                klucz=f"a) f = v / λ = {v4} m/s / {_pl(l4)} m = <b>{_pl(f4)} Hz</b>" + _PS
                      + f"<br>b) T = 1 / f = 1 / {_pl(f4)} Hz = <b>{_pl(T4)} s</b>", pkt="2 + 1"),
        5: dict(tresc=f"Źródło fali wykonało {n5} pełnych drgań w czasie {t5} sekund.",
                pod=[("Oblicz okres drgań źródła.", 2),
                     (f"Oblicz, ile czasu zajmie źródłu wykonanie {n52} pełnych drgań.", 1)],
                klucz=f"a) T = t / n = {t5} s / {n5} drgań = <b>{_pl(T5)} s</b>" + _PS
                      + f"<br>b) t = n · T = {n52} drgań · {_pl(T5)} s = <b>{_pl(t52)} s</b>", pkt="2 + 1"),
        6: dict(tresc=f"Fala dźwiękowa rozchodzi się w powietrzu z prędkością {v1} m/s. Jej długość wynosi "
                      f"{_pl(l6p)} m.", duze=True,
                pod=[("Oblicz częstotliwość tej fali.", 2),
                     ("Oblicz długość fali dźwiękowej o tej samej częstotliwości w wodzie, wiedząc, że prędkość "
                      f"dźwięku w wodzie wynosi {v2} m/s.", 2)],
                klucz=f"a) f = v / λ = {v1} m/s / {_pl(l6p)} m = <b>{_pl(f6)} Hz</b><br>"
                      f"b) λ = v / f = {v2} m/s / {_pl(f6)} Hz = <b>{_pl(l6w)} m</b>" + _PS2, pkt="2 + 2"),
        7: dict(tresc=f"Dwie fale mechaniczne rozchodzą się w tym samym ośrodku z prędkością {v7} m/s. Pierwsza fala "
                      f"ma długość {l71} m, a druga {_pl(l72)} m.",
                pod=[("Oblicz częstotliwość pierwszej fali.", 2),
                     ("Oblicz, ile razy częstotliwość drugiej fali jest większa od częstotliwości pierwszej.", 2)],
                klucz=f"a) f₁ = v / λ₁ = {v7} m/s / {l71} m = <b>{_pl(f71)} Hz</b>" + _PS
                      + f"<br>b) f₂ = v / λ₂ = {v7} m/s / {_pl(l72)} m = {_pl(f72)} Hz (1 pkt); "
                        f"f₂ / f₁ = {_pl(f72)} Hz / {_pl(f71)} Hz = <b>{_pl(kr)} razy</b> (1 pkt; dopuszczalne też "
                        f"λ₁ / λ₂ = {l71} m / {_pl(l72)} m = {_pl(kr)})", pkt="2 + 2"),
    }


WARIANTY[13] = _wariant_obl(
    _obl_wariant13(), 3, "większa",
    PF=[
        ("Źródło drgające z częstotliwością 25 Hz wykonuje jedno pełne drganie w czasie 0,04 s.",
         "P", "T = 1 / f = 1 / 25 Hz = 0,04 s."),
        ("Gdy fala biegnie wzdłuż sznura, jego fragmenty drgają, ale nie przesuwają się razem z falą.",
         "P", "Fragmenty sznura drgają wokół położeń równowagi; fala przenosi energię, nie materię."),
        ("Gdy częstotliwość fali maleje czterokrotnie, a jej prędkość się nie zmienia, długość fali też maleje "
         "czterokrotnie.", "F", "λ = v / f – długość fali wzrośnie czterokrotnie."),
        ("Amplituda fali to największe wychylenie cząsteczki ośrodka z położenia równowagi.",
         "P", "Tak definiujemy amplitudę."),
        ("Ultradźwięki to dźwięki o częstotliwości zbyt małej, aby człowiek mógł je usłyszeć.",
         "F", "Ultradźwięki mają częstotliwość zbyt dużą (powyżej 20 000 Hz); zbyt małą mają infradźwięki."),
        ("Okres fali to liczba drgań wykonanych w ciągu jednej sekundy.",
         "F", "To częstotliwość; okres to czas jednego pełnego drgania."),
    ],
    QUIZ=[
        ("Odległość między dwiema sąsiednimi dolinami fali to:",
         ["długość fali", "amplituda", "okres", "częstotliwość"], "a"),
        ("Fala dźwiękowa w powietrzu jest falą:",
         ["poprzeczną", "elektromagnetyczną", "świetlną", "podłużną"], "d"),
        ("Która z podanych częstotliwości odpowiada dźwiękowi słyszalnemu dla człowieka?",
         ["15 Hz", "5000 Hz", "5 Hz", "50 000 Hz"], "b"),
    ],
    LUKI=[
        ("Najwyższy punkt fali na wodzie nazywamy", ".", "grzbietem (fali)"),
        ("Dźwięki o częstotliwości mniejszej niż 20 Hz to", ".", "infradźwięki"),
        ("Fala biegnąca po napiętym sznurze, którego fragmenty drgają prostopadle do kierunku jej rozchodzenia się, "
         "jest falą", ".", "poprzeczną"),
    ],
    Z9=[
        ("Wyjaśnij, dlaczego do Ziemi nie dociera dźwięk wybuchów zachodzących na Słońcu, chociaż dociera ich "
         "światło.", 2,
         "Między Słońcem a Ziemią jest próżnia, a dźwięk jako fala mechaniczna potrzebuje ośrodka – w próżni się "
         "nie rozchodzi (światło nie jest falą mechaniczną)."),
        ("Tę samą strunę gitary szarpnięto najpierw lekko, a potem mocno. Wyjaśnij, która cecha dźwięku się "
         "zmieniła, a która pozostała taka sama.", 3,
         "Zmieniła się głośność – mocniejsze szarpnięcie to większa amplituda drgań, czyli głośniejszy dźwięk. "
         "Wysokość pozostała taka sama, bo częstotliwość drgań struny się nie zmieniła."),
    ],
    ZRODLA=[("Ultradźwięki", WIKI + "Ultrad%C5%BAwi%C4%99ki"), ("Infradźwięki", WIKI + "Infrad%C5%BAwi%C4%99ki"),
            ("Fala poprzeczna", WIKI + "Fala_poprzeczna"), ("Fala podłużna", WIKI + "Fala_pod%C5%82u%C5%BCna")],
)


def _obl_wariant14():
    # zad. 4: dane T i v → λ, f
    T4, v4 = 4, F(3, 2); l4 = v4 * T4; f4 = F(1, T4); _dokl(l4, f4)
    # zad. 5: dane f → n w 3 minuty (min → s), czas n2 drgań
    f5, t5, n52 = 6, 180, 42; n5 = f5 * t5; t52 = F(n52, f5); _dokl(t52)
    # zad. 6: dane f → λ w wodzie, o ile krótsza fala w powietrzu
    f6, v1, v2 = 40, 340, 1500; l6w = F(v2, f6); l6p = F(v1, f6); r6 = l6w - l6p; _dokl(l6w, l6p, r6)
    # zad. 7: dane λ₁, f₁, T₂ → v, λ₂
    l71, f71, T72 = F(3, 5), 15, F(1, 5); v7 = l71 * f71; l72 = v7 * T72; _dokl(v7, l72)
    return {
        4: dict(tresc=f"Boja unosząca się na morzu wykonuje jedno pełne drganie w czasie {T4} s. Fala rozchodzi się "
                      f"po powierzchni morza z prędkością {_pl(v4)} m/s.",
                pod=[("Oblicz długość tej fali.", 2), ("Oblicz częstotliwość tej fali.", 1)],
                klucz=f"a) λ = v · T = {_pl(v4)} m/s · {T4} s = <b>{_pl(l4)} m</b>" + _PS
                      + f"<br>b) f = 1 / T = 1 / {T4} s = <b>{_pl(f4)} Hz</b>", pkt="2 + 1"),
        5: dict(tresc=f"Źródło fali drga z częstotliwością {f5} Hz.",
                pod=[("Oblicz, ile pełnych drgań źródło wykona w ciągu 3 minut.", 2),
                     (f"Oblicz, w jakim czasie źródło wykona {n52} pełne drgania.", 1)],
                klucz=f"a) t = 3 min = {t5} s; n = f · t = {f5} Hz · {t5} s = <b>{n5} drgań</b>"
                      " (1 pkt zamiana minut na sekundy i wzór, 1 pkt wynik)"
                      f"<br>b) t = n / f = {n52} drgania / {f5} Hz = <b>{_pl(t52)} s</b>", pkt="2 + 1"),
        6: dict(tresc=f"Źródło wytwarza dźwięk o częstotliwości {f6} Hz. Prędkość dźwięku w powietrzu wynosi "
                      f"{v1} m/s, a w wodzie {v2} m/s.", duze=True,
                pod=[("Oblicz długość fali tego dźwięku w wodzie.", 2),
                     ("Oblicz, o ile metrów krótsza jest fala tego dźwięku w powietrzu.", 2)],
                klucz=f"a) λ = v / f = {v2} m/s / {f6} Hz = <b>{_pl(l6w)} m</b>" + _PS
                      + f"<br>b) w powietrzu λ = {v1} m/s / {f6} Hz = {_pl(l6p)} m (1 pkt); "
                        f"{_pl(l6w)} m − {_pl(l6p)} m = <b>{_pl(r6)} m</b> (1 pkt)", pkt="2 + 2"),
        7: dict(tresc=_DWIE + f"Pierwsza fala ma długość {_pl(l71)} m i częstotliwość {f71} Hz, a okres drugiej fali "
                              f"wynosi {_pl(T72)} s.",
                pod=[("Oblicz prędkość rozchodzenia się fal w tym ośrodku.", 2), ("Oblicz długość drugiej fali.", 2)],
                klucz=f"a) v = λ₁ · f₁ = {_pl(l71)} m · {f71} Hz = <b>{_pl(v7)} m/s</b>" + _PS
                      + f"<br>b) λ₂ = v · T₂ = {_pl(v7)} m/s · {_pl(T72)} s = <b>{_pl(l72)} m</b>" + _PS
                      + " (dopuszczalne też f₂ = 1 / T₂ = 5 Hz, λ₂ = v / f₂)", pkt="2 + 2"),
    }


WARIANTY[14] = _wariant_obl(
    _obl_wariant14(), 5, "mniejsza",
    PF=[
        ("Źródło, które wykonuje jedno pełne drganie w czasie 0,02 s, drga z częstotliwością 200 Hz.",
         "F", "f = 1 / T = 1 / 0,02 s = 50 Hz."),
        ("Gdy po sznurze biegnie fala, każdy fragment sznura przesuwa się od jednego końca sznura do drugiego.",
         "F", "Fragmenty sznura drgają wokół położeń równowagi; fala przenosi energię, nie materię."),
        ("Jeżeli prędkość fali jest stała, to pięciokrotny wzrost jej częstotliwości oznacza pięciokrotne "
         "skrócenie fali.", "P", "λ = v / f – większa częstotliwość to krótsza fala."),
        ("Dźwięku o częstotliwości 10 Hz człowiek nie słyszy.",
         "P", "To infradźwięk – człowiek słyszy dźwięki od ok. 20 Hz do ok. 20 000 Hz."),
        ("Odległość między grzbietem fali a sąsiednią doliną jest równa długości fali.",
         "F", "Długość fali to odległość między sąsiednimi grzbietami (od grzbietu do sąsiedniej doliny jest pół "
              "długości fali)."),
        ("W fali dźwiękowej cząsteczki powietrza drgają wzdłuż kierunku, w którym biegnie dźwięk.",
         "P", "Dźwięk w powietrzu jest falą podłużną."),
    ],
    QUIZ=[
        ("Największe wychylenie drgającego ciała z położenia równowagi to:",
         ["okres", "długość fali", "częstotliwość", "amplituda"], "d"),
        ("W którym z wymienionych ośrodków dźwięk rozchodzi się najszybciej?",
         ["w powietrzu", "w stali", "w wodzie", "w próżni"], "b"),
        ("W badaniu USG wykorzystuje się:",
         ["ultradźwięki", "infradźwięki", "dźwięki słyszalne", "echo fal na wodzie"], "a"),
    ],
    LUKI=[
        ("Czas jednego pełnego drgania nazywamy", ".", "okresem"),
        ("Dźwięk odbity od przeszkody, który wraca do słuchacza i jest słyszany jako powtórzenie, to", ".", "echo"),
        ("Ze względu na kierunek drgań cząsteczek fale dzielimy na poprzeczne i", ".", "podłużne"),
    ],
    Z9=[
        ("Wyjaśnij, dlaczego astronauci pracujący na zewnątrz stacji kosmicznej porozumiewają się przez radio, "
         "a nie zwyczajnie głosem.", 2,
         "Na zewnątrz stacji jest próżnia, a dźwięk jako fala mechaniczna potrzebuje ośrodka – w próżni się "
         "nie rozchodzi."),
        ("Komar brzęczy cicho, ale wysoko, a duży bęben brzmi głośno i nisko. Porównaj amplitudy i częstotliwości "
         "drgań obu źródeł dźwięku.", 3,
         "Komar: mała amplituda (cichy dźwięk) i duża częstotliwość (wysoki dźwięk). Bęben: duża amplituda "
         "(głośny dźwięk) i mała częstotliwość (niski dźwięk)."),
    ],
    ZRODLA=[("Ultrasonografia", WIKI + "Ultrasonografia"), ("Infradźwięki", WIKI + "Infrad%C5%BAwi%C4%99ki"),
            ("Echo (akustyka)", WIKI + "Echo_(akustyka)"), ("Fala podłużna", WIKI + "Fala_pod%C5%82u%C5%BCna")],
)
