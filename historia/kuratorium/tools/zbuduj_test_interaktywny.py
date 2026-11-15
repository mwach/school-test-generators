#!/usr/bin/env python3
"""Składa interaktywny test (jedna samodzielna strona HTML) z szablonu w stylu platformy iTesty.

Dane wariantu to blok JS z trzema stałymi: META (nagłówek), IMG (ilustracje) i TASKS (zadania).
Źródłem danych może być:
  * plik .js z tym blokiem — dla nowego wariantu; wartości IMG mogą być ścieżkami
    względnymi wobec historia/kuratorium/ (np. "assets/rejonowy_R3_mapa.jpg"), skrypt osadzi je jako data URI;
  * gotowy test interaktywny .html — dane są wtedy wyjmowane spomiędzy znaczników `// <dane>` i `// </dane>`
    (albo, dla plików sprzed szablonu, z tablic IMG/TASKS i nagłówka strony), a strona jest składana od nowa.

Użycie:
  python3 tools/zbuduj_test_interaktywny.py output/test_rejonowy_wariant_R2_interaktywny.html
  python3 tools/zbuduj_test_interaktywny.py dane_R3.js --out output/test_rejonowy_wariant_R3_interaktywny.html
"""
import argparse
import base64
import html
import json
import mimetypes
import re
import sys
from pathlib import Path

KURATORIUM = Path(__file__).resolve().parent.parent
SZABLON = Path(__file__).resolve().parent / "szablon_testu_interaktywnego.html"
ZNACZNIK = "/*__DANE__*/"


def wytnij_blok(tekst, poczatek, koniec):
    i = tekst.find(poczatek)
    if i < 0:
        return None
    j = tekst.find(koniec, i)
    if j < 0:
        return None
    return tekst[i:j + len(koniec)]


def bez_tagow(fragment):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", fragment))).strip()


def dane_ze_starego_html(tekst):
    img = wytnij_blok(tekst, "const IMG = {", "\n};")
    tasks = wytnij_blok(tekst, "const TASKS = [", "\n];")
    if not img or not tasks:
        sys.exit("Nie znaleziono tablic IMG i TASKS w pliku.")

    def pole(wzorzec, domyslne=""):
        m = re.search(wzorzec, tekst, re.S)
        return m.group(1).strip() if m else domyslne

    wariant = pole(r"wariant (R?\w+)")
    meta = {
        "wariant": wariant,
        "konkurs": bez_tagow(pole(r"<h1>(.*?)</h1>", "Wojewódzki Konkurs Przedmiotowy z Historii")),
        "etap": bez_tagow(pole(r'<div class="subtitle">(.*?)</div>')),
        "zakres": bez_tagow(pole(r"<strong>Zakres:</strong>(.*?)</div>")),
        "czas_min": int(pole(r"<strong>Czas pracy:</strong>\s*(\d+)", "60")),
        "opis": re.sub(r"\s+", " ", pole(r'<p class="notice">(.*?)</p>')),
    }
    if not wariant or not meta["etap"]:
        sys.exit("Nie udało się odczytać nagłówka (wariant, etap) ze starego pliku.")
    return "const META = " + json.dumps(meta, ensure_ascii=False, indent=2) + ";\n" + img + "\n" + tasks


def osadz_obrazy(dane):
    def zamien(m):
        sciezka = m.group(2)
        if sciezka.startswith("data:"):
            return m.group(0)
        plik = (KURATORIUM / sciezka).resolve()
        if not plik.is_file():
            sys.exit(f"Brak pliku ilustracji: {plik}")
        mime = mimetypes.guess_type(plik.name)[0] or "application/octet-stream"
        b64 = base64.b64encode(plik.read_bytes()).decode("ascii")
        return f'{m.group(1)}"data:{mime};base64,{b64}"'

    img = wytnij_blok(dane, "const IMG = {", "\n};")
    if not img:
        return dane
    return dane.replace(img, re.sub(r'(\b\w+\s*:\s*)"([^"]+)"', zamien, img))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("zrodlo", type=Path, help="plik .js z danymi albo istniejący test interaktywny .html")
    ap.add_argument("--out", type=Path, help="plik wynikowy (domyślnie: nadpisz źródłowy .html)")
    a = ap.parse_args()

    tekst = a.zrodlo.read_text(encoding="utf-8")
    if a.zrodlo.suffix == ".js":
        dane = tekst.strip()
        if not a.out:
            sys.exit("Dla pliku .js podaj --out.")
    else:
        m = re.search(r"// <dane>\n(.*?)\n// </dane>", tekst, re.S)
        dane = m.group(1) if m else dane_ze_starego_html(tekst)
    for stala in ("const META", "const IMG", "const TASKS"):
        if stala not in dane:
            sys.exit(f"W danych brakuje „{stala}”.")
    dane = osadz_obrazy(dane)

    szablon = SZABLON.read_text(encoding="utf-8")
    if szablon.count(ZNACZNIK) != 1:
        sys.exit("Szablon musi zawierać dokładnie jeden znacznik " + ZNACZNIK)
    wynik = szablon.replace(ZNACZNIK, dane)
    cel = a.out or a.zrodlo
    cel.write_text(wynik, encoding="utf-8")
    print(f"Zapisano {cel} ({len(wynik) // 1024} KB)")


if __name__ == "__main__":
    main()
