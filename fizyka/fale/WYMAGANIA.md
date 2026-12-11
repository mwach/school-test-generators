# Praca klasowa – fale (fizyka, klasa 8 SP)

Kolejne warianty pracy klasowej „Praca klasowa – fale” (fale mechaniczne i dźwięk) wzorowane na
oryginalnym arkuszu nauczyciela. Nadrzędne zasady repo: [`../../AGENTS.md`](../../AGENTS.md).
Ten temat nie korzysta z bazy pytań `fizyka/drgania/` (to inny materiał: tam podręcznik, tu
praca klasowa).

## Pochodzenie

- Zdjęcia wypełnionej pracy ucznia (2026-12-09, WhatsApp): praca „fale” z 24.11.2026 (3 strony,
  zad. 1–9, 30 pkt) i praca „drgania (poprawa/II termin)” z 03.11.2026 (2 strony, zad. 1–8, 26 pkt).
  Leżą lokalnie w `skany/` (w `.gitignore`: dane ucznia, oceny), nazwy:
  `fale_s1_zad1-3`, `fale_s2_zad4-7`, `fale_s3_zad8-9`, `drgania_s1`, `drgania_s2`.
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

## Historia wariantów

| Wariant | Data | Dane | Klucz zamknięty |
|---|---|---|---|
| 1 | 2026-12-10 | (tylko zad. 4–9 oryginału) λ = 1,2 m, f = 3 Hz; 90 drgań/30 s, 8 s; 500 Hz; 18 m/s, 6 Hz; v ×3 | – |
| 2 | 2026-12-11 | λ = 1,5 m, f = 4 Hz; 150 drgań/30 s, 12 s; 400 Hz; 24 m/s, 3 Hz; v ×½ | P/F `PFPPFF`, quiz b, d, a |

## Pliki

```
fale.css                               styl arkusza i klucza
praca_klasowa_fale_N_arkusz|klucz      wariant N (.html źródło, .pdf dostawa)
tools/generuj_prace.py                 dane wariantu, kontrola punktów i klucza, HTML
import/                                materiał z 2026-12-10 (oryginał, wariant 1) – tylko PDF
skany/                                 zdjęcia oryginału – tylko lokalnie (.gitignore)
```

```bash
python3 fizyka/fale/tools/generuj_prace.py
# potem PDF przez Chrome headless i podgląd PNG – patrz AGENTS.md
```

Nowy wariant: zmień `WARIANT` i dane w `tools/generuj_prace.py` (poprzedni wariant zostaje
w gotowych HTML/PDF), dopisz wiersz do historii wariantów.
