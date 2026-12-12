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
    2: dict(
        z4=dict(lam=F(3, 2), f=4), z5=dict(n=150, t=30, t2=12), z6=dict(f=400), z7=dict(v=24, f1=3, k=2),
        Z8=dict(k=2, kier="mniejsza",
                odp_a="Długość fali zmaleje dwukrotnie (λ = v / f, częstotliwość się nie zmienia, a prędkość "
                      "maleje dwukrotnie)."),
        PF=[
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
        ],
        QUIZ=[
            ("Największe wychylenie cząsteczki ośrodka z położenia równowagi podczas rozchodzenia się fali nazywamy:",
             ["długością fali", "amplitudą", "okresem", "częstotliwością"], "b"),
            ("Głośność dźwięku zależy przede wszystkim od:",
             ["częstotliwości drgań", "prędkości dźwięku", "długości fali", "amplitudy drgań"], "d"),
            ("Dźwięk odbity od przeszkody, który słyszymy jako powtórzenie dźwięku wysłanego, to:",
             ["echo", "rezonans", "amplituda", "okres"], "a"),
        ],
        LUKI=[
            ("Odległość między dwoma sąsiednimi grzbietami fali to", ".", "długość fali"),
            ("Dźwięki o częstotliwości większej niż 20 000 Hz nazywamy", ".", "ultradźwiękami"),
            ("Fala, w której cząsteczki ośrodka drgają równolegle do kierunku rozchodzenia się fali, to fala",
             ".", "podłużna (dźwięk w powietrzu jest falą podłużną)"),
        ],
        Z9=[
            ("Wybuch na Słońcu można zaobserwować przez teleskop, ale nie da się go usłyszeć na Ziemi. "
             "Wyjaśnij dlaczego.", 2,
             "Dźwięk jest falą mechaniczną i do rozchodzenia się potrzebuje ośrodka; między Słońcem a Ziemią "
             "jest próżnia (praktycznie brak materii), przez którą dźwięk nie przejdzie – światło (fala "
             "elektromagnetyczna) przechodzi przez próżnię."),
            ("Wyjaśnij, dlaczego podczas burzy najpierw widzimy błyskawicę, a dopiero po chwili słyszymy grzmot.", 3,
             "Światło rozchodzi się znacznie szybciej (ok. 300 000 km/s) niż dźwięk w powietrzu (ok. 340 m/s), "
             "więc błysk dociera do nas wcześniej."),
        ],
        ZRODLA=[("Ultradźwięki", WIKI + "Ultrad%C5%BAwi%C4%99ki"), ("Echo (akustyka)", WIKI + "Echo_(akustyka)")],
    ),
    3: dict(
        z4=dict(lam=F(5, 2), f=2), z5=dict(n=96, t=24, t2=9), z6=dict(f=200), z7=dict(v=30, f1=5, k=3),
        Z8=dict(k=4, kier="większa",
                odp_a="Długość fali wzrośnie czterokrotnie (λ = v / f, częstotliwość się nie zmienia, a prędkość "
                      "rośnie czterokrotnie)."),
        PF=[
            ("Jeżeli częstotliwość fali wzrośnie trzykrotnie, a jej prędkość się nie zmieni, to długość fali "
             "zmaleje trzykrotnie.", "P", "λ = v / f – przy stałej prędkości większa częstotliwość daje krótszą falę."),
            ("Podczas rozchodzenia się fali dźwiękowej cząsteczki powietrza przemieszczają się od źródła aż do ucha "
             "słuchacza.", "F", "Cząsteczki powietrza drgają wokół swoich położeń równowagi; fala przenosi energię, nie materię."),
            ("Dźwięk rozchodzi się w próżni szybciej niż w powietrzu.",
             "F", "Dźwięk jest falą mechaniczną – w próżni w ogóle się nie rozchodzi."),
            ("Jeżeli okres drgań wynosi 0,2 s, to częstotliwość tych drgań jest równa 5 Hz.",
             "P", "f = 1 / T = 1 / 0,2 s = 5 Hz."),
            ("Fala na powierzchni wody jest przykładem fali mechanicznej.",
             "P", "Fala na wodzie to zaburzenie rozchodzące się w ośrodku (wodzie) – fala mechaniczna."),
            ("Amplituda fali to odległość między dwoma sąsiednimi grzbietami fali.",
             "F", "To długość fali; amplituda to największe wychylenie z położenia równowagi."),
        ],
        QUIZ=[
            ("Jednostką częstotliwości jest:", ["sekunda", "metr", "herc", "metr na sekundę"], "c"),
            ("Wysokość dźwięku zależy przede wszystkim od:",
             ["częstotliwości drgań", "amplitudy drgań", "odległości od źródła", "prędkości dźwięku"], "a"),
            ("Fala, w której cząsteczki ośrodka drgają prostopadle do kierunku rozchodzenia się fali, to fala:",
             ["dźwiękowa w powietrzu", "poprzeczna", "podłużna", "ultradźwiękowa"], "b"),
        ],
        LUKI=[
            ("Czas jednego pełnego drgania źródła fali to", ".", "okres (drgań)"),
            ("Odbicie dźwięku od przeszkody, które słyszymy jako powtórzenie dźwięku, to", ".", "echo"),
            ("Dźwięki o częstotliwości od około 20 Hz do 20 000 Hz nazywamy dźwiękami", ".", "słyszalnymi"),
        ],
        Z9=[
            ("Przykładając ucho do szyny kolejowej, usłyszymy nadjeżdżający pociąg wcześniej niż przez powietrze. "
             "Wyjaśnij dlaczego.", 2,
             "Dźwięk rozchodzi się w ciałach stałych (stali) znacznie szybciej niż w powietrzu (ok. 340 m/s), "
             "więc szyną dociera do nas wcześniej."),
            ("Wyjaśnij, dlaczego dźwięk struny gitary jest głośniejszy, gdy mocniej ją szarpniemy.", 3,
             "Mocniej szarpnięta struna drga z większą amplitudą, a głośność dźwięku zależy od amplitudy drgań "
             "(wysokość dźwięku się nie zmienia)."),
        ],
        ZRODLA=[("Echo (akustyka)", WIKI + "Echo_(akustyka)"), ("Okres (fizyka)", WIKI + "Okres_(fizyka)"), ("Herc", WIKI + "Herc"),
                ("Fala poprzeczna", WIKI + "Fala_poprzeczna")],
    ),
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
