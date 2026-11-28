// Dane testu interaktywnego — format jak w tools/przyklad_testu_interaktywnego.js.
// Oryginalny arkusz etapu rejonowego 2023/2024 (KO Bydgoszcz, 17.01.2024), wszystkie zadania I–XIX bez zmian;
// odpowiedzi z oficjalnego klucza (referencje/arkusze/2023-2024-rejonowy-historia-k.pdf, zaznaczenia kolorem).
// Zadania IV, V, VI, VIII, XIII, XVI, XVII przejęto z wariantu R1, a III, XII, XIX z wariantu R2 (te same dane i ilustracje).
//   python3 tools/zbuduj_test_interaktywny.py tools/dane_interaktywne/rejonowy_2023_2024.js --out output/test_rejonowy_2023_2024_interaktywny.html
const META = {
  wariant: "2023/2024",
  konkurs: "Wojewódzki Konkurs Przedmiotowy z Historii",
  etap: "Etap II – rejonowy",
  zakres: "działy I–XXI (do powstania styczniowego)",
  czas_min: 60,
  opis: "Oryginalny arkusz etapu rejonowego Kuratorium Oświaty w Bydgoszczy z 17 stycznia 2024 r. – wszystkie zadania " +
    "I–XIX w oryginalnej kolejności i punktacji. Treść zadań i kolejność odpowiedzi bez zmian (poprawiono tylko oczywiste " +
    "literówki, odnotowane w uwagach), odpowiedzi zgodne z oficjalnym kluczem (kuratorium.bydgoszcz.pl). Ilustracje pochodzą " +
    "z PDF-u arkusza, źródła podano przy ilustracjach. To nie jest oficjalny arkusz konkursowy."
};
const IMG = {
  ikona: "assets/rejonowy_R2_ikona.jpg",
  frankowie: "assets/rejonowy_R1_imperium_frankow.jpg",
  ratusz: "assets/rejonowy_2324_ratusz_poznan.jpg",
  potop: "assets/rejonowy_R1_potop_szwedzki.jpg"
};
const SRC = "2023/2024, zad. ";
const TF_LEAD = "Przeczytaj je uważnie, a następnie rozstrzygnij, czy zdanie jest prawdziwe czy fałszywe.";
const ABCD_LEAD = "Poniżej znajduje się 10 pytań, do których przygotowano po cztery odpowiedzi. Tylko jedna jest prawdziwa. " +
  "Zaznacz literę oznaczającą prawidłową odpowiedź.";
const TD = 'style="border:1px solid #999;padding:4px 8px;vertical-align:top"';

