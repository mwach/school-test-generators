# Praca klasowa - kwasy (chemia, klasa 8 SP)

Czysta kopia pracy klasowej „Praca klasowa - KWASY” (grupy A i B) odtworzona ze zdjęć
wypełnionego arkusza (2026-12-04). Nadrzędne zasady repo: [`../../AGENTS.md`](../../AGENTS.md).

## Ustalenia

- **Treść zadań 1:1 jak w oryginale** - bez odpowiedzi ucznia i poprawek nauczyciela. Kolejność
  odpowiedzi i zadań zostaje oryginalna (to kopia istniejącego sprawdzianu, nie nowy zestaw,
  więc zasada losowości klucza z AGENTS.md tu nie obowiązuje).
- Jedyne zmiany względem skanu: poprawiona literówka „określi” → „określ”, dodana linijka
  „Imię i nazwisko / klasa”. Współczynniki dopisane długopisem (np. „2HCl”, „3SO₂”) nie są
  częścią druku - na arkuszu ich nie ma.
- Grupa A: 8 zadań, 25 pkt, skala ocen z oryginału na dole str. 2.
- Grupa B: 7 zadań; w oryginale zad. 6 (P/F) nie ma punktacji, a skali ocen na zdjęciu brak -
  zostawione tak jak w oryginale.
- Każda grupa = 2 strony A4 (jak oryginał).
- Klucz: odpowiedzi + proponowane rozbicie punktów w zadaniach otwartych (oryginał go nie podaje).
  Zad. 6c gr. B to uproszczenie (H₂S i HNO₂ to słabe kwasy) - w kluczu „prawda” wg intencji
  zadania, z adnotacją.
- Wzór strukturalny HNO₃ w kluczu w konwencji szkolnej (N z dwoma wiązaniami podwójnymi N=O).

- **Do sprawdzania podawaj klucz jednego arkusza**, nie wspólny klucz obu grup: wspólny zaczyna
  się od gr. A i łatwo przyłożyć jej odpowiedzi do arkusza gr. B.

## Test referencyjny - test_ref (2026-12-19)

- Zamawiający przysłał zdjęcia **czystego** (niewypełnionego) arkusza (`skany/test_ref_str1|2.jpeg`,
  w druku oznaczony „gr. B”) i chce go mieć jako **`test_ref`**, a nie jako „grupę/wariant A/B”.
  To jest odtąd wzorzec, do którego odnosimy się przy tym sprawdzianie.
- `test_ref` jest **dosłowny**: bez poprawek z kopii grup A/B - zostaje „określi”, „Zad.1”,
  „zad. 6” małą literą, „wynosi(1p.)”, „( 5p.)”, „prawda/fałsz”, nie ma linijki na imię i nazwisko.
  Nagłówek „gr. B” zostaje, bo jest w druku. 7 zadań, 16 pkt + zad. 6 bez punktacji, 2 strony A4.
- **Klucz test_ref powtarza arkusz**: te same polecenia w tej samej kolejności, tabela i równania
  w układzie arkusza, pogrubione to, co dopisuje uczeń. W zad. 7 strzałki jak w druku (↔ w
  dysocjacji) - wcześniejszy klucz miał tam „→ z H₂O nad strzałką” i zamawiający odebrał to jako
  niezgodność klucza z testem. Arkusz i klucz powstają z tych samych danych w
  `tools/generuj_test_ref.py`, który sprawdza zgodność numerów zadań i punktów.

### test_ref mix (2026-12-20) - ten sam test, przemieszana kolejność

- Na prośbę zamawiającego: **ta sama treść co test_ref**, zmieniona tylko kolejność - zadań,
  odpowiedzi a/b/c/d, wierszy tabeli, wzorów, zdań P/F i równań. Nagłówek „wersja M”.
- Dane merytoryczne bierze z `generuj_test_ref.py` (jedno źródło prawdy); zapis poleceń
  ujednolicony („Zad. N … (Xp.)”, „określ”), bo to nowy zestaw, a nie kopia druku.
- Tasowanie deterministyczne (`SEED` w `tools/generuj_test_ref_mix.py`); skrypt odrzuca układy
  przewidywalne (zadanie na starym miejscu, ta sama litera co w test_ref, ciąg rosnący liter,
  bloki PP/FF, równania w dwóch blokach) i sprawdza zgodność arkusz-klucz oraz sumę 16 pkt.
  Kolejna przemieszana wersja = inny `SEED` + inna `ETYKIETA`/`PREFIX`.
- Klucz przy każdym zadaniu podaje numer z test_ref („[w test_ref: zad. N]”).

## Wariant 2 (2026-12-19) - nowy zestaw do ćwiczeń

- Na prośbę zamawiającego: **nowy wariant o układzie 1:1 jak oryginał** - te same typy zadań, ta sama
  kolejność, punktacja i skala (gr. A 25 pkt; gr. B zad. 6 P/F bez punktacji), 2 strony A4 na grupę,
  ale inne kwasy, tlenki, równania i zdania P/F. Nagłówek: „gr. A · wariant 2”.
- Pula kwasów jak w oryginale (HCl, H₂S, H₂SO₃, H₂SO₄, HNO₃, HNO₂, H₂CO₃, H₃PO₄) - nie wychodzimy poza nią.
  Wzór strukturalny podany w tabeli to zawsze kwas beztlenowy (H–Cl / H–S–H), jak w oryginale.
- Tu zasada losowości klucza **obowiązuje** (to nowy zestaw): litery w zadaniach zamkniętych
  (A: c, a, b; B: a, c, a) i P/F (P, F, F, P) sprawdza generator razem z sumą punktów i zgodnością
  punktacji arkusz-klucz.
- Kolejne warianty: skopiuj `tools/generuj_wariant2.py` (korzysta z funkcji `generuj_prace.py`),
  zmień `PREFIX`/`WARIANT` i treść; nie powtarzaj zestawów z oryginału ani z wariantu 2.

## Pliki

```
kwasy.css                          styl (arkusze + klucz)
praca_klasowa_kwasy_grupa_A|B      arkusze (.html źródło, .pdf dostawa)
praca_klasowa_kwasy_klucz          klucz obu grup (gr. A na str. 1-2, gr. B od str. 3)
praca_klasowa_kwasy_klucz_grupa_A|B  osobny klucz jednej grupy - ten dawaj do sprawdzania
tools/generuj_prace.py             generuje 3 pliki HTML + kontrola sumy punktów gr. A (25)
praca_klasowa_kwasy_wariant2_*     wariant 2: grupa_A, grupa_B, klucz (.html + .pdf)
tools/generuj_wariant2.py          generuje wariant 2 + kontrole (punkty, litery, P/F)
praca_klasowa_kwasy_test_ref       test referencyjny 1:1 ze skanu (.html + .pdf)
praca_klasowa_kwasy_test_ref_klucz klucz do test_ref
tools/generuj_test_ref.py          generuje test_ref + klucz, kontrola zgodności arkusz-klucz
praca_klasowa_kwasy_test_ref_mix   test_ref z przemieszaną kolejnością („wersja M”) + ..._mix_klucz
tools/generuj_test_ref_mix.py      generuje wersję mix + kontrole losowości i zgodności
skany/                             zdjęcia oryginału - tylko lokalnie (.gitignore, dane ucznia)
```

```bash
python3 chemia/kwasy/tools/generuj_prace.py
# potem PDF przez Chrome headless i podgląd PNG - patrz AGENTS.md
```
