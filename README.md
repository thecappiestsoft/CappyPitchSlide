# CappyPitchSlide

🌐 **Opis, zrzuty ekranu i wskazówki dla nauczycieli:** [CappyPitchSlide na CappySoft.pl](https://cappysoft.pl/2026/12/23/cappypitchslide/)

**Aplikacja: https://app.cappysoft.pl/CappyPitchSlide/**

**Zjeżdżalnia z głosu.** Dziecko śpiewa albo nuci, a na ekranie powstaje zbocze: im wyższy głos, tym wyższa górka. Po linii zjeżdża kapibara na sankach. Tak powstaje pierwszy wykres dziecka: czas biegnie w prawo, wysokość dźwięku w górę.

Dla przedszkola i klas 1–3, z osiami w hercach także dla klas 7–8. Po polsku i angielsku, bez kont, działa offline.

## Jak uruchomić

Otwórz `index.html` w przeglądarce. Nie trzeba nic instalować. Mikrofon najpewniej działa pod adresem https albo z localhost.

## Zabawy

- **Jedź, dokąd chcesz**: głos rysuje zbocze, a mandarynki zachęcają do śpiewania wysoko i nisko.
- **Zaśpiewaj obrazek**: 12 kształtów, od zamarzniętego jeziora po zamek. Kapibara najpierw pokazuje, jak to brzmi.
- **Trasy**: 10 tras z mandarynkami i kamieniami, które zasypuje wysoki głos.
- **Balonowa poczta**: balon leci na piętro, na którym mieszka kapibara o takim głosie.
- **Zgadnij melodię**: z wykresu do dźwięku i z dźwięku do wykresu.
- **Narysuj, zagram**: dziecko rysuje górkę palcem, a kapibara ją nuci i po niej zjeżdża.
- **Dwie kapibary**: wzór i próba na tych samych osiach.
- **Cicho i głośno**: wysokość i głośność to dwie różne rzeczy.
- **Zamroź jezioro**: jeden równy dźwięk całej klasy.
- **Mój głos**: ekran dopasowuje się do głosu dziecka, klasy albo nauczyciela.

Do tego sześć krain, wioska, która rośnie po każdej zabawie, ubieranie kapibary, wydruk „Mój pierwszy wykres” i karty pracy A4.

Nie ma punktów ani przegranej, a polecenia czyta głos z komputera. W każdą zabawę można grać bez mikrofonu: palcem, myszką albo strzałkami.

## Prywatność

Głos jest tylko mierzony w pamięci komputera. Nic nie jest nagrywane ani wysyłane. W przeglądarce zostają ustawienia, zakres głosu, ukończone zabawy i licznik wioski.

## Dla programistów

Czysty HTML, CSS i JavaScript bez bibliotek. Wysokość dźwięku liczy `js/ucho.js` (YIN i wygładzanie).

- `node tools/test-ucho.js` mierzy rozpoznawanie głosu na sztucznych dźwiękach.
- `node tools/test.js` sprawdza kształty, trasy, zagadki i fizykę sanek.
- `node tools/przegladarka.js` przechodzi aplikację w Chrome ze sztucznym mikrofonem.
- `node tools/ogladanie.js` zapisuje zrzuty ekranów do `tools/out`.

Licencja MIT. © 2026 [CappySoft.pl](https://cappysoft.pl/)

## Program na Windows, macOS i Linux

Gotowe wersje, które działają bez internetu i przeglądarki, są w [wydaniach](https://github.com/thecappiestsoft/CappyPitchSlide/releases/latest). Nie mają płatnego podpisu, więc przy pierwszym uruchomieniu system pokaże ostrzeżenie.

Buduje je GitHub Actions z folderu [`desktop/`](desktop): podnieś wersję w `desktop/package.json`, scal zmianę i dodaj tag z tym samym numerem, np. `v1.0.1`. Paczki trafią do szkicu wydania.