const TASKS = [
  { id: "I", src: SRC + "I", pts: 4, area: "P",
    lead: "Poniżej znajduje się pięć zdań dotyczących rewolucji neolitycznej. " + TF_LEAD,
    parts: [
      ["1. Rewolucja neolityczna – proces przechodzenia ludzkości od osiadłego do koczowniczego trybu życia.", false],
      ["2. Rewolucja neolityczna rozpoczęła się ok. 10 tys. lat p.n.e. wraz ze zmianami klimatu związanymi z ustępowaniem lodowców.", true],
      ["3. Rewolucja neolityczna rozpoczęła się na obszarze tzw. Żyznego Półksiężyca na Bliskim Wschodzie.", true],
      ["4. Neolit to inaczej starsza epoka kamienia.", false]
    ].map(([q, a]) => ({ t: "tf", q, a })),
    note: "W poleceniu arkusza jest mowa o pięciu zdaniach, ale arkusz i klucz zawierają cztery (4 p.) – pozostawiono bez zmian. " +
      "1 – rewolucja neolityczna to przejście od koczowniczego do osiadłego trybu życia (odwrotnie niż w zdaniu). " +
      "4 – neolit to młodsza epoka kamienia; starsza to paleolit." },

  { id: "II", src: SRC + "II", pts: 6, area: "P",
    lead: "Uzupełnij tekst dotyczący form ustrojowych starożytnego Rzymu. Wybierz właściwe informacje z nawiasu.",
    parts: [{ t: "gaptext",
      text: "Według legendy miasto Rzym powstało w {0} wieku p.n.e. Do końca VI wieku p.n.e. władzę sprawowali {1}, ale ludzie " +
        "niezadowoleni z ich rządów wypędzili ostatniego z nich – Tarkwiniusza Pysznego i wprowadzili ustrój republikański. " +
        "W rządzeniu państwem ważną rolę odgrywało zgromadzenie ludu rzymskiego, które wybierało urzędników. Najważniejszym z nich " +
        "był {2}, który dowodził armią. Ważną rolę odgrywali {3}, którzy bronili praw ludu i mieli prawo weta wobec decyzji " +
        "urzędników. Organem decydującym o wewnętrznej i zagranicznej polityce państwa rzymskiego był {4}. W I wieku p.n.e. " +
        "nastąpił upadek republiki i Rzym stał się {5}.",
      gaps: [
        { opts: ["VII", "VIII"], a: 1 }, { opts: ["królowie", "cesarze"], a: 0 }, { opts: ["cenzor", "konsul"], a: 1 },
        { opts: ["trybuni ludowi", "pretorzy"], a: 0 }, { opts: ["Senat", "Sejm"], a: 0 }, { opts: ["królestwem", "cesarstwem"], a: 1 }
      ] }],
    note: "Legendarna data założenia Rzymu to 753 r. p.n.e. (VIII w.)." },

  { id: "III", src: SRC + "III", pts: 4, area: "P",
    lead: "Na podstawie własnej wiedzy i ilustracji umieszczonej poniżej wybierz poprawne zakończenie zdań.",
    html: '<figure class="narrow"><img alt="Ilustracja do zadania III" src="' + IMG.ikona + '"></figure>' +
      '<p class="source">Źródło: https://pl.wikipedia.org/wiki/Sztuka_bizantyńska#/media/Plik:Spas_vsederzhitel_sinay.jpg</p>',
    parts: [
      { t: "radio", q: "1. Ilustracja przedstawia:", opts: lettered(["ikonę,", "mozaikę."]), a: 0 },
      { t: "radio", q: "2. Pierwsze zaczęli tworzyć artyści w Cesarstwie:", opts: lettered(["rzymskim,", "bizantyjskim."]), a: 1 },
      { t: "radio", col: true, q: "3. Artyści tworzyli je poprzez:", opts: lettered(["nakładanie farby na odpowiednio przygotowanych deskach,", "układanie małych kawałków szkieł i kamienia na zaprawie wapiennej lub cementowej."]), a: 0 },
      { t: "radio", q: "4. Zdobiły one najczęściej:", opts: lettered(["cerkwie,", "meczety."]), a: 0 }
    ],
    note: "Ilustracja to ikona Chrystusa Pantokratora z klasztoru św. Katarzyny na Synaju (VI w.)." },

  { id: "IV", src: SRC + "IV", pts: 4, area: "P",
    lead: "Przeanalizuj mapkę znajdującą się poniżej, a następnie dokończ zdania, wybierając poprawne zakończenie.",
    html: '<figure><img alt="Mapa do zadania IV" src="' + IMG.frankowie + '"></figure>' +
      '<p class="source">Źródło: https://pl.wikipedia.org/wiki/Państwo_frankijskie#/media/Plik:Frankish_Empire_481_to_814-pl.svg</p>',
    parts: [
      ["1. W momencie objęcia władzy przez Chlodwiga państwo Franków obejmowało obszar:", ["Burgundii,", "Austrazji."], 1],
      ["2. Za panowania Karola Wielkiego najpóźniej do jego państwa przyłączono:", ["Saksonię,", "Bawarię."], 0],
      ["3. Tereny zależne od Imperium Franków zamieszkane przez plemiona słowiańskie graniczyły z państwem Franków od:", ["wschodu,", "zachodu."], 0],
      ["4. Jednym z ludów podległych Karolowi Wielkiemu zamieszkujących tereny na wschód od Imperium Franków byli:", ["Bretończycy,", "Morawianie."], 1]
    ].map(([q, o, a]) => ({ t: "radio", q, opts: lettered(o), a })),
    note: "1 – terytoria Franków w 481 r. leżą na obszarze Austrazji. 2 – na mapie: Bawaria 788 r., Saksonia 777–797 r." },

  { id: "V", src: SRC + "V", pts: 5, area: "P",
    lead: "Przeczytaj uważnie poniższy tekst źródłowy, a następnie, korzystając z informacji w nim zawartych i własnej wiedzy, zaznacz właściwe zakończenie zdań umieszczonych pod tekstem.",
    html: '<div class="quote"><p class="qt">Fragment reguły św. Benedykta</p>' +
      '<p>1. […] gdy tylko przełożony wyda jakieś polecenie, nie zwlekają [mnisi] ani chwili z jego wykonaniem tak, jak gdyby sam Bóg rozkazywał. […] Tacy właśnie porzucają natychmiast swoje sprawy i wyrzekają się własnej woli. Od razu wszystko wypuszczają z ręki i pozostawiają nie ukończoną pracę, którą wykonywali, aby jak najrychlej w duchu posłuszeństwa odpowiedzieć czynem na otrzymane polecenie.</p>' +
      '<p>2. Bezczynność jest wrogiem duszy. Dlatego też bracia muszą się zajmować w określonych godzinach pracą fizyczną i również w określonych godzinach czytaniem duchownym.</p>' +
      '<p>3. Klasztor zaś, jeśli to możliwe, tak powinien być zorganizowany, żeby można było znaleźć w obrębie jego murów wszystko, co niezbędne, a więc wodę, młyn, ogród, jak również różne warsztaty rzemieślnicze, tak aby mnisi nie musieli włóczyć się na zewnątrz, co nie przynosi zgoła pożytku ich duszom.</p></div>' +
      '<p class="source">Źródło: opoka.org.pl</p>',
    parts: [
      ["1. Która z reguł nakładała na mnichów zasadę bezwzględnego posłuszeństwa wobec przełożonego:", ["1,", "2,", "3."], 0, false],
      ["2. Drugą regułę można określić słowami:", ["„Pamiętaj o śmierci”,", "„Chwytaj dzień”,", "„Módl się i pracuj”."], 2, false],
      ["3. Mnisi nie musieli opuszczać klasztoru, ponieważ:", ["przywożono im zaopatrzenie z miasta,", "sami wytwarzali wszystkie produkty w klasztorze,", "nie potrzebowali pożywienia, żyli w ubóstwie."], 1, true],
      ["4. „Benedyktyńska praca” oznaczała pracę:", ["żmudną, czasochłonną, wymagającą cierpliwości,", "wykonywaną bardzo szybko, bez zachowania staranności,", "wykonywaną przez wielu ludzi jednocześnie."], 0, true],
      ["5. Benedykt z Nursji założył swój zakon na początku:", ["IV wieku,", "V wieku,", "VI wieku."], 2, false]
    ].map(([q, o, a, col]) => ({ t: "radio", q, opts: lettered(o), a, col })),
    note: "5 – klasztor na Monte Cassino powstał ok. 529 r., czyli w VI wieku." },

  { id: "VI", src: SRC + "VI", pts: 3, area: "P",
    lead: "Przeczytaj uważnie biogramy wybitnych przedstawicieli włoskiego renesansu, następnie zaznacz nazwisko artysty, którego informacja dotyczy.",
    parts: [
      ["1. Jeden z najwybitniejszych artystów epoki renesansu; rzeźbiarz, malarz, architekt i poeta. Autor rzeźb „Pieta”, „Dawid”, „Mojżesz” i fresków w Kaplicy Sykstyńskiej.", 0],
      ["2. Włoski malarz, rzeźbiarz, architekt, konstruktor, teoretyk sztuki, filozof, wszechstronny i najdoskonalszy przedstawiciel renesansu. Autor obrazów „Dama z gronostajem”, „Madonny wśród skał” i malowidła ściennego „Ostatnia wieczerza”.", 2],
      ["3. Włoski malarz i architekt renesansu. Autor obrazów „Madonna Sykstyńska”, „Piękna ogrodniczka” i malowidła ściennego „Szkoła ateńska”. Kierował budową bazyliki Św. Piotra w Rzymie.", 1]
    ].map(([q, a]) => ({ t: "radio", q, opts: lettered(["Michał Anioł,", "Rafael Santi,", "Leonardo da Vinci."]), a })) },

  { id: "VII", src: SRC + "VII", pts: 4, area: "P",
    lead: "Uzupełnij tekst dotyczący świąt narodowych w USA i we Francji. Wybierz właściwe informacje z nawiasu.",
    parts: [{ t: "gaptext",
      text: "Amerykanie obchodzą Dzień Niepodległości każdego roku dnia <strong>4 lipca</strong> na pamiątkę {0}. W roku 2024 od tego " +
        "wydarzenia minie {1} lat. Francuzi obchodzą Święto Narodowe każdego roku dnia <strong>14 lipca</strong> na pamiątkę {2}. " +
        "W roku 2024 od tego wydarzenia minie {3} lat.",
      gaps: [
        { opts: ["ogłoszenia Deklaracji Niepodległości", "uchwalenia Konstytucji USA"], a: 0 }, { opts: ["247", "248"], a: 1 },
        { opts: ["uchwalenia Deklaracji Praw Człowieka i Obywatela", "zdobycia Bastylii"], a: 1 }, { opts: ["235", "236"], a: 0 }
      ] }],
    note: "Deklaracja Niepodległości – 4 lipca 1776 r. (2024 − 1776 = 248). Zdobycie Bastylii – 14 lipca 1789 r. (2024 − 1789 = 235); " +
      "Deklarację Praw Człowieka i Obywatela uchwalono 26 sierpnia 1789 r., Konstytucję USA – w 1787 r." },

  { id: "VIII", src: SRC + "VIII", pts: 10, area: "P",
    lead: ABCD_LEAD,
    parts: [
      ["1. „Królem królów” nazywano w starożytności władców Persji. Jednym z nich był:", ["Oktawian,", "Justynian,", "Kserkses,", "Karol."], 2],
      ["2. „Czarną śmiercią” nazwano w Europie epidemię dżumy wywołaną brakiem higieny. Miała ona miejsce w XIV wieku w okresie:", ["starożytności,", "średniowiecza,", "renesansu,", "oświecenia."], 1],
      ["3. „Noc świętego Bartłomieja” miała miejsce w/we:", ["Włoszech,", "Anglii,", "Francji,", "Niemczech."], 2],
      ["4. „Wielka smuta” po śmierci ostatniego władcy z dynastii Rurykowiczów miała miejsce w:", ["Anglii,", "Rosji,", "Szwecji,", "Niemczech."], 1],
      ["5. „Wielką Armadą” nazywano flotę:", ["Hiszpanii,", "Anglii,", "Francji,", "Włoch."], 0],
      ["6. „Królem Słońce” nazywano we Francji:", ["Ludwika XVI,", "Ludwika XV,", "Ludwika XIV,", "Ludwika XIII."], 2],
      ["7. „Chwalebna rewolucja” miała miejsce w/we:", ["Francji,", "Rosji,", "Anglii,", "Niemczech."], 2],
      ["8. „Bitwa narodów” miała miejsce w:", ["1813 roku pod Lipskiem,", "1815 roku pod Waterloo,", "1809 pod Wagram,", "1812 roku pod Borodino."], 0],
      ["9. „Bitwą trzech cesarzy” nazywa się bitwę pod:", ["Auerstadt,", "Austerlitz,", "Jeną,", "Ulm."], 1],
      ["10. „Wiosna Ludów” to określenie wydarzeń rewolucyjnych w Europie w latach:", ["1847 – 1848,", "1849 – 1850,", "1847 – 1849,", "1848 – 1849."], 3]
    ].map(([q, o, a]) => ({ t: "radio", q, opts: lettered(o), a })),
    note: "Uwaga do pyt. 2: „wywołaną brakiem higieny” to uproszczenie z arkusza źródłowego (dżumę wywołuje bakteria przenoszona przez pchły i szczury) – nie wpływa na odpowiedź. " +
      "W pyt. 9 i 10 usunięto zbędny przecinek przed „nazywa się” / „to”." },

  { id: "IX", src: SRC + "IX", pts: 5, area: "L",
    lead: "Uzupełnij tekst dotyczący Legionów Polskich. Wybierz właściwe informacje z nawiasu.",
    parts: [{ t: "gaptext",
      text: "Legiony Polskie powstały w 1797 roku we {0} z inicjatywy {1}. Dla powstającego wojska {2} napisał „Pieśń Legionów " +
        "Polskich”. Po kilku latach walk w Europie żołnierze zostali skierowani na wyspę {3}. Z nieudanej zamorskiej wyprawy " +
        "wróciło kilkuset legionistów i w kampanii 1805 roku walczyli oni z Austriakami na froncie włoskim. Dwa lata później " +
        "większość żołnierzy i dowódców Legionów zasiliła szeregi armii nowo utworzonego {4}.",
      gaps: [
        { opts: ["Francji", "Włoszech"], a: 1 }, { opts: ["księcia Józefa Poniatowskiego", "generała Jana Henryka Dąbrowskiego"], a: 1 },
        { opts: ["Józef Wybicki", "Karol Kniaziewicz"], a: 0 }, { opts: ["San Domingo", "San Salvador"], a: 0 },
        { opts: ["Królestwa Polskiego", "Księstwa Warszawskiego"], a: 1 }
      ] }],
    note: "Legiony utworzono w 1797 r. w Lombardii (Republika Lombardzka) z inicjatywy gen. J.H. Dąbrowskiego; „Pieśń Legionów” " +
      "napisał J. Wybicki w Reggio nell'Emilia; w latach 1802–1803 legionistów wysłano na San Domingo (Haiti); Księstwo Warszawskie powstało w 1807 r." },

  { id: "X", src: SRC + "X", pts: 5, area: "P",
    lead: "Poniżej znajduje się pięć zdań dotyczących rewolucji przemysłowej. " + TF_LEAD,
    parts: [
      ["1. Rewolucja przemysłowa to proces zmian technologicznych, gospodarczych, społecznych i kulturalnych, który został zapoczątkowany w XVIII wieku we Francji.", false],
      ["2. Rewolucja przemysłowa była związana z przejściem od gospodarki opartej na rolnictwie oraz produkcji manufakturowej do opierającej się głównie na mechanicznej produkcji fabrycznej na dużą skalę.", true],
      ["3. W I połowie XIX wieku w Anglii powstała pierwsza linia kolejowa.", true],
      ["4. Jednym ze skutków rewolucji przemysłowej była urbanizacja związana z masową migracją ludności ze wsi do miast.", true],
      ["5. W 1837 roku Aleksander Graham Bell skonstruował telegraf elektromagnetyczny, pozwalający przesyłać informacje na odległość.", false]
    ].map(([q, a]) => ({ t: "tf", q, a })),
    note: "1 – rewolucja przemysłowa zaczęła się w XVIII w. w Anglii (Wielkiej Brytanii). 3 – linia Stockton–Darlington (1825), " +
      "Liverpool–Manchester (1830). 5 – telegraf elektromagnetyczny (1837) to dzieło Samuela Morse'a; A.G. Bell skonstruował telefon (1876)." },

  { id: "XI", src: SRC + "XI", pts: 5, area: "L",
    lead: "Przeczytaj uważnie poniższy tekst źródłowy i korzystając z informacji w nim zawartych oraz własnej wiedzy dokończ zdania umieszczone pod tekstem, wybierając prawdziwe zakończenie.",
    html: '<div class="quote"><p class="qt">Legenda piastowska, Gall Anonim, Kronika polska</p>' +
      "<p><i>Był w […] Gnieźnie, które po słowiańsku znaczy tyle, co „gniazdo”, książę o imieniu Popiel, mający dwóch synów; " +
      "przygotował on zwyczajem pogańskim wielką ucztę na ich postrzyżyny […]. Zdarzyło się zaś z woli Boga, że przybyli tam dwaj " +
      "goście, którzy […] nie zostali zaproszeni na ucztę […]. A oni […] skierowali się na przedmieście, gdzie trafili […] przed " +
      "domek oracza […]. Ów biedak, pełen współczucia, zaprosił tych przybyszów do swej chatki […]. Mieszkańcami gościnnego domu " +
      "byli: niejaki Piast, syn Chruściska, i jego żona imieniem Rzepka; oboje oni z całego serca starali się wedle możności " +
      "zaspokoić potrzeby gości. […] Goście każą spokojnie nalewać piwa, bo dobrze wiedzieli, że nie ubędzie go, lecz przybędzie " +
      "[…] natomiast ci, co ucztowali u księcia, znaleźli [swoje naczynia puste]. […] Piast i Rzepka tedy na widok tych cudów, […] " +
      "przeczuwali w nich jakąś ważną wróżbę dla syna. […] Po tym wszystkim młody Siemowit, syn Piasta, wzrastał w siły i […] król " +
      "królów za powszechną zgodą ustanowił go księciem Polski, a Popiela wraz z potomstwem doszczętnie usunął z królestwa. " +
      "Opowiadają też starcy sędziwi, że ów Popiel wypędzony z królestwa tak wielkie cierpiał prześladowanie od myszy, iż z tego " +
      "powodu przewieziony został […] na wyspę, gdzie tak długo w drewnianej wieży broniono go przed owymi […] zwierzętami […], " +
      "aż […] zginął.</i></p></div>" +
      '<p class="source"><i>Źródło: http://mlektury.pl/teksty_/kronika_Galla_Anonima_tekst.pdf</i></p>',
    parts: [
      ["1. Gall Anonim spisał kronikę na dworze:", ["Mieszka I,", "Bolesława Krzywoustego,", "Kazimierza Wielkiego."], 1],
      ["2. Gall Anonim legendę tę poznał dzięki:", ["przekazom ustnym,", "analizie dokumentów,", "badaniom archeologicznym."], 0],
      ["3. Domek oracza znajdował się:", ["w centrum Gniezna,", "na przedmieściach Gniezna,", "poza Gnieznem."], 1],
      ["4. Syn Piasta miał na imię:", ["Popiel,", "Rzepka,", "Siemowit."], 2],
      ["5. Popiel po wypędzeniu z królestwa zginął:", ["zjedzony przez myszy,", "utopiony przez synów,", "zabity przez rozbójników."], 0]
    ].map(([q, o, a]) => ({ t: "radio", q, opts: lettered(o), a })),
    note: "1 – kronika powstała ok. 1112–1116 r. na dworze Bolesława Krzywoustego. 2 – „Opowiadają też starcy sędziwi…” – przekaz ustny. " +
      "W odpowiedziach do pyt. 5 zmieniono wielkie litery na małe (jak w kluczu)." },

  { id: "XII", src: SRC + "XII", pts: 5, area: "L",
    lead: "Poniżej wypisano informacje na temat ziem wchodzących w skład państwa Piastów w czasie ich rządów. Przeczytaj je uważnie, następnie wskaż właściwą nazwę.",
    parts: [
      ["1. Ziemia, którą przed rokiem 981 włączono do państwa Polan, utracona czasowo za panowania Kazimierza Odnowiciela i Bolesława Śmiałego; włączona do Polski w wyniku wypraw Bolesława Krzywoustego w latach 1102 – 1119.", ["Pomorze Gdańskie,", "Pomorze Zachodnie."], 0],
      ["2. Ziemia, którą przyłączył do Polski Bolesław Chrobry w wyniku zwycięskiej wyprawy na Ruś w 1018 roku, utracona za panowania Mieszka II.", ["Ruś Halicka,", "Grody Czerwieńskie."], 1],
      ["3. Ziemia przyłączona do Polski w 990 roku po wojnie z Czechami; utracona w I połowie XI wieku, odzyskana przez Kazimierza Odnowiciela; w okresie rozbicia dzielnicowego uległa rozdrobnieniu na wiele księstw, które stopniowo przechodziły pod panowanie czeskie.", ["Śląsk,", "Wielkopolska."], 0],
      ["4. Ziemia ta weszła w skład państwa polskiego w X wieku za panowania Mieszka I; w czasie kryzysu państwa wczesnopiastowskiego w I połowie XI wieku znajdowała się pod władzą Miecława, przyłączona przez Kazimierza Odnowiciela w 1047 roku; na mocy Testamentu Krzywoustego dzielnica dziedziczna Bolesława Kędzierzawego.", ["Ziemia sandomierska,", "Mazowsze."], 1],
      ["5. Ziemia, którą podporządkował Mieszko I; przejściowo utracona w I połowie XI wieku, odzyskana przez Kazimierza Odnowiciela, ale utracona w 1058 roku za panowania Bolesława Śmiałego; w wyniku podboju prowadzonego przez Bolesława Krzywoustego w latach 1102 - 1123 stała się lennem Polski.", ["Pomorze Gdańskie,", "Pomorze Zachodnie."], 1]
    ].map(([q, o, a]) => ({ t: "radio", q, opts: lettered(o), a })) },

  { id: "XIII", src: SRC + "XIII", pts: 7, area: "L",
    lead: "Uzupełnij tekst dotyczący stosunków polsko-krzyżackich. Wybierz właściwe informacje z nawiasu.",
    parts: [{ t: "gaptext",
      text: "Zakon Krzyżacki sprowadził do Polski w 1226 roku książę {0}, by bronić Mazowsza przed atakami pogańskich Prusów. Do końca XIII wieku Krzyżacy opanowali tereny zajmowane przez Prusów i stworzyli tam państwo. W latach 1308 – 1309 zajęli obszar {1}, następnie ziemię dobrzyńską. Władysław Łokietek podjął walkę przeciwko Krzyżakom i pokonał ich w bitwie pod Płowcami w 1331 roku. W czasie swego panowania Kazimierz Wielki próbował rozwiązać konflikt z Krzyżakami na drodze pokojowej, co zakończyło się podpisaniem pokoju w {2} w 1343 roku. Do Polski wróciły Kujawy i ziemia dobrzyńska. Do kolejnych konfliktów z Krzyżakami doszło za panowania Jagiellonów. W latach {3} toczyła się Wielka Wojna z Zakonem, zakończona podpisaniem I pokoju toruńskiego. Za panowania Kazimierza Jagiellończyka doszło do wojny {4}, w wyniku której Polska odzyskała Pomorze Gdańskie, ziemię chełmińską, ziemię michałowską i Warmię. W latach 1519 – 1521 miała miejsce ostatnia wojna z Krzyżakami. W 1525 roku w {5} został zawarty traktat (tzw. hołd pruski) między Zygmuntem I Starym a Albrechtem – Wielkim Mistrzem Zakonu. W jego wyniku Zakon Krzyżacki przestał istnieć, a na terenie jego państwa powstało państwo świeckie pod nazwą {6}.",
      gaps: [
        { opts: ["Bolesław Kędzierzawy", "Konrad Mazowiecki"], a: 1 }, { opts: ["Pomorza Gdańskiego", "Mazowsza"], a: 0 },
        { opts: ["Warszawie", "Kaliszu"], a: 1 }, { opts: ["1454 – 1466", "1409 – 1411"], a: 1 },
        { opts: ["trzydziestoletniej", "trzynastoletniej"], a: 1 }, { opts: ["Krakowie", "Warszawie"], a: 0 },
        { opts: ["Prusy Książęce", "Prusy Królewskie"], a: 0 }
      ] }] },

  { id: "XIV", src: SRC + "XIV", pts: 3, area: "L",
    lead: "W tabeli umieszczono przywileje szlacheckie i ich najważniejsze postanowienia. Przeczytaj je uważnie, następnie odpowiedz na pytania znajdujące się poniżej, wskazując właściwy przywilej.",
    html: '<table style="border-collapse:collapse;margin:8px 0;font-size:14px">' +
      "<tr><th " + TD + ">MIEJSCE NADANIA PRZYWILEJU</th><th " + TD + ">ROK NADANIA</th><th " + TD + ">TREŚĆ PRZYWILEJU</th></tr>" +
      [["Koszyce", "1374", "Gwarantował królowi tylko jeden stały podatek dwóch groszy od łana chłopskiego."],
       ["Czerwińsk", "1422", "Gwarantował nietykalność majątkową szlachcica bez wyroku sądu, król musi uzyskać zgodę szlachty na bicie monety."],
       ["Piotrków", "1496", "Ograniczał wychodźstwo chłopów (tylko jeden rocznie może opuścić wieś); zakazywał mieszczanom posiadania dóbr ziemskich."],
       ["Radom", "1505", "Nowe prawa i podatki mogą być stanowione tylko za zgodą Sejmu (Nihil Novi)."]]
        .map(r => "<tr>" + r.map(c => "<td " + TD + ">" + c + "</td>").join("") + "</tr>").join("") + "</table>",
    parts: [
      ["1. Przywilej, który ograniczał władzę króla na rzecz szlachty to przywilej:", 3],
      ["2. Przywilej, który nazwany jest „ustawą o przywiązaniu chłopa do ziemi” to przywilej:", 2],
      ["3. Przywilej, który dawał szlachcie korzyści ekonomiczne to przywilej:", 0]
    ].map(([q, a]) => ({ t: "radio", q, opts: lettered(["koszycki,", "czerwiński,", "piotrkowski,", "radomski."]), a })),
    note: "1 – według klucza konstytucja radomska Nihil novi (bez zgody Sejmu król nie mógł stanowić nowych praw); władzę króla " +
      "w pewnym zakresie ograniczały także inne przywileje, ale Nihil novi jest tu odpowiedzią najpełniejszą. 2 – statuty piotrkowskie (1496). " +
      "3 – przywilej koszycki zwalniał szlachtę z niemal wszystkich podatków (poza 2 groszami z łana)." },

  { id: "XV", src: SRC + "XV", pts: 4, area: "L",
    lead: "Rozpoznaj budowlę na ilustracji i dokończ zdania umieszczone poniżej, wybierając właściwą odpowiedź.",
    html: '<figure class="mid"><img alt="Ilustracja do zadania XV" src="' + IMG.ratusz + '"></figure>' +
      '<p class="source"><i>Źródło: https://poznan-przewodnik.pl/o-ratuszu-slow-kilka/</i></p>',
    parts: [
      ["1. Budynek został zbudowany w stylu:", ["gotyckim,", "renesansowym."], 1],
      ["2. Budowla znajduje się na rynku w:", ["Poznaniu,", "Krakowie."], 0],
      ["3. Budowla ta była siedzibą:", ["władz miasta,", "rodziny królewskiej."], 0],
      ["4. W tym samym stylu architektonicznym zbudowano:", ["Ratusz w Zamościu,", "Zamek krzyżacki w Malborku."], 0]
    ].map(([q, o, a]) => ({ t: "radio", q, opts: lettered(o), a })),
    note: "Ratusz poznański, przebudowany w stylu renesansowym przez Giovanniego Battistę di Quadro (1550–1560). Ratusz w Zamościu " +
      "wzniesiono w stylu renesansowym (koniec XVI w., później barokowo rozbudowany); zamek w Malborku jest gotycki." },

  { id: "XVI", src: SRC + "XVI", pts: 5, area: "L",
    lead: "Przeanalizuj poniższą mapkę, a następnie rozstrzygnij, czy zdania znajdujące się poniżej są prawdziwe czy fałszywe.",
    html: '<figure><img alt="Mapa do zadania XVI" src="' + IMG.potop + '"></figure>' +
      '<p class="source">Źródło: http://wlaczpolske.pl/index.php?etap=10&amp;i=1242&amp;nomenu=1</p>',
    parts: [
      ["1. Mapa przedstawia Rzeczpospolitą w czasie potopu szwedzkiego.", true],
      ["2. Wrogie wojska zaatakowały Polskę jedynie z terenu Inflant.", false],
      ["3. Wrogie wojska na południu dotarły aż w okolice Krakowa.", true],
      ["4. Pokój kończący wojnę podpisano w Kiejdanach i pod Ujściem.", false],
      ["5. W tym samym czasie Rzeczpospolita prowadziła wojnę z Turcją.", false]
    ].map(([q, a]) => ({ t: "tf", q, a })),
    note: "2 – Szwedzi uderzyli także z Pomorza (Ujście, 1655). 4 – pokój zawarto w Oliwie w 1660 r. (w Kiejdanach i pod Ujściem w 1655 r. " +
      "zawarto kapitulacje/układy z najeźdźcą). 5 – równolegle trwała wojna z Rosją, nie z Turcją." },

  { id: "XVII", src: SRC + "XVII", pts: 10, area: "L",
    lead: ABCD_LEAD,
    parts: [
      ["1. Kolumnę Zygmunta III Wazy przed Zamkiem Królewskim w Warszawie ustawiono w 1644 roku za panowania:", ["Zygmunta III Wazy,", "Władysława IV,", "Augusta II Mocnego,", "Jana Kazimierza."], 1],
      ["2. W 1765 roku z inicjatywy Stanisława Augusta Poniatowskiego utworzono:", ["Komisję Edukacji Narodowej,", "Collegium Nobilium,", "Szkołę Rycerską,", "Towarzystwo do Ksiąg Elementarnych."], 2],
      ["3. Autorem dzieła „O skutecznym rad sposobie” jest:", ["Stanisław Staszic,", "Hugo Kołłątaj,", "Adam Naruszewicz,", "Stanisław Konarski."], 3],
      ["4. Dyrektorem Teatru Narodowego w Warszawie w czasach stanisławowskich był:", ["Wojciech Bogusławski,", "Julian Ursyn Niemcewicz,", "Franciszek Zabłocki,", "Ignacy Krasicki."], 0],
      ["5. Autorem komedii politycznej „Powrót posła” był:", ["Ignacy Krasicki,", "Franciszek Bohomolec,", "Julian Ursyn Niemcewicz,", "Stanisław Trembecki."], 2],
      ["6. Pierwszą publiczną bibliotekę ufundowali i „oddali narodowi” w Warszawie bracia z rodziny:", ["Załuskich,", "Czartoryskich,", "Potockich,", "Branickich."], 0],
      ["7. Jednym z przywódców konfederacji targowickiej był:", ["Adam Czartoryski,", "Stanisław Małachowski,", "Ignacy Potocki,", "Ksawery Branicki."], 3],
      ["8. Jednym z dowódców wojsk polskich w bitwie pod Dubienką (1792) był:", ["Tadeusz Kościuszko,", "Józef Zajączek,", "Karol Kniaziewicz,", "Jan Henryk Dąbrowski."], 0],
      ["9. Na czele insurekcji w Warszawie (17 IV 1794) stanął:", ["Tadeusz Kościuszko,", "Antoni Madaliński,", "Jan Kiliński,", "Jakub Jasiński."], 2],
      ["10. Kościuszko nobilitował chłopa Wojciecha Bartosza, nadając mu nazwisko Głowacki, w czasie bitwy pod:", ["Dubienką,", "Szczekocinami,", "Maciejowicami,", "Racławicami."], 3]
    ].map(([q, o, a]) => ({ t: "radio", q, opts: lettered(o), a })),
    note: "Poprawiono literówkę w pyt. 6 („publiczną biblioteką” → „publiczną bibliotekę”). 2 – Szkoła Rycerska (Korpus Kadetów) powstała w 1765 r., " +
      "KEN w 1773 r., Collegium Nobilium w 1740 r. (S. Konarski). 9 – insurekcji warszawskiej przewodził szewc Jan Kiliński (Kościuszko był wtedy w Krakowie). " +
      "10 – Bartosz Głowacki zdobył rosyjskie działo pod Racławicami (4 IV 1794)." },

  { id: "XVIII", src: SRC + "XVIII", pts: 5, area: "L",
    lead: "Poniżej znajduje się pięć zdań dotyczących Księstwa Warszawskiego. " + TF_LEAD,
    parts: [
      ["1. Księstwo Warszawskie powstało na mocy traktatu w Tylży zawartego w 1807 roku pomiędzy cesarzem Napoleonem Bonaparte a carem Aleksandrem I.", true],
      ["2. W skład Księstwa Warszawskiego w 1807 roku weszły ziemie III zaboru austriackiego.", false],
      ["3. Monarchą Księstwa Warszawskiego na podstawie unii personalnej z Saksonią został król Saksonii Fryderyk August I, wnuk króla Augusta III Sasa.", true],
      ["4. Zasady ustroju Księstwa Warszawskiego zostały zapisane w Konstytucji uchwalonej przez Sejm Księstwa.", false],
      ["5. Po klęsce Napoleona w 1812 w Rosji, na terytorium Księstwa Warszawskiego wkroczyły wojska pruskie, które od 1813 roku okupowały jego terytorium.", false]
    ].map(([q, a]) => ({ t: "tf", q, a })),
    note: "2 – w 1807 r. Księstwo utworzono z ziem zaboru pruskiego (II i III zabór); ziemie III zaboru austriackiego (z Krakowem) przyłączono w 1809 r. (pokój w Schönbrunn). " +
      "4 – konstytucję nadał Napoleon w Dreźnie 22 lipca 1807 r. (konstytucja nadana, nie uchwalona przez Sejm). " +
      "5 – od 1813 r. Księstwo okupowały wojska rosyjskie." },

  { id: "XIX", src: SRC + "XIX", pts: 6, area: "L",
    lead: "Uzupełnij tekst dotyczący polskich powstań narodowowyzwoleńczych. Wybierz właściwe informacje z nawiasu.",
    parts: [{ t: "gaptext",
      text: "Pierwszym powstaniem narodowym XIX stulecia było powstanie listopadowe, które wybuchło w {0} roku. Po jego klęsce carat ograniczył autonomię Królestwa Polskiego i rozpoczął represje wobec uczestników powstania. Wielu wybitnych dowódców, polityków, twórców kultury zostało zmuszonych do emigracji, wskutek czego centrum polskiego życia politycznego i kulturalnego przeniosło się do Europy {1}, szczególnie do Francji. Działacze emigracyjni przygotowywali ogólnonarodowe powstanie. Na początku 1846 roku podjęto próby walk w zaborze pruskim i austriackim. W Galicji powstanie trwało zaledwie kilka dni i przekształciło się w wystąpienie chłopów przeciw szlachcie – tzw. rabację, na czele której stanął chłop {2}. W latach 1848 - 1849 w wielu krajach Europy miały miejsce wydarzenia, które przeszły do historii jako {3}. W tym czasie wybuchło powstanie w {4}, na czele którego stanął Ludwik Mierosławski. Największym powstaniem narodowowyzwoleńczym było powstanie styczniowe, które trwało w latach {5} i zakończyło się klęską Polaków.",
      gaps: [
        { opts: ["1831", "1830"], a: 1 }, { opts: ["Zachodniej", "Wschodniej"], a: 0 }, { opts: ["Jakub Szela", "Wojciech Bartos"], a: 0 },
        { opts: ["Komuna Paryska", "Wiosna Ludów"], a: 1 }, { opts: ["Wielkopolsce", "Małopolsce"], a: 0 }, { opts: ["1863 – 1864", "1862 – 1865"], a: 0 }
      ] }] }
];
