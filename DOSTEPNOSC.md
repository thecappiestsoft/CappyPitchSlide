# Dostępność – CappyPitchSlide

Cel: WCAG 2.2, poziom AA. Wzorzec: cappy-a11y v1.
Ostatni przegląd: 2026-12-26 (axe-core w Chrome, obsługa klawiaturą sprawdzona skryptem, szerokość 320 px czyli powiększenie 400%, zwiększone odstępy tekstu, czytanie kodu).
Czytnik ekranu (NVDA) i test ręczny: jeszcze nie wykonane.

Błędy WCAG w axe przed i po poprawkach: 60 → 0. Liczone łącznie na wszystkich ekranach, po polsku i angielsku, przy 1280 i 320 px. Test automatyczny wykrywa tylko część problemów.

## Spełnione

- [x] Język strony zmienia się razem z przełącznikiem PL/EN (3.1.1)
- [x] Tytuł z nazwą aplikacji i bieżącego ekranu (2.4.2)
- [x] Jeden nagłówek główny na każdym ekranie, `<main>`, link „Przejdź do treści” (1.3.1, 2.4.1)
- [x] Fokus zostaje na miejscu po przerysowaniu ekranu, a po zmianie ekranu przechodzi na treść (2.4.3)
- [x] Widoczny fokus: niebieska obwódka, co najmniej 3 : 1 na tle strony (2.4.7, 1.4.11)
- [x] Wszystkie zabawy działają z klawiatury, także rysowanie oraz „Cicho i głośno” (2.1.1, 2.1.2, 2.5.7)
- [x] Klawisz P można w ustawieniach ograniczyć do chwil, gdy zaznaczona jest scena (2.1.4)
- [x] Kontrast tekstu co najmniej 4,5 : 1 (1.4.3)
- [x] Scena ma nazwę, stan i podpowiedź klawiszy, a wynik krótki opis wykresu (1.1.1, 4.1.2)
- [x] Bez lektora polecenia dostaje czytnik ekranu; dobra i zła karta są ogłaszane (4.1.3)
- [x] Zaznaczenie i ukończone obrazki mają znak ✓, nie tylko żółte tło (1.4.1)
- [x] „Mniej ruchu” w ustawieniach zatrzymuje ozdobne animacje, a reakcje na głos i klawisze zostają (2.2.2)
- [x] Powiększenie 400% (320 px) bez przewijania strony w poziomie (1.4.10)
- [x] Zwiększone odstępy tekstu nie psują układu (1.4.12)
- [x] Cele kliknięcia co najmniej 24 px (2.5.8)

## Do zrobienia

- [ ] Polecenia czytane na głos nie mają napisów na scenie. Dla dzieci niesłyszących przydałby się krótki napis, jak w CappyEchoCave (1.1.1).
- [ ] Test z NVDA i test ręczny klawiaturą.

## Znane ograniczenia

- Kształt narysowanej linii czytnik podaje w skrócie: czas i miejsce najwyższego dźwięku.
- Czytnik ekranu na głośnikach może przeszkadzać mikrofonowi. Pomagają słuchawki.

## Zgłaszanie problemów

Problemy z dostępnością: zakładka Issues w tym repozytorium albo kontakt przez cappysoft.pl.
