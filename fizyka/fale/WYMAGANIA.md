# Praca klasowa – fale (fizyka, klasa 8 SP)

Kolejne warianty pracy klasowej „Praca klasowa – fale” (fale mechaniczne i dźwięk) wzorowane na
oryginalnym arkuszu nauczyciela. Nadrzędne zasady repo: [`../../AGENTS.md`](../../AGENTS.md).
Ten temat nie korzysta z bazy pytań `fizyka/drgania/` (to inny materiał: tam podręcznik, tu
praca klasowa).

## Pochodzenie

- Zdjęcia wypełnionej pracy ucznia (zrobione 2026-12-09, uporządkowane przez zamawiającego 2026-12-12):
  praca „fale” z 24.11.2026 (3 strony, zad. 1–9, 30 pkt) i praca „drgania (poprawa/II termin)”
  z 03.11.2026 (2 strony, zad. 1–8, 26 pkt). Tylko lokalnie (`fizyka/**/skany/` w `.gitignore`:
  dane ucznia, oceny):
  - `fizyka/fale/skany/` – praca z fal: `fale_s1_zad1-3`, `fale_s2_zad4-7`, `fale_s3_zad8-9`
    (ostatnia obrócona do pionu),
  - `fizyka/drgania/skany/` – praca z drgań: `praca_klasowa_drgania_s1_zad1-5`, `…_s2_zad6-8`
    (opis w [`../drgania/WYMAGANIA.md`](../drgania/WYMAGANIA.md)).
- `import/` – materiał z sesji 2026-12-10 (wtedy jeszcze bez zdjęcia 1. strony pracy z fal):
  - `Fizyka_kl8_drgania_i_fale_oryginal.pdf` – przepisany oryginał: drgania zad. 1–8 + fale zad. 4–9,
  - `Fizyka_kl8_drgania_i_fale_wariant1.pdf` – **wariant 1**: drgania ze zmienionymi liczbami +
    fale zad. 4–9 przenumerowane na 1–6 (18 pkt) + klucz obu części. Źródła HTML tego wariantu nie
    zachowały się – jest tylko PDF.
- 2026-12-11 doszło zdjęcie 1. strony pracy z fal (zad. 1 P/F 6 pkt, zad. 2 wybór jednokrotny
  3 × 1 pkt, zad. 3 uzupełnianie 3 × 1 pkt) – od wariantu 2 praca ma **pełny układ oryginału**.

## Ustalenia (obowiązują kolejne warianty)

- Układ jak w oryginale: 9 zadań, **30 pkt**, skala ocen z oryginału
  (0–11 ndst, 12–14 dop, 15–20 dst, 21–25 db, 26–29 bdb, 30 cel), 3 strony A4:
  s. 1 – zad. 1–3, s. 2 – zad. 4–6 (miejsce na obliczenia), s. 3 – zad. 7–9 (linie na odpowiedź).
- Punktacja: zad. 1 P/F 6 × 1, zad. 2 3 × 1, zad. 3 3 × 1, zad. 4 2 + 1, zad. 5 2 + 1, zad. 6 2 + 2,
  zad. 7 2 + 2, zad. 8 1 + 1, zad. 9 1 + 1. W obliczeniach: 1 pkt wzór i podstawienie,
  1 pkt wynik z jednostką.
- Każdy wariant: **nowe dane liczbowe** w zad. 4–7 (inne niż w oryginale i poprzednich wariantach),
  wyniki dokładne (bez zaokrągleń – generator to sprawdza), zad. 8 ze zmienionym stosunkiem prędkości.
- Zadania teoretyczne (1, 2, 3, 9) **przeformułowane, nie kopiowane**. W oryginale część zadań
  podpowiadała sobie nawzajem (np. P/F o amplitudzie i częstotliwości ↔ quiz o wysokości dźwięku ↔
  zad. 9b „wysokość a głośność”) – w wariantach to usuwamy: żadne zadanie nie może dawać odpowiedzi
  na inne. Przed oddaniem przejrzyj krzyżowo zad. 1–3 i 9.
- Losowość klucza (kontrola w generatorze): P/F co najmniej jedno P i jedno F, bez wzoru
  naprzemiennego i bez serii 4 jednakowych; litery w zad. 2 nie wszystkie takie same i nie rosnąco.
- Prędkość dźwięku: powietrze 340 m/s, woda 1500 m/s (wartości podane w treści, jak w oryginale).
- Jedna grupa na wariant (bez A/B), arkusz i klucz jako dwa osobne PDF-y.

## Oryginał i warianty „z treścią oryginału” (2026-12-12)

- `praca_klasowa_fale_oryginal_*` – czysta kopia pracy nauczyciela (wariant `0` w `warianty.py`), treść 1:1,
  łącznie z miejscami, w których zadania sobie podpowiadają (to kopia, więc ich nie poprawiamy). Klucz:
  odpowiedzi + proponowane rozbicie punktów (oryginał go nie podaje).
