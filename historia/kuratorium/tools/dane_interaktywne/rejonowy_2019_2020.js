// Dane testu interaktywnego — oryginalny arkusz etapu rejonowego 2019/2020 (KO Bydgoszcz, 28.11.2019), format jak
// tools/przyklad_testu_interaktywnego.js. Wszystkie zadania I–XIX w oryginalnej kolejności i punktacji, odpowiedzi z oficjalnego
// klucza (referencje/arkusze/2019-2020-rejonowy-historia-k.pdf). Zadania otwarte (wpisywanie) zamieniono na wybór z listy –
// poprawną odpowiedzią jest zawsze odpowiedź z klucza (wyjątki opisano w polu note). Zadania II, V, VII i XVII przeniesiono
// bez zmian z output/test_rejonowy_wariant_R2_interaktywny.html.
// Polecenia z KARTY ODPOWIEDZI (zad. VI, VIII, XII, XIII, XIV, XVI) nie zachowały się w opublikowanym PDF-ie – odtworzono je
// na podstawie klucza, tak aby odpowiedź z klucza była jedyną poprawną.
//   python3 tools/zbuduj_test_interaktywny.py tools/dane_interaktywne/rejonowy_2019_2020.js --out output/test_rejonowy_2019_2020_interaktywny.html
const META = {
  wariant: "2019/2020",
  konkurs: "Wojewódzki Konkurs Przedmiotowy z Historii",
  etap: "Etap II – rejonowy",
  zakres: "od starożytności do powstania styczniowego (zakres arkusza 2019/2020)",
  czas_min: 90,
  opis: "Oryginalny arkusz etapu rejonowego Kuratorium Oświaty w Bydgoszczy z 28 listopada 2019 r. (19 zadań, 100 p., " +
    "90 minut – dawny format z odpowiedziami wpisywanymi do karty odpowiedzi). Kolejność zadań, ich treść i punktacja bez zmian; " +
    "zadania otwarte (uzupełnianie tekstu, tabel i krzyżówek, wpisywanie nazw, diagram) zamieniono na wybór z listy, a poprawną " +
    "odpowiedzią jest odpowiedź z oficjalnego klucza. Pytania z karty odpowiedzi, której nie ma w opublikowanym arkuszu " +
    "(zad. VI, VIII, XII, XIII, XIV, XVI), odtworzono na podstawie klucza. Ilustracje pochodzą z PDF-u arkusza, źródła podano " +
    "przy ilustracjach. To nie jest oficjalny arkusz konkursowy."
};
const IMG = {
  mapa_odkrycia: "assets/rejonowy_1920_mapa_odkrycia.jpg",
  obrazy: "assets/rejonowy_1920_obrazy.jpg",
  budowle: "assets/rejonowy_1920_budowle.jpg",
  rzezby: "assets/rejonowy_1920_rzezby.jpg",
  drzewo: "assets/rejonowy_1920_drzewo.jpg",
  matejko: "assets/rejonowy_1920_matejko.jpg",
  formacje: "assets/rejonowy_1920_formacje.jpg",
  mapa_ksiestwo: "assets/rejonowy_1920_mapa_ksiestwo.jpg"
};
const fig = (img, cls, alt) => '<figure class="' + cls + '"><img alt="' + alt + '" src="' + IMG[img] + '"></figure>';
const SRC = "2019/2020, zad. ";

