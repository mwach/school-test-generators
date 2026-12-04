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

## Pliki

```
kwasy.css                          styl (arkusze + klucz)
praca_klasowa_kwasy_grupa_A|B      arkusze (.html źródło, .pdf dostawa)
praca_klasowa_kwasy_klucz          klucz obu grup
tools/generuj_prace.py             generuje 3 pliki HTML + kontrola sumy punktów gr. A (25)
skany/                             zdjęcia oryginału - tylko lokalnie (.gitignore, dane ucznia)
```

```bash
python3 chemia/kwasy/tools/generuj_prace.py
# potem PDF przez Chrome headless i podgląd PNG - patrz AGENTS.md
```