- Na prośbę zamawiającego warianty 6 i 7 mają **tę samą treść co oryginał** – zmieniają się tylko liczby
  (zad. 4–8 oraz liczby w zdaniach P/F A i E) i kolejność (zdania P/F, opcje w quizie). Buduje je funkcja
  `z_oryginalu()` w `warianty.py`; klucz liczony z danych. Warianty 2–5 to wcześniejsza konwencja
  (zadania przeformułowane).
- W oryginale wynik zad. 6b nie jest „równy” (1500 / 680 ≈ 2,2 m) – takie warianty mają `przyblizone=True`
  i klucz podaje wynik ≈ do 2 cyfr znaczących.

## Historia wariantów

| Wariant | Data | Dane | Klucz zamknięty |
|---|---|---|---|
| 1 | 2026-12-10 | (tylko zad. 4–9 oryginału) λ = 1,2 m, f = 3 Hz; 90 drgań/30 s, 8 s; 500 Hz; 18 m/s, 6 Hz; v ×3 | – |
| 2 | 2026-12-11 | λ = 1,5 m, f = 4 Hz; 150 drgań/30 s, 12 s; 400 Hz; 24 m/s, 3 Hz; v ×½ | P/F `PFPPFF`, quiz b, d, a |
| 3 | 2026-12-11 | λ = 2,5 m, f = 2 Hz; 96 drgań/24 s, 9 s; 200 Hz; 30 m/s, 5 Hz, λ₂ = λ₁/3; v ×4; zad. 9: szyna kolejowa, struna gitary | P/F `PFFPPF`, quiz c, a, b |
| 4 | 2026-12-12 | λ = 0,9 m, f = 10 Hz; 108 drgań/18 s, 7 s; 250 Hz; 36 m/s, 4 Hz, λ₂ = λ₁/2; v ×⅓; zad. 9: ruch cząsteczek powietrza, gwizdek a bęben | P/F `FPPFPP`, quiz c, a, d |
| 5 | 2026-12-12 | λ = 0,4 m, f = 20 Hz; 175 drgań/25 s, 8 s; 1000 Hz; 40 m/s, 8 Hz, λ₂ = λ₁/4; v ×5; zad. 9: wybuch w kosmosie, pociąg blisko/daleko | P/F `PFPPFP`, quiz a, c, a |
| oryginał | 2026-12-12 | czysta kopia pracy nauczyciela (treść 1:1 ze zdjęć, bez odpowiedzi ucznia): λ = 0,8 m, f = 5 Hz; 80/20 s, 5 s; 680 Hz (woda ≈ 2,2 m); 12 m/s, 4 Hz; v ×2 | P/F `FFPFPP`, quiz c, b, b |
| 6 | 2026-12-12 | **treść oryginału**, inne liczby: 0,6 m · 4 Hz; 72/12 s, 4 s; 100 Hz; 15 m/s, 5 Hz; v ×3; P/F A „trzykrotnie”, E T = 0,5 s | P/F `FPFPPF`, quiz a, c, b |
| 7 | 2026-12-12 | **treść oryginału**, inne liczby: 1,6 m · 5 Hz; 135/27 s, 9 s; 850 Hz (woda ≈ 1,8 m); 20 m/s, 2 Hz; v ×4; P/F A „czterokrotnie”, E T = 0,1 s | P/F `PFFPFP`, quiz d, a, d |

## Pliki

```
fale.css                               styl arkusza i klucza
praca_klasowa_fale_N_arkusz|klucz      wariant N (.html źródło, .pdf dostawa); N = oryginal dla kopii
tools/warianty.py                      dane wariantów: 0 = oryginał, 2–5, 6–7 (treść oryginału)
tools/generuj_prace.py                 kontrola punktów i klucza, HTML
import/                                materiał z 2026-12-10 (oryginał, wariant 1) – tylko PDF
skany/                                 zdjęcia oryginału – tylko lokalnie (.gitignore)
```

```bash
python3 fizyka/fale/tools/generuj_prace.py
# potem PDF przez Chrome headless i podgląd PNG – patrz AGENTS.md
```

Dane wszystkich wariantów są w `tools/warianty.py` (słownik `WARIANTY`, klucz = numer wariantu);
generator tylko je składa: `python3 fizyka/fale/tools/generuj_prace.py 4 5` (bez numeru – najnowszy).
Nowy wariant: dopisz kolejny wpis w `warianty.py` – liczby z4–z7 (z7 `k` = ile razy krótsza druga fala),
`PF`, `QUIZ`, `LUKI`, `Z8` (stosunek prędkości), `Z9` (pytania 9a/9b z odpowiedziami), `ZRODLA`
(dodatkowe, poza wspólnymi). Dopisz wiersz do historii wariantów i nie powtarzaj liczb ani pytań
teoretycznych z wcześniejszych wariantów. Zad. 9 musi dotyczyć dźwięku (takie jest polecenie).
Zdania P/F typu „λ rośnie ⇒ v rośnie” są fizycznie wątpliwe (prędkość zależy od ośrodka) – nie używać.