const TASKS = [
  { sec: "HISTORIA POWSZECHNA" },
  { id: "I", src: SRC + "I", pts: 5, area: "P",
    lead: "Uzupełnij poniższy tekst. Przy odpowiednich cyfrach wybierz brakujące słowa.",
    parts: [{ t: "gaptext",
      text: "Władcy starożytnego Egiptu sprawowali władzę {0}. Uważano ich za synów boga {1}. Egipcjanie wierzyli w wielu bogów. " +
        "Ich religia miała charakter {2}. Bogowie mieli postać {3} – przedstawiano ich pod postacią ludzką z głowami zwierząt. " +
        "Egipcjanie wierzyli w życie pozagrobowe. Władcą świata podziemnego był bóg {4}.",
      gaps: [
        { opts: ["demokratyczną", "despotyczną", "parlamentarną"], a: 1 },
        { opts: ["Marduka", "Zeusa", "Ra (Re)"], a: 2 },
        { opts: ["politeistyczny", "monoteistyczny", "dualistyczny"], a: 0 },
        { opts: ["bezpostaciową", "geometryczną", "zoomorficzną"], a: 2 },
        { opts: ["Amon", "Ozyrys", "Ptah"], a: 1 }
      ] }],
    note: "Odpowiedzi z klucza: despotyczną, Ra (Re), politeistyczny, zoomorficzną, Ozyrys. Postać ludzką z głową zwierzęcia " +
      "nazywa się też antropozoomorficzną – klucz przyjmuje „zoomorficzną”, dlatego wśród opcji nie ma „antropomorficznej”." },

  { id: "II", src: SRC + "II", pts: 7, area: "P",
    lead: "Przyporządkuj wyrażenia z poniższej ramki do starożytnego Rzymu albo do starożytnych Aten.",
    html: '<div class="box">ostracyzm • patrycjusze • Senat • strateg • konsul • trybun ludowy • Rada Pięciuset</div>',
    parts: [
      ["ostracyzm", 1], ["patrycjusze", 0], ["Senat", 0], ["strateg", 1],
      ["konsul", 0], ["trybun ludowy", 0], ["Rada Pięciuset", 1]
    ].map(([q, a]) => ({ t: "radio", inline: true, q, opts: ["Rzym", "Ateny"], a })),
    note: "Rzym: konsul, trybun ludowy, Senat, patrycjusze. Ateny: ostracyzm, strateg, Rada Pięciuset. W arkuszu źródłowym wyrażenia wpisywało się do tabeli." },

  { id: "III", src: SRC + "III", pts: 5, area: "P",
    lead: "Rozwiąż krzyżówkę – do każdego określenia wybierz właściwe hasło.",
    parts: [
      ["1. Tytuł następcy Mahometa, świeckiego i religijnego przywódcy społeczności muzułmańskiej;", ["sułtan", "kalif", "wezyr", "szejk"], 1],
      ["2. Ornament ze stylizowanych motywów roślinnych i geometrycznych o układzie symetrycznym.", ["mozaika", "witraż", "arabeska", "fresk"], 2],
      ["3. Imię boga w religii islamskiej.", ["Allach", "Jahwe", "Brahma", "Ahura Mazda"], 0],
      ["4. Święta księga wyznawców islamu.", ["Talmud", "Awesta", "Wedy", "Koran"], 3],
      ["5. Świątynia wyznawców islamu.", ["synagoga", "meczet", "minaret", "pagoda"], 1]
    ].map(([q, opts, a]) => ({ t: "select", q, opts, a })),
    note: "Klucz: KALIF, ARABESKI (w kratkach krzyżówki), ALLACH, KORAN, MECZET. Wyróżnione litery tworzą hasło ISLAM, " +
      "za które arkusz nie przyznawał osobnego punktu." },

  { id: "IV", src: SRC + "IV", pts: 5, area: "P",
    lead: "Poniżej znajduje się pięć zdań dotyczących kultury średniowiecza. Oceń ich prawdziwość. Zaznacz „Prawda” lub „Fałsz”.",
    parts: [
      ["1. Pierwsze uniwersytety w Europie Zachodniej powstały w XIV wieku.", false],
      ["2. Siedem sztuk wyzwolonych składało się z dwóch stopni: trivium i quadrivium.", true],
      ["3. Pierwszym zakonem utworzonym w średniowieczu był zakon benedyktynów.", true],
      ["4. Stylem architektonicznym charakterystycznym dla średniowiecza był klasycyzm.", false],
      ["5. We Francji wędrownych poetów i muzyków nazywano trubadurami.", true]
    ].map(([q, a]) => ({ t: "tf", q, a })),
    note: "1 – pierwsze uniwersytety (Bolonia, Paryż, Oksford) powstały w XI–XIII w. 3 – zakon benedyktynów założył " +
      "św. Benedykt z Nursji ok. 529 r. (Monte Cassino); klucz uznaje go za pierwszy zakon średniowiecza. " +
      "4 – dla średniowiecza charakterystyczne były style romański i gotycki; klasycyzm to XVIII w." },

  { id: "V", src: SRC + "V", pts: 5, area: "P",
    lead: "Poniżej znajduje się 5 pytań, do których przygotowano po cztery odpowiedzi, z których tylko jedna jest prawdziwa. Zaznacz prawidłową odpowiedź.",
    parts: [
      ["1. Kultura renesansu powstała pod koniec XIV wieku na terenie:", ["Włoch (Italii),", "Niemiec,", "Francji,", "Anglii."], 0, false],
      ["2. Nazwa „odrodzenie” oznacza, że w tym czasie artyści sięgali do elementów kultury:", ["średniowiecznej,", "starożytnej,", "bizantyjskiej,", "arabskiej."], 1, false],
      ["3. Humanistą w okresie renesansu był człowiek, który:", ["interesował się życiem człowieka i jego sprawami,", "pomagał ludziom w trudnych chwilach,", "zajmował się opisywaniem świata przyrody,", "studiował teologię."], 0, true],
      ["4. Erazm z Rotterdamu jest autorem dzieła:", ["„Umowa społeczna”,", "„O duchu praw”,", "„Pochwała głupoty”,", "„Kodeks Atlantycki”."], 2, false],
      ["5. Autorem obrazu „Mona Lisa” jest:", ["Michał Anioł,", "Rafael Santi,", "Donato Bramante,", "Leonardo da Vinci."], 3, false]
    ].map(([q, o, a, col]) => ({ t: "radio", q, opts: lettered(o), a, col })) },

  { id: "VI", src: SRC + "VI", pts: 5, area: "P",
    lead: "Przeanalizuj poniższą mapę i korzystając z własnej wiedzy uzupełnij zdania znajdujące się pod mapą.",
    html: fig("mapa_odkrycia", "", "Mapa do zadania VI") + '<p class="source"><i>Źródło: http://pg-historia.idsl.pl/Ciekawostki.htm</i></p>',
    parts: [
      { t: "select", q: "1. Mapa przedstawia wielkie odkrycia geograficzne z przełomu wieków:", opts: ["XIII/XIV", "XIV/XV", "XV/XVI", "XVI/XVII"], a: 2 },
      { t: "select", q: "2. Trasę wyprawy Vasco da Gamy, która w 1498 r. dotarła drogą morską do Indii, oznaczono na mapie literą:", opts: ["A", "B", "C", "D"], a: 2 },
      { t: "select", q: "3. Trasę wyprawy, która w 1492 r. dotarła do wysp Ameryki Środkowej, oznaczono na mapie literą:", opts: ["A", "B", "C", "D"], a: 0 },
      { t: "select", q: "4. Trasę wyprawy, której uczestnicy jako pierwsi opłynęli kulę ziemską (1519–1522), oznaczono na mapie literą:", opts: ["A", "B", "C", "D"], a: 1 },
      { t: "select", q: "5. Literą A oznaczono trasę wyprawy:", opts: ["Bartłomieja Diaza", "Ferdynanda Magellana", "Krzysztofa Kolumba", "Vasco da Gamy"], a: 2 }
    ],
    note: "Klucz: 1. XV/XVI; 2. C; 3. A; 4. B; 5. Krzysztofa Kolumba. A – Kolumb (1492), B – Magellan (1519–1522), " +
      "C – Vasco da Gama (1497–1499). Zdania z karty odpowiedzi nie zachowały się w opublikowanym arkuszu – odtworzono je na podstawie klucza." },

  { id: "VII", src: SRC + "VII", pts: 6, area: "P",
    lead: "Poniżej znajdują się informacje dotyczące ważnych wydarzeń w nowożytnej historii świata i Europy. Z każdego przykładu wybierz wydarzenie pierwsze i ostatnie.",
    parts: [
      ["1. WOJNA O NIEPODLEGŁOŚĆ USA – XVIII WIEK", ["„bostońskie picie herbaty”,", "ogłoszenie „Deklaracji niepodległości”,", "pokój paryski,", "bitwa pod Savannah."], 0, 2],
      ["2. REWOLUCJA FRANCUSKA – XVIII WIEK", ["śmierć Ludwika XVI,", "zdobycie Bastylii,", "dyktatura jakobinów,", "utworzenie Dyrektoriatu."], 1, 3],
      ["3. EPOKA NAPOLEOŃSKA – XIX WIEK", ["wyprawa na Rosję,", "bitwa pod Austerlitz,", "zesłanie Napoleona na Wyspę św. Heleny,", "bitwa pod Lipskiem."], 1, 2]
    ].map(([title, o, first, last]) => ({ t: "gaptext",
      text: "<strong>" + title + "</strong><br>" + lettered(o).join("<br>") + "<br>Pierwsze: {0} &nbsp; Ostatnie: {1}",
      gaps: [{ opts: lettered(o), a: first }, { opts: lettered(o), a: last }] })),
    note: "USA: 1773 → 1783. Francja: 1789 → 1795. Epoka napoleońska: 1805 → 1815." },

  { id: "VIII", src: SRC + "VIII", pts: 5, area: "P",
    lead: "Przeczytaj uważnie fragment dzieła „O duchu praw” Karola Monteskiusza i odpowiedz na pytania znajdujące się pod tekstem.",
    html: '<div class="quote"><p><i>„W każdym państwie istnieją trzy rodzaje władzy: władza prawodawcza, władza wykonawcza rzeczy ' +
      "należących do praw narodu i władza wykonawcza rzeczy należących do prawa cywilnego. Mocą pierwszej władca albo prawodawca " +
      "stanowi prawa na jakiś czas albo na zawsze i poprawia albo usuwa te, które istnieją. Mocą drugiej wydaje wojnę lub zawiera " +
      "pokój, wysyła lub przyjmuje poselstwa, umacnia bezpieczeństwo, uprzedza najazdy. Mocą trzeciej karze zbrodnie lub sądzi " +
      "spory poddanych. Tę ostatnią władzę można nazwać sądową, drugą zaś po prostu władzą wykonawczą państwa (…)”</i></p></div>" +
      '<p class="source"><i>Źródło: „Wiedza o społeczeństwie – zakres podstawowy i rozszerzony. Materiały źródłowe dla liceum ' +
      "ogólnokształcącego, liceum profilowanego i technikum”, Wydawnictwo OPERON, Gdynia 2005, s.38.</i></p>",
    parts: [
      { t: "select", q: "1. Autor dzieła żył w wieku:", opts: ["XV", "XVI", "XVIII", "XIX"], a: 2 },
      ...[["2a. Kompetencje władzy prawodawczej według autora:", 2],
          ["2b. Kompetencje władzy wykonawczej według autora:", 0],
          ["2c. Kompetencje władzy sądowej według autora:", 1]
      ].map(([q, a]) => ({ t: "radio", q, a, opts: lettered([
        "wydaje wojnę lub zawiera pokój, wysyła lub przyjmuje poselstwa, umacnia bezpieczeństwo, uprzedza najazdy",
        "karze zbrodnie lub sądzi spory poddanych",
        "stanowi prawa, poprawia albo usuwa te, które istnieją"]) })),
      { t: "select", q: "3. Zasadę podziału władz zastosowano po raz pierwszy w konstytucji:", opts: ["Polski (3 maja)", "Francji", "Stanów Zjednoczonych (USA)", "Księstwa Warszawskiego"], a: 2 }
    ],
    note: "Klucz: 1. XVIII w. (Monteskiusz, 1689–1755; „O duchu praw” – 1748); 2. prawodawcza – stanowi prawa, poprawia albo usuwa " +
      "istniejące; wykonawcza – wydaje wojnę lub zawiera pokój, wysyła lub przyjmuje poselstwa, umacnia bezpieczeństwo, uprzedza " +
      "najazdy; sądowa – karze zbrodnie lub sądzi spory poddanych (1 p. za każdą władzę); 3. konstytucja USA (1787). " +
      "Pytania z karty odpowiedzi odtworzono na podstawie klucza; w pyt. 1 pominięto opcję „XVII”, bo Monteskiusz urodził się w 1689 r." },

  { id: "IX", src: SRC + "IX", pts: 4, area: "P",
    lead: "Uzupełnij poniższy tekst, wybierając w miejsca wykropkowane właściwe informacje.",
    parts: [{ t: "gaptext",
      text: "Wystąpienia rewolucyjne w Europie w latach 1848 – 49 nazywa się {0} Wśród wielu przyczyn wymienia się: głód, kryzys " +
        "gospodarczy, żądania swobód obywatelskich, zniesienia absolutyzmu. Pierwszym państwem, w którym doszło do wystąpień " +
        "ludności w lutym 1848 roku była {1} Walkę o niepodległość podjęli Węgrzy, którzy chcieli uwolnić się spod panowania {2}. " +
        "Hasła zjednoczenia kraju pojawiły się w czasie wystąpień rewolucyjnych w państwach niemieckich i we {3}",
      gaps: [
        { opts: ["Świętym Przymierzem", "Wiosną Ludów", "Komuną Paryską"], a: 1 },
        { opts: ["Francja", "Austria", "Prusy"], a: 0 },
        { opts: ["rosyjskiego", "tureckiego", "austriackiego"], a: 2 },
        { opts: ["Włoszech", "Szwecji", "Hiszpanii"], a: 0 }
      ] }],
    note: "Klucz: Wiosną Ludów; Francja (rewolucja lutowa w Paryżu); austriackiego (Habsburgów); Włoszech." },

  { id: "X", src: SRC + "X", pts: 3, area: "P",
    lead: "Odpowiedz na pytania umieszczone przy ilustracjach – zaznacz właściwą literę.",
    parts: [
      ["obrazy", "1. Który obraz namalowany został w epoce renesansu?", 1],
      ["budowle", "2. Którą budowlę wzniesiono w stylu barokowym?", 0],
      ["rzezby", "3. Która rzeźba powstała w średniowieczu?", 1]
    ].map(([img, q, a]) => ({ t: "radio", q: q + fig(img, "", q), opts: ["A", "B"], a })),
    note: "1 – B: Rafael Santi, „Madonna ze szczygłem” (renesans); A – P. Picasso, „Stary gitarzysta” (XX w.). " +
      "2 – A: fasada bazyliki św. Piotra w Rzymie (C. Maderno, barok); B – kościół romański. " +
      "3 – B: średniowieczna figura Madonny z Dzieciątkiem; A – „Pietà” Michała Anioła (renesans)." },

  { sec: "HISTORIA POLSKI" },
  { id: "XI", src: SRC + "XI", pts: 5, area: "L",
    lead: "Dokończ poniższe zdania, wybierając imiona postaci historycznych. KTO BYŁ PIERWSZYM:",
    parts: [
      ["1. misyjnym biskupem na ziemiach polskich,", ["Radzim Gaudenty", "Jordan", "Unger", "Wojciech"], 1],
      ["2. kronikarzem, który spisał najdawniejsze dzieje Polski,", ["Wincenty Kadłubek", "Jan Długosz", "Gall Anonim", "Janko z Czarnkowa"], 2],
      ["3. historycznym władcą Polski,", ["Popiel", "Piast Kołodziej", "Bolesław Chrobry", "Mieszko I"], 3],
      ["4. królem Polski,", ["Mieszko I", "Bolesław Chrobry", "Mieszko II", "Bolesław Śmiały"], 1],
      ["5. księciem senioralnym.", ["Bolesław Kędzierzawy", "Mieszko Stary", "Władysław Wygnaniec", "Bolesław Krzywousty"], 2]
    ].map(([q, opts, a]) => ({ t: "select", q, opts, a })),
    note: "Klucz: Jordan (biskup misyjny od 968 r.), Gall Anonim, Mieszko I, Bolesław Chrobry (koronacja 1025 r.), " +
      "Władysław Wygnaniec (senior od 1138 r.)." },

  { id: "XII", src: SRC + "XII", pts: 8, area: "L",
    lead: "Przeczytaj poniższe informacje o duchownych, którzy żyli w czasach rządów dynastii Piastów. Następnie, korzystając " +
      "z własnej wiedzy i informacji z tekstów uzupełnij tabelę – dla każdej informacji wybierz właściwą odpowiedź.",
    html: '<div class="quote"><p><b><i>1. (956 – 997), czeski duchowny katolicki, biskup praski, benedyktyn, misjonarz, męczennik, ' +
      "święty Kościoła katolickiego, apostoł Prusów, patron Polski.</i></b></p><p><b><i>2. (1030 – 1079), polski duchowny, biskup " +
      "krakowski, męczennik, święty Kościoła katolickiego oraz jeden z głównych patronów Polski.</i></b></p></div>" +
      '<p class="source"><i>Źródło: https://pl.wikipedia.org</i></p>',
    parts: [
      ["Jak miał na imię duchowny?", ["Bruno", "Jordan", "Stanisław", "Wojciech"], 3, 2],
      ["W którym wieku żył?", ["IX wiek", "X wiek", "XI wiek", "XII wiek"], 1, 2],
      ["Za panowania którego władcy z dynastii Piastów zginął?", ["Mieszko I", "Bolesław Chrobry", "Mieszko II", "Bolesław Śmiały", "Władysław Herman"], 1, 3],
      ["Ile lat żył duchowny?", ["37 lat", "41 lat", "45 lat", "49 lat"], 1, 3]
    ].flatMap(([q, opts, a1, a2]) => [
      { t: "select", q: "Informacja 1 – " + q, opts, a: a1 },
      { t: "select", q: "Informacja 2 – " + q, opts, a: a2 }
    ]),
    note: "Klucz: 1 – Wojciech, X wiek, Bolesław Chrobry, 41 lat (997 − 956); 2 – Stanisław, XI wiek, Bolesław Śmiały, " +
      "49 lat (1079 − 1030). Tabela z karty odpowiedzi odtworzona na podstawie klucza." },

  { id: "XIII", src: SRC + "XIII", pts: 5, area: "L",
    lead: "Przeanalizuj fragment drzewa genealogicznego Jagiellonów i odpowiedz na pytania znajdujące się pod drzewem.",
    html: fig("drzewo", "", "Fragment drzewa genealogicznego Jagiellonów") +
      '<p class="source"><i>(Źródło: http://pl.wikipedia.org/wiki/Drzewo_genealogiczne_Jagiellon%C3%B3w )</i></p>',
    parts: [
      { t: "select", q: "1. Kto był żoną Kazimierza IV Jagiellończyka?", opts: ["Zofia Holszańska", "Jadwiga Jagiellonka", "Elżbieta Rakuszanka", "Barbara Jagiellonka"], a: 2 },
      { t: "select", q: "2. Ile dzieci miał Kazimierz IV Jagiellończyk?", opts: ["11", "12", "13", "14"], a: 2 },
      { t: "select", q: "3. Ilu synów Kazimierza IV Jagiellończyka zostało królami Polski?", opts: ["1", "2", "3", "4"], a: 2 },
      { t: "select", q: "4. Ile lat miał Fryderyk Jagiellończyk w chwili śmierci?", opts: ["27", "34", "41", "45"], a: 1 },
      { t: "select", q: "5. Ile lat żył święty Kazimierz (licząc różnicę między rokiem śmierci a rokiem urodzenia)?", opts: ["19", "26", "33", "40"], a: 1 }
    ],
    note: "Klucz: 1. Elżbieta Rakuszanka; 2. 13 dzieci; 3. trzech synów – Jan I Olbracht, Aleksander i Zygmunt I Stary " +
      "(Władysław II Jagiellończyk był królem Czech i Węgier); 4. 34 lata; 5. 26 lat. Pytania z karty odpowiedzi nie zachowały się – " +
      "odtworzono je tak, by pasowały do klucza: 34 lata to wiek Fryderyka (27 IV 1468 – 14 III 1503); 26 lat to różnica 1484 − 1458 " +
      "dla św. Kazimierza (w pełnych latach żył 25 lat i 5 miesięcy), stąd doprecyzowanie w treści pytania 5." },

  { id: "XIV", src: SRC + "XIV", pts: 5, area: "L",
    lead: "Poniżej znajduje się ilustracja przedstawiająca obraz Jana Matejki <i>„Potęga Rzeczypospolitej u zenitu”</i>. " +
      "Korzystając z własnej wiedzy uzupełnij zdania znajdujące się pod ilustracją.",
    html: fig("matejko", "", "Jan Matejko, Potęga Rzeczypospolitej u zenitu") +
      '<p class="source"><i>Źródło: https://pl.wikipedia.org/wiki/Wolna_elekcja</i></p>',
    parts: [
      { t: "select", q: "1. Obraz przedstawia pierwszą wolną elekcję, która odbyła się w roku:", opts: ["1569", "1572", "1573", "1576"], a: 2 },
      { t: "select", q: "2. Na pierwszego króla elekcyjnego wybrano:", opts: ["Stefana Batorego", "Henryka Walezego", "Zygmunta III Wazę", "Władysława IV Wazę"], a: 1 },
      { t: "select", q: "3. Wybrany król pochodził z:", opts: ["Węgier", "Szwecji", "Austrii", "Francji"], a: 3 },
      { t: "select", q: "4. Przed koronacją król musiał zaprzysiąc prawa, które od jego imienia nazwano:", opts: ["artykułami henrykowskimi", "pacta conventa", "konstytucją nihil novi", "przywilejem koszyckim"], a: 0 },
      { t: "select", q: "5. Po ucieczce króla z Polski na tron wybrano:", opts: ["Zygmunta III Wazę", "Michała Korybuta Wiśniowieckiego", "Jana III Sobieskiego", "Stefana Batorego"], a: 3 }
    ],
    note: "Klucz: 1573; Henryka Walezego; Francji; artykuły henrykowskie; Stefana Batorego (1576). Zdania z karty odpowiedzi " +
      "odtworzono na podstawie klucza; w pyt. 4 pacta conventa to osobny dokument przysięgany przez każdego elekta, " +
      "ale tylko artykuły nazwano od imienia Henryka." },

  { id: "XV", src: SRC + "XV", pts: 7, area: "L",
    lead: "Rozwiąż krzyżówkę – do każdego opisu wybierz właściwe nazwisko (w ostatnim imię), a następnie wybierz hasło razem z jego wyjaśnieniem.",
    parts: [
      ...[
        ["1. (1560 – 1621) – uczestnik wojen ze Szwecją, Moskwą i Turcją; pokonał wojska szwedzkie w bitwie pod Kircholmem, na czele wojsk wiernych królowi pokonał rokoszan w bitwie pod Guzowem; dowodził wojskami polskimi w początkowej fazie obrony Chocimia.", 3],
        ["2. (1547 – 1620) – uczestnik wypraw na Mołdawię i Wołoszczyznę, walk z Kozakami, Szwedami, zwyciężył przeważające liczebnie wojska moskiewskie pod Kłuszynem; poniósł porażkę w bitwie z Turkami pod Cecorą i zginął podczas odwrotu.", 6],
        ["3. (1763-1813) – karierę wojskową rozpoczął w 1780 roku w armii austriackiej; w 1789 roku wstąpił do wojska polskiego, otrzymał stopień generała majora; brał udział w wojnie polsko-rosyjskiej 1792, dowodził wojskami w bitwie pod Zieleńcami; brał udział w powstaniu kościuszkowskim; po jego upadku na emigracji.", 2],
        ["4. (1616 – 1667) – uczestnik wojen przeciw Kozakom; jeden z czołowych dowódców polskich w okresie potopu; stanął na czele rokoszu, który przerodził się w wojnę domową(1665 – 1666), mimo zwycięstwa nie miał dość sił, by zdetronizować króla; udał się na emigrację, gdzie zmarł.", 5],
        ["5. (1599 – 1665) – słynny dowódca doby potopu, był jednym z niewielu, którzy nie przeszli na stronę Karola Gustawa; bronił przez miesiąc Krakowa przed Szwedami, a po poddaniu miasta wyszedł z niego bez składania broni i zorganizował dalsze działania przeciw najeźdźcy.", 0]
      ].map(([q, a]) => ({ t: "select", q, a,
        opts: ["Czarniecki", "Jabłonowski", "Poniatowski", "Chodkiewicz", "Koniecpolski", "Lubomirski", "Żółkiewski"] })),
      { t: "select", q: "6. (1629 – 1696) – hetman polny koronny, po zwycięstwie nad wojskami tatarsko-kozackimi w bitwie pod Podhajcami mianowany hetmanem wielkim koronnym; pokonał Turków pod Chocimiem; jako król dowodził wojskami polskimi w bitwie pod Wiedniem (podaj imię).",
        opts: ["Michał", "Jan", "Stefan", "August"], a: 1 },
      { t: "radio", q: "Hasło krzyżówki i jego wyjaśnienie:", opts: lettered([
        "KANCLERZ – urzędnik, który w imieniu króla kierował kancelarią i polityką zagraniczną",
        "HETMAN – urzędnik, który w imieniu króla zarządzał skarbem państwa",
        "HETMAN – osoba, która w imieniu króla dowodziła całością lub częścią wojsk",
        "STAROSTA – urzędnik, który w imieniu króla zarządzał dobrami królewskimi"]), a: 2 }
    ],
    note: "Klucz: CHODKIEWICZ, ŻÓŁKIEWSKI, PONIATOWSKI, LUBOMIRSKI, CZARNIECKI, JAN; hasło HETMAN – osoba, która w imieniu króla " +
      "dowodziła całością lub częścią wojsk (6 p. za hasła krzyżówki + 1 p. za hasło z wyjaśnieniem)." },

  { id: "XVI", src: SRC + "XVI", pts: 5, area: "L",
    lead: "Poniżej umieszczono trzy ilustracje przedstawiające żołnierzy Rzeczpospolitej szlacheckiej. Przy odpowiednich literach wybierz nazwy formacji i uzupełnij zdania.",
    html: fig("formacje", "", "Ilustracje A, B, C do zadania XVI"),
    parts: [
      ...["A", "B", "C"].map((l, i) => ({ t: "select", q: "Formacja przedstawiona na ilustracji " + l + ":",
        opts: ["dragonia", "husaria", "kosynierzy", "piechota wybraniecka", "pancerni"], a: [1, 3, 2][i] })),
      { t: "select", q: "Najwcześniej utworzono wojska przedstawione na ilustracji:", opts: ["A", "B", "C"], a: 0 },
      { t: "select", q: "Pierwsze oddziały (chorągwie) tej formacji powołano w czasach króla:",
        opts: ["Stefana Batorego", "Aleksandra Jagiellończyka", "Zygmunta III Wazy", "Stanisława Augusta Poniatowskiego"], a: 1 }
    ],
    note: "Klucz: A – husaria, B – piechota wybraniecka, C – kosynierzy; „Najwcześniej utworzono wojska przedstawione na ilustracji B. " +
      "Powstało ono w czasach króla Stefana Batorego”. <b>Poprawka klucza:</b> piechotę wybraniecką utworzył Stefan Batory w 1578 r., " +
      "ale husaria jest starsza – najstarszy zapis o zaciągu husarzy pochodzi z 1500 r., a sejm 1503 r. (za Aleksandra " +
      "Jagiellończyka) powołał pierwsze chorągwie husarskie; za Batorego husaria przekształcała się dopiero w ciężką jazdę. " +
      "Kosynierzy – 1794 r. Dlatego tu poprawne są A i Aleksander Jagiellończyk (opcji „Jan I Olbracht” celowo nie podano, " +
      "bo zapis z 1500 r. przypada na jego panowanie). Źródło: https://pl.wikipedia.org/wiki/Husaria" },

  { id: "XVII", src: SRC + "XVII", pts: 7, area: "L",
    lead: "Uzupełnij diagram. Wybierz wydarzenia tak, aby razem z rozbiorami Polski tworzyły ciąg chronologiczny.",
    html: '<ul class="list"><li>1. powstanie kościuszkowskie;</li><li>2. konfederacja barska;</li><li>3. sejm grodzieński;</li><li>4. abdykacja Stanisława Augusta Poniatowskiego;</li><li>5. powstanie Szkoły Rycerskiej;</li><li>6. powstanie Komisji Edukacji Narodowej;</li><li>7. obrady Sejmu Wielkiego.</li></ul>',
    parts: [{ t: "gaptext",
      text: "{0} → {1} → <span class=\"chip\">I ROZBIÓR POLSKI (1772)</span> → {2} → {3} → <span class=\"chip\">II ROZBIÓR POLSKI (1793)</span> → {4} → {5} → <span class=\"chip\">III ROZBIÓR POLSKI (1795)</span> → {6}",
      gaps: [4, 1, 5, 6, 2, 0, 3].map(a => ({ a, opts: ["1. powstanie kościuszkowskie", "2. konfederacja barska", "3. sejm grodzieński", "4. abdykacja Stanisława Augusta", "5. powstanie Szkoły Rycerskiej", "6. powstanie KEN", "7. obrady Sejmu Wielkiego"] })) }],
    note: "Szkoła Rycerska 1765 → konfederacja barska 1768 → I rozbiór → KEN 1773 → Sejm Wielki 1788–1792 → II rozbiór → sejm grodzieński 1793 → powstanie kościuszkowskie 1794 → III rozbiór → abdykacja 1795." },

  { id: "XVIII", src: SRC + "XVIII", pts: 5, area: "L",
    lead: "Przeczytaj tekst i przeanalizuj mapę umieszczoną poniżej. Następnie korzystając z informacji w nich zawartych i własnej wiedzy odpowiedz na pytania znajdujące się pod mapką.",
    html: '<div class="quote"><p class="qt">Traktat zawarty między Francją i Rosją w Tylży.<br>Art. V</p><p><b><i>Prowincje, które ' +
      "w dniu 1 stycznia 1772 r. należały do dawnego Królestwa Polskiego, a które potem w różnych okresach przeszły pod panowanie " +
      "pruskie, będą (…) we władaniu Jego Królewskiej Mości Króla Saskiego tytułem pełnej własności i suwerenności po nazwą " +
      "Księstwa Warszawskiego i będą rządzone według konstytucji, które zabezpieczając wolność i przywileje ludów księstwa, dadzą " +
      "się pogodzić ze spokojem państw sąsiednich.</i></b></p></div>" +
      '<p class="source">Źródło: <i>Teksty źródłowe do nauki historii w szkole</i>, nr 26, Państwowe Zakłady Wydawnictw Szkolnych, Warszawa 1960, s. 33.</p>' +
      fig("mapa_ksiestwo", "", "Mapa do zadania XVIII") + '<p class="source"><i>Źródło: http://wlaczpolske.pl/index.php?etap=10&amp;i=1315</i></p>',
    parts: [
      { t: "select", q: "1. W którym roku został podpisany traktat w Tylży?", opts: ["1805", "1807", "1809", "1812"], a: 1 },
      { t: "select", q: "2. Z ziem którego zaboru miało zostać utworzone Księstwo Warszawskie?", opts: ["rosyjskiego", "austriackiego", "pruskiego"], a: 2 },
      { t: "select", q: "3. Kto miał zostać władcą Księstwa Warszawskiego?", opts: ["car Aleksander I", "król saski", "Napoleon Bonaparte", "król pruski"], a: 1 },
      { t: "select", q: "4. Którą literą zaznaczono na mapie ziemie, o których mowa w traktacie?", opts: ["A", "B"], a: 1 },
      { t: "select", q: "5. W którym roku, decyzją Kongresu Wiedeńskiego, Księstwo zostało zlikwidowane?", opts: ["1813", "1815", "1830", "1831"], a: 1 }
    ],
    note: "Klucz: 1807; zaboru pruskiego; król saski (Fryderyk August); literą B (A – ziemie przyłączone do Księstwa w 1809 r. " +
      "z zaboru austriackiego); 1815." },

  { id: "XIX", src: SRC + "XIX", pts: 3, area: "L",
    lead: "Rozstrzygnij prawdziwość poniższych zdań. Zaznacz „Prawda”, jeśli uważasz, że zdanie jest prawdziwe, lub „Fałsz”, jeśli uważasz, że zdanie jest fałszywe.",
    parts: [
      ["1. Wielka Emigracja miała miejsce po powstaniu listopadowym.", true],
      ["2. Ostatnim polskim powstaniem narodowym w XIX wieku było powstanie krakowskie.", false],
      ["3. Romuald Traugutt był dyktatorem powstania styczniowego.", true]
    ].map(([q, a]) => ({ t: "tf", q, a })),
    note: "2 – powstanie krakowskie wybuchło w 1846 r.; ostatnim powstaniem narodowym XIX w. było powstanie styczniowe (1863–1864)." }
];
