// Przykładowe dane testu interaktywnego — wzór formatu dla tools/zbuduj_test_interaktywny.py.
// Oryginalny arkusz etapu rejonowego 2025/2026 (KO Bydgoszcz, 12.01.2026), ten sam, który uczniowie
// rozwiązywali na platformie iTesty; odpowiedzi z oficjalnego klucza (referencje/arkusze/2025-2026-rejonowy-historia-k.pdf).
//   python3 tools/zbuduj_test_interaktywny.py tools/przyklad_testu_interaktywnego.js --out output/test_przykladowy_interaktywny.html
const META = {
  wariant: "2025/2026",
  konkurs: "Wojewódzki Konkurs Przedmiotowy z Historii",
  etap: "Etap II – rejonowy",
  zakres: "działy I–XXI (do powstania styczniowego)",
  czas_min: 60,
  opis: "Oryginalny arkusz etapu rejonowego Kuratorium Oświaty w Bydgoszczy z 12 stycznia 2026 r. – ten sam, który " +
    "uczniowie rozwiązywali na platformie iTesty. Treść zadań i kolejność odpowiedzi bez zmian, odpowiedzi zgodne " +
    "z oficjalnym kluczem (kuratorium.bydgoszcz.pl). Ilustracje pochodzą z PDF-u arkusza, źródła podano przy ilustracjach. " +
    "To nie jest oficjalny arkusz konkursowy."
};
const IMG = {
  mapa1: "assets/rejonowy_2526_mapa1.jpg",
  mapa2: "assets/rejonowy_2526_mapa2.jpg",
  mapa3: "assets/rejonowy_2526_mapa3.jpg",
  boston: "assets/rejonowy_2526_boston.jpg",
  bernini: "assets/rejonowy_2526_bernini.jpg",
  sad: "assets/rejonowy_2526_sad_ostateczny.jpg",
  horacjusze: "assets/rejonowy_2526_horacjusze.jpg",
  karykatura: "assets/rejonowy_2526_karykatura.jpg",
  somosierra: "assets/rejonowy_2526_somosierra.jpg",
  raclawice: "assets/rejonowy_2526_raclawice.jpg",
  sowinski: "assets/rejonowy_2526_sowinski.jpg"
};
const abc = arr => arr.map((t, i) => "abcdef"[i] + ". " + t);
const fig = (img, cls, alt) => '<figure class="' + cls + '"><img alt="' + alt + '" src="' + IMG[img] + '"></figure>';
const SRC = "2025/2026, zad. ";

const TASKS = [
  { sec: "HISTORIA POWSZECHNA" },
  { id: "I", src: SRC + "I", pts: 10, area: "P",
    lead: "Wskaż prawidłową odpowiedź:",
    parts: [
      ["1. Starożytność jako epoka zakończyła się:", ["upadkiem cesarstwa zachodniorzymskiego", "zajęciem Konstantynopola przez Turków", "wynalezieniem pisma"], 0],
      ["2. W starożytności religia monoteistyczna dominowała w:", ["Mezopotamii", "Egipcie", "Izraelu"], 2],
      ["3. Pismo klinowe stosowali:", ["Egipcjanie", "Izraelici", "Sumerowie"], 2],
      ["4. Akropol to wzgórze ze świątyniami, które górowało nad:", ["Rzymem", "Atenami", "Babilonem"], 1],
      ["5. W 480 r. p.n.e. król perski Kserkses I odniósł zwycięstwo nad armią grecką w bitwie:", ["pod Maratonem", "pod Termopilami", "nad Salaminą"], 1],
      ["6. Twórcą „Iliady” i „Odysei” był:", ["Homer", "Horacy", "Wergiliusz"], 0],
      ["7. Rzymianie chodzili do publicznych łaźni, czyli do:", ["term", "akweduktów", "amfiteatrów"], 0],
      ["8. W I w. p.n.e. w Imperium Rzymskim został zapoczątkowany ustrój zwany:", ["monarchią", "republiką", "cesarstwem"], 2],
      ["9. Romanizacja polegała na:", ["rozpowszechnianiu kultury i języka łacińskiego na podbitych przez Rzymian prowincjach", "narzuceniu przez władze Imperium Rzymskiego na ludność prowincji daniny", "zawarciu sojuszu między Imperium Rzymskim a prowincją"], 0],
      ["10. Główny plac miejski starożytnego Rzymu to:", ["Koloseum", "Forum Romanum", "Circus Maximus"], 1]
    ].map(([q, o, a]) => ({ t: "radio", q, opts: abc(o), a })) },

  { id: "II", src: SRC + "II", pts: 5, area: "P",
    lead: "Oceń prawdziwość informacji podanych w poniższych zdaniach. Zaznacz „Prawda”, jeśli zdanie jest prawdziwe, a „Fałsz”, jeśli jest fałszywe:",
    parts: [
      ["1. Za cesarza bizantyjskiego Justyniana I Wielkiego opracowano zbiór zasad prawnych, zwany powszechnie Kodeksem Justyniana.", true],
      ["2. W 1453 r. Tatarzy zdobyli Konstantynopol, doprowadzając do upadku Cesarstwa Bizantyjskiego", false],
      ["3. Na dżihad składa się pięć filarów islamu.", false],
      ["4. Arabeska to charakterystyczny sposób zdobienia spotykany w cerkwiach.", false],
      ["5. Karol Wielki był władcą Franków z dynastii Karolingów.", true]
    ].map(([q, a]) => ({ t: "tf", q, a })),
    note: "2 – Konstantynopol zdobyli w 1453 r. Turcy osmańscy. 3 – pięć filarów islamu to wyznanie wiary, modlitwa, " +
      "jałmużna, post i pielgrzymka do Mekki; dżihad do nich nie należy. 4 – arabeska to ornament sztuki islamu (meczety)." },

  { id: "III", src: SRC + "III", pts: 5, area: "P",
    lead: "Uzupełnij tekst odnoszący się do średniowiecza, wybierając właściwe informacje spośród podanych w nawiasach:",
    parts: [{ t: "gaptext",
      text: "W średniowieczu obowiązywała zasada, że ziemia należy do władcy i to on nią zarządzał. Chcąc uzyskać poparcie od " +
        "rycerzy, dworzan lub duchownych, zaczęli oni przekazywać im część ziemi. W ten sposób zaczął powstawać system feudalny, " +
        "gdzie na szczycie hierarchii znajduje się nie będący od nikogo zależny władca, czyli {0}. Przekazując np. rycerzom " +
        "ziemię, sprawiał, że stawali się oni jego {1}. Średniowieczne społeczeństwo składało się z kilku grup społecznych. " +
        "Wśród nich byli rycerze, duchowni, mieszczanie i chłopi. Ci ostatni mieszkali na wsi, na której czele stał {2}. " +
        "Ich życie było zgodne z porami roku i dnia. Do pracy na polu używali m.in. pługa. W mieście mieszkały różne grupy " +
        "mieszczan, a wśród nich najliczniejsza warstwa składająca się z drobnych kupców i rzemieślników, czyli {3}. " +
        "Natomiast wśród duchownych mieliśmy m.in. zakonników, żyjących w klasztorach. W średniowieczu powstało wiele zakonów, " +
        "a wśród nich utworzony w VI w. zakon zajmujący się prowadzeniem szkół, szpitali i przepisywaniem ksiąg. Był to zakon {4}.",
      gaps: [
        { opts: ["suzeren", "opat"], a: 0 }, { opts: ["seniorami", "wasalami"], a: 1 }, { opts: ["burmistrz", "sołtys"], a: 1 },
        { opts: ["pospólstwo", "patrycjusze"], a: 0 }, { opts: ["benedyktynów", "franciszkanów"], a: 0 }
      ] }] },

  { id: "IV", src: SRC + "IV", pts: 3, area: "P",
    lead: "Poniżej znajdują się mapy. Zaznacz prawidłową odpowiedź. Tylko jedna odpowiedź jest prawidłowa. Wszystkie mapy pochodzą ze strony mapyonline.gwo.pl.",
    parts: [
      ["mapa1", ["Monarchię Karola Wielkiego (768-814)", "Cesarstwo bizantyjskie w VI-XIV w.", "I Rzeszę Niemiecką w X w."], 0],
      ["mapa2", ["Europę w XII w.", "Europę w XVII w.", "Europę w latach 1801-1812"], 2],
      ["mapa3", ["Francję za rządów Ludwika XIV", "Francję za rządów Napoleona Bonaparte w 1812 r.", "Francję w pierwszej połowie XI w."], 0]
    ].map(([img, o, a], i) => ({ t: "radio",
      q: "Mapa nr " + (i + 1) + ":" + fig(img, "", "Mapa nr " + (i + 1)) + "Mapa przedstawia:", opts: abc(o), a })) },

  { id: "V", src: SRC + "V", pts: 10, area: "P",
    lead: "Uzupełnij tekst odnoszący się do nowożytności, wybierając właściwe informacje spośród podanych w nawiasach.",
    parts: [{ t: "gaptext",
      text: "Za początek nowożytności uznaje się m.in. odkrycie Ameryki przez Krzysztofa Kolumba – miało to miejsce w roku {0}. " +
        "Epoka ta to czas wielkich zmian. To właśnie w tych czasach powstaje reformacja oraz odkryte są nowe lądy. Również jest " +
        "to epoka kształtowania państw i zmiany ustrojów, jak chociażby w Anglii w XVII w. W wyniku rewolucji angielskiej władzę " +
        "traci {1} i ustanowiona zostaje w państwie republika. Ustrój ten jednak nie trwał długo, gdyż do 1660 r. Jednak nie " +
        "chciano absolutyzmu, więc ostatecznie w 1689 r. zaczęła obowiązywać monarchia parlamentarna. Tymczasem po drugiej stronie " +
        "kanału La Manche we Francji trwała monarchia absolutna, gdzie w 1643 r. na tronie zasiadł król nazywany „królem Słońce”, " +
        "czyli {2}. Za jego rządów doszło do rozkwitu francuskiej gospodarki, zapewnienie stałej armii oraz rozpoczęcie budowy " +
        "pałacu królewskiego w {3}. Jednak czasy oświecenia przyniosły zmianę myślenia dotyczącego pozycji władcy i ustroju. " +
        "To wtedy zaczęto proponować podział władzy na prawodawczą, wykonawczą i sądowniczą – była to koncepcja przedstawiona " +
        "przez {4}. Ponadto jeden z filozofów pisał o tym, że powinna być umowa społeczna między przedstawicielami władzy " +
        "a społeczeństwem. Te hasła oświeceniowe zaczęły inspirować m.in. uczestników rewolucji francuskiej, za której początek " +
        "uznaje się zdobycie Bastylii, które miało miejsce {5}. Po czasie walk nastąpiła zmiana ustroju z monarchii absolutnej " +
        "na monarchię konstytucyjną – zapoczątkowała to konstytucja uchwalona w roku {6}. Natomiast rok później doszło do " +
        "kolejnej zmiany ustroju i wprowadzono republikę. To jednak nie koniec zmian, ponieważ Napoleon Bonaparte w 1799 r. " +
        "został pierwszym konsulem, a w {7} roku koronował się na cesarza Francuzów. Czasy napoleońskie to okres wojen " +
        "z koalicjami antyfrancuskimi, gdzie prym wiodło państwo, wobec którego Napoleon zarządził blokadę kontynentalną " +
        "w 1806 r. – tym krajem była {8}. Jednak jedno państwo nie chciało przystąpić do tej blokady, więc w 1812 r. Napoleon " +
        "postanowił ruszyć na Rosję. Wyprawa zakończyła się klęską armii francuskiej. Rok później po kolejnej przegranej bitwie " +
        "zwanej „bitwą narodów” pod {9} zmuszono Napoleona do abdykacji.",
      gaps: [
        { opts: ["1453", "1492"], a: 1 }, { opts: ["Karol I Stuart", "Wilhelm III Orański"], a: 0 },
        { opts: ["Ludwik XIV", "Ludwik XV"], a: 0 }, { opts: ["Wilanowie", "Wersalu"], a: 1 },
        { opts: ["Woltera", "Monteskiusza"], a: 1 }, { opts: ["4 lipca 1789 r.", "14 lipca 1789 r."], a: 1 },
        { opts: ["1790", "1791"], a: 1 }, { opts: ["1801", "1804"], a: 1 },
        { opts: ["Anglia", "Hiszpania"], a: 0 }, { opts: ["Waterloo", "Lipskiem"], a: 1 }
      ] }] },

  { id: "VI", src: SRC + "VI", pts: 6, area: "P",
    lead: "Oceń prawdziwość informacji podanych w poniższych zdaniach. Zaznacz „Prawda”, jeśli zdanie jest prawdziwe, a „Fałsz”, jeśli jest fałszywe:",
    parts: [
      ["1. Społeczeństwo musi być hierarchiczne. Jest to pogląd właściwy dla komunizmu.", false],
      ["2. Według twórców liberalizmu państwo i społeczeństwo nie powinno ograniczać ludzi, o ile ich działania nie naruszają praw i wolności innych osób.", true],
      ["3. Twórcami Świętego Przymierza były Anglia, Rosja i Prusy.", false],
      ["4. W wyniku kongresu wiedeńskiego wprowadzono m.in. zasadę równowagi europejskiej opierającą się tylko na powrocie na tron dynastii obalonych w wyniku rewolucji francuskiej.", false],
      ["5. Związek Reński powstał w wyniku postanowień kongresu wiedeńskiego.", false],
      ["6. Przejawem rewolucji przemysłowej było m.in. tworzenie fabryk.", true]
    ].map(([q, a]) => ({ t: "tf", q, a })),
    note: "1 – pogląd o hierarchiczności społeczeństwa to cecha konserwatyzmu; komunizm dążył do społeczeństwa bezklasowego. " +
      "3 – Święte Przymierze (1815) zawarły Rosja, Austria i Prusy. 4 – równowaga europejska oznaczała taki podział sił, " +
      "by żadne mocarstwo nie dominowało; powrót obalonych dynastii to osobna zasada legitymizmu. " +
      "5 – Związek Reński utworzył Napoleon w 1806 r." },

  { id: "VII", src: SRC + "VII", pts: 4, area: "P",
    lead: "Przyjrzyj się rycinie. Wykorzystując wiedzę źródłową i pozaźródłową zaznacz prawidłowe odpowiedzi. Każde pytanie zawiera trzy propozycje odpowiedzi z których tylko jedna jest prawidłowa:",
    html: fig("boston", "", "Rycina do zadania VII") + '<p class="source"><i>Źródło ilustracji: https://pl.wikipedia.org/…</i></p>',
    parts: [
      ["1. Rycina przedstawia wydarzenie:", ["po śmierci Ludwika XVI", "przed śmiercią Karola I Stuarta", "przed podpisaniem Deklaracji niepodległości Stanów Zjednoczonych"], 2],
      ["2. Przedstawione wydarzenie miało miejsce w:", ["Bostonie", "Londynie", "Paryżu"], 0],
      ["3. Podczas prezentowanego na obrazie wydarzenia wyrzucono ze statków:", ["kawę", "tytoń", "herbatę"], 2],
      ["4. Mieszkańcy kolonii podczas tego wydarzenia buntowali się wobec władcy:", ["Francji", "Prus", "Anglii"], 2]
    ].map(([q, o, a]) => ({ t: "radio", q, opts: abc(o), a })),
    note: "Rycina przedstawia „bostońskie picie herbaty” (16 grudnia 1773 r.), czyli wydarzenie poprzedzające Deklarację niepodległości (1776)." },

  { id: "VIII", src: SRC + "VIII", pts: 3, area: "P",
    lead: "Przyjrzyj się ilustracjom i określ styl przedstawionych dzieł:",
    parts: [
      ["bernini", "narrow", ["Renesans", "Barok", "Gotyk"], 1],
      ["sad", "mid", ["Renesans", "Barok", "Klasycyzm"], 0],
      ["horacjusze", "mid", ["Gotyk", "Barok", "Klasycyzm"], 2]
    ].map(([img, cls, o, a], i) => ({ t: "radio",
      q: "Ilustracja nr " + (i + 1) + ":" + fig(img, cls, "Ilustracja nr " + (i + 1)) +
        '<p class="source">Źródło zdjęcia: https://pl.wikipedia.org/…</p>', opts: abc(o), a })),
    note: "1 – „Dawid” G.L. Berniniego (barok). 2 – „Sąd Ostateczny” Michała Anioła w Kaplicy Sykstyńskiej (renesans). " +
      "3 – „Przysięga Horacjuszy” J.L. Davida (klasycyzm)." },

  { id: "IX", src: SRC + "IX", pts: 3, area: "P",
    lead: "Przyjrzyj się karykaturze i odpowiedz na pytania.",
    html: fig("karykatura", "narrow", "Karykatura do zadania IX") +
      '<p class="source">Źródło: T. Małkowski, <i>Historia 6 - podręcznik dla klasy szóstej szkoły podstawowej</i>, wyd. GWO, s. 166.</p>',
    parts: [
      ["1. Karykatura odnosi się do sytuacji występującej w XVIII w. w społeczeństwie:", ["angielskim", "niemieckim", "francuskim"], 2],
      ["2. W kraju, do którego odnosi się karykatura, w I poł. XVIII w. panował ustrój zwany:", ["Monarchią absolutną", "Absolutyzmem oświeconym", "Monarchią parlamentarną"], 0],
      ["3. Człowiek oznaczony znakiem zapytania (pochylony starzec, na którego plecach siedzą dwie osoby) symbolizuje:", ["stan pierwszy", "stan drugi", "stan trzeci"], 2]
    ].map(([q, o, a]) => ({ t: "radio", q, opts: abc(o), a })) },

  { sec: "HISTORIA POLSKI" },
  { id: "X", src: SRC + "X", pts: 4, area: "L",
    lead: "Poniżej znajdują się 4 zestawienia wydarzeń oznaczone numerami od 1 do 4. W każdym zestawieniu wskaż wydarzenie chronologicznie pierwsze:",
    parts: [
      ["bitwa pod Cedynią", "bitwa pod Grunwaldem", "bitwa pod Płowcami", 0],
      ["rządy Władysława Łokietka", "panowanie Bolesława II Śmiałego", "rządy Bolesława Chrobrego", 2],
      ["pokój w Kaliszu z Krzyżakami", "pokój w Budziszynie z niemieckim cesarzem", "I pokój toruński", 1],
      ["koronacja Bolesława II Śmiałego", "śmierć Bolesława III Krzywoustego", "zjazd gnieźnieński", 2]
    ].map(([x, y, z, a], i) => ({ t: "radio", q: (i + 1) + ".", opts: abc([x, y, z]), a })),
    note: "1 – Cedynia 972, Płowce 1331, Grunwald 1410. 2 – Chrobry 992–1025, Śmiały 1058–1079, Łokietek (król) 1320–1333. " +
      "3 – Budziszyn 1018, Kalisz 1343, I pokój toruński 1411. 4 – zjazd gnieźnieński 1000, koronacja Śmiałego 1076, śmierć Krzywoustego 1138." },

  { id: "XI", src: SRC + "XI", pts: 6, area: "L",
    lead: "Zaznacz prawidłową odpowiedź w poniższych zdaniach. Do każdego zdania pasuje tylko jedna prawidłowa odpowiedź:",
    parts: [
      ["1. Podczas zjazdu gnieźnieńskiego postanowiono utworzyć nowe biskupstwa w:", ["Kołobrzegu, Krakowie, Wrocławiu", "Poznaniu, Krakowie, Gdańsku", "Krakowie, Wrocławiu, Poznaniu."], 0],
      ["2. Święty Wojciech był biskupem:", ["Poznania", "Pragi", "Moguncji."], 1],
      ["3. W 1079 r., za rządów Bolesława II Śmiałego, zginął:", ["biskup Wojciech", "biskup Stanisław", "biskup Jordan"], 1],
      ["4. Kraków stał się główną siedzibą władców polskich od czasu rządów:", ["Mieszka II", "Kazimierza I Odnowiciela", "Bolesława II Śmiałego"], 1],
      ["5. Syn Bolesława III Krzywoustego, który otrzymał w dziedziczne władanie Mazowsze, to:", ["Władysław Wygnaniec", "Mieszko III Stary", "Bolesław IV Kędzierzawy"], 2],
      ["6. Ziemia, będąca częścią dzielnicy senioralnej zgodnie z testamentem Bolesława III Krzywoustego, to:", ["Śląsk", "Mazowsze", "Małopolska z Krakowem"], 2]
    ].map(([q, o, a]) => ({ t: "radio", q, opts: abc(o), a })) },

  { id: "XII", src: SRC + "XII", pts: 8, area: "L",
    lead: "Uzupełnij tekst odnoszący się do czasów Jagiellonów, wybierając właściwe informacje spośród podanych w nawiasach:",
    parts: [{ t: "gaptext",
      text: "Po śmierci {0} zgodnie z układem z królem Węgier Karolem Robertem Andegaweńskim tron w Polsce przypadł Ludwikowi " +
        "Węgierskiemu, którzy rządził do 1382 r. Następnie za zgodą polskich możnowładców na tronie zasiadła jego córka {1}. " +
        "Po wstąpieniu na tron używała oficjalnego tytułu „król Polski”. Doradcy stwierdzili, że powinna wyjść za mąż, aby to " +
        "małżeństwo przyczyniło się do zawarcia korzystnego dla Polski sojuszu. Wybór padł na władcę {2}, Władysława Jagiełłę. " +
        "Doszło do zawarcia unii między dwoma krajami w 1385 r. w {3}. Zgodnie z tym układem miało dojść do ślubu, lecz wcześniej " +
        "Jagiełło miał przyjąć chrzest. Tak zaczęła rządy kolejna dynastia – Jagiellonów, której ostatnim męskim przedstawicielem " +
        "na polskim tronie jako król był {4}. To za rządów tej dynastii doszło do kolejnych konfliktów z Krzyżakami. W wyniku " +
        "tzw. wojny trzynastoletniej zakończonej w 1466 r. udało się odzyskać ziemie nazywane {5}. Z kolei za rządów ostatniego " +
        "męskiego króla z dynastii Jagiellonów podpisano unię lubelską, która związała Królestwo Polskie i Wielkie Księstwo " +
        "Litewskie {6}. W jej wyniku Rzeczpospolita miała wspólny {7}.",
      gaps: [
        { opts: ["Władysława Łokietka", "Kazimierza Wielkiego"], a: 1 }, { opts: ["Elżbieta", "Jadwiga"], a: 1 },
        { opts: ["Wielkiego Księstwa Litewskiego", "Czech"], a: 0 }, { opts: ["Horodle", "Krewie"], a: 1 },
        { opts: ["Zygmunt II August", "Kazimierz IV Jagiellończyk"], a: 0 }, { opts: ["Prusami Książęcymi", "Prusami Królewskimi"], a: 1 },
        { opts: ["unią personalną", "unią realną"], a: 1 }, { opts: ["sejm", "język urzędowy"], a: 0 }
      ] }] },

  { id: "XIII", src: SRC + "XIII", pts: 3, area: "L",
    lead: "Zapoznaj się z tekstami pochodzącymi z piosenek T-Raperów znad Wisły. Wskaż, o jakim królu polskim jest mowa w poszczególnych tekstach:",
    parts: [
      ["„Kiedy już się tronem cieszył<br>Wśród rodaków i pieleszy,<br>Miał reformy na uwadze<br>I to te o dużej wadze.<br>" +
        "A dowodem tu konkretnym<br>Był Sejm Wielki Czteroletni,<br>Gdzie po jego to przemowie<br>Konstytucji tekst majowej<br>" +
        "Uchwalono, z tym że nacisk<br>Naszych notorycznych braci<br>Uruchomił Targowicę (...)”",
        ["Henryk Walezy", "Stanisław August Poniatowski", "Jan II Kazimierz Waza"], 1],
      ["„Jak już ducha król oddawał<br>Bardzo przykra zaszła sprawa -<br>B. Chmielecki (pan na Siczy)<br>Niczym w ringu nas wyliczył.<br>" +
        "Korsuń skończył te zawody,<br>A zaczęły Żółte Wody”",
        ["Zygmunt III Waza", "Władysław IV Waza", "Jan III Sobieski"], 1],
      ["„Jasnej Góry ksiądz Kordecki<br>Bronił, reszty zaś Czarniecki,<br>Który wojną podjazdową<br>Szweda tłukł bezpardonowo,<br>(...)<br>" +
        "On Krakowa mężnie bronił<br>Gdy na Śląsku król się schronił,<br>On uwolnił też Warszawę,<br>Lecz na krótko, bo niebawem<br>" +
        "Król w bój głupi wdał się z wrogiem,<br>Po czym przegrał i dał nogę”",
        ["Stefan Batory", "Michał Korybut Wiśniowiecki", "Jan II Kazimierz Waza"], 2]
    ].map(([txt, o, a], i) => ({ t: "radio", q: "<strong>Tekst nr " + (i + 1) + ":</strong>" + '<div class="quote">' + txt + "</div>", opts: abc(o), a })) },

  { id: "XIV", src: SRC + "XIV", pts: 10, area: "L",
    lead: "Oceń prawdziwość informacji podanych w poniższych zdaniach. Zaznacz „Prawda”, jeśli zdanie jest prawdziwe, a „Fałsz”, jeśli jest fałszywe:",
    parts: [
      ["1. W ramach artykułów henrykowskich królowie Polski zobowiązywali się m.in. do rezygnacji z monarchii dziedzicznej i uznania wolnej elekcji.", true],
      ["2. Henryk Walezy uciekł z Polski po tym, jak zmarł jego brat król Francji.", true],
      ["3. Bitwa pod Kircholmem w 1605 r. zakończyła się zwycięstwem armii polsko-litewskiej dowodzonej przez hetmana Stanisława Żółkiewskiego.", false],
      ["4. Powstanie Chmielnickiego rozpoczęło się za rządów Jana II Kazimierza Wazy.", false],
      ["5. Jedną z przyczyn wybuchu powstania Chmielnickiego było zmniejszenie stanu liczebnego rejestru kozackiego.", true],
      ["6. W wyniku ugody w Perejasławiu z 1654 r. Kozacy poddali Inflanty carowi rosyjskiemu.", false],
      ["7. Liberum veto to było prawo pojedynczego posła do zerwania obrad sejmu.", true],
      ["8. W 1655 r. Jan II Kazimierz Waza uciekł z Polski na Śląsk.", true],
      ["9. Potop szwedzki zakończył się powrotem do Polski większości Inflant z Rygą.", false],
      ["10. Pokój w Karłowicach z 1699 r. przyznawał Podole i część Ukrainy w ręce Imperium Osmańskiego.", false]
    ].map(([q, a]) => ({ t: "tf", q, a })),
    note: "3 – pod Kircholmem dowodził hetman Jan Karol Chodkiewicz. 4 – powstanie wybuchło w 1648 r., jeszcze za Władysława IV. " +
      "6 – w Perejasławiu Kozacy poddali się carowi wraz z Ukrainą; Inflant to nie dotyczyło. 9 – na mocy pokoju w Oliwie (1660) " +
      "większość Inflant z Rygą pozostała przy Szwecji. 10 – pokój w Karłowicach zwrócił Rzeczypospolitej Podole z Kamieńcem." },

  { id: "XV", src: SRC + "XV", pts: 3, area: "L",
    lead: "Przyjrzyj się obrazom, a następnie wybierz prawidłową odpowiedź odnoszącą się do ilustracji.",
    parts: [
      ["somosierra", "mid", "Bogumiła Olszewska, Wiesława Sudryk-Fertsch, Grzegorz Wojciechowski, <i>Wczoraj i dziś. Klasa 6</i>, wyd. Nowa Era, s. 209.",
        "Na obrazie przedstawiono bitwę:", ["pod Somosierrą", "pod Wiedniem", "pod Kłuszynem"], 0],
      ["raclawice", "", "T. Makowski, <i>Historia 6. Podróże w czasie</i>, wyd. GWO, s. 220.",
        "Na obrazie przedstawiono bitwę:", ["pod Korsuniem", "pod Racławicami", "pod Zieleńcami"], 1],
      ["sowinski", "", "T. Makowski, <i>Historia 7. Podróże w czasie</i>, wyd. GWO, s. 36.",
        "Na obrazie został przedstawiony:", ["Romuald Traugutt", "Piotr Wysocki", "gen. Józef Sowiński"], 2]
    ].map(([img, cls, zr, q, o, a], i) => ({ t: "radio",
      q: "Obraz nr " + (i + 1) + ":" + fig(img, cls, "Obraz nr " + (i + 1)) + '<p class="source">Źródło: ' + zr + "</p>" + q,
      opts: abc(o), a })),
    note: "1 – szarża szwoleżerów pod Somosierrą (1808). 2 – fragment Panoramy Racławickiej (1794). 3 – gen. Józef Sowiński w obronie Woli (1831)." },

  { id: "XVI", src: SRC + "XVI", pts: 10, area: "L",
    lead: "Wybierz właściwą odpowiedź:",
    parts: [
      ["1. Order Orła Białego został ustanowiony za rządów:", ["Jana III Sobieskiego", "Augusta II Mocnego", "Stanisława Augusta Poniatowskiego"], 1],
      ["2. Straż Praw jako najwyższa władza wykonawcza została ustanowiona w konstytucji:", ["3 maja z 1791 r.", "Księstwa Warszawskiego z 1807 r.", "Królestwa Polskiego z 1815 r."], 0],
      ["3. Do konfederacji targowickiej przystąpił:", ["Tadeusz Kościuszko", "Franciszek Ksawery Branicki", "Stanisław Staszic"], 1],
      ["4. Franciszek Ksawery Drucki-Lubecki był:", ["namiestnikiem Królestwa Polskiego", "ministrem skarbu Królestwa Polskiego", "wykładowcą Szkoły Podchorążych Piechoty w Warszawie"], 1],
      ["5. W 1848 r. zniesiono pańszczyznę i rozpoczęto proces uwłaszczenia chłopów pod zaborem:", ["pruskim", "rosyjskim", "austriackim"], 2],
      ["6. Statut organiczny został wprowadzony po powstaniu:", ["listopadowym", "krakowskim", "styczniowym"], 0],
      ["7. Historykiem, wykładowcą na Uniwersytecie Wileńskim i Warszawskim był:", ["Artur Grottger", "Joachim Lelewel", "Juliusz Słowacki"], 1],
      ["8. W XIX w. fabrykę maszyn rolniczych w Poznaniu otworzył:", ["Hipolit Cegielski", "Aleksander Wielopolski", "Karol Marcinkowski"], 0],
      ["9. Ostatnim dyktatorem powstania styczniowego był:", ["Marian Langiewicz", "Ludwik Mierosławski", "Romuald Traugutt"], 2],
      ["10. Car Aleksander II wydał ukaz o uwłaszczeniu chłopów w roku:", ["1860", "1864", "1866"], 1]
    ].map(([q, o, a]) => ({ t: "radio", q, opts: abc(o), a })) },

  { id: "XVII", src: SRC + "XVII", pts: 7, area: "L",
    lead: "Zapoznaj się z tekstem źródłowym. Następnie wykorzystując wiedzę źródłową i pozaźródłową, oceń prawdziwość informacji podanych w poniższych zdaniach. Zaznacz „Prawda”, jeśli zdanie jest prawdziwe, a „Fałsz”, jeśli jest fałszywe:",
    html: '<div class="quote"><p><i>„Od kilkunastu już dni wiedzieliśmy, że lada dzień będziemy wezwani do działania i że ten dzień jest bliski. ' +
      "Mieliśmy, każdy z nas, wiadomą sobie czynność do spełnienia. Dzisiaj, 29 listopada, miało już zapaść stanowczo postanowienie, " +
      "i o tym zawiadomić nas miano. W tym celu wieczorem zebraliśmy się, kilku nas cywilnych, w jednej cukierni na Krakowskim " +
      "Przedmieściu. (…) Dobrze się już ściemniło, kiedyśmy do posągu Sobieskiego, który według planu miał być punktem zbornym " +
      "dla oddziału belwederskiego, kiedy błysnęła łuna na Solcu – hasło powstania na wszystkich punktach, a tymczasem nie było, " +
      "jak pół do szóstej – a nas wszystkich przy posągu ledwo kilkunastu. W tej chwili uderzono na alarm w koszarach – odezwały " +
      "się dzwonki odwachów – posyłki żołnierskie zaczęły się przemykać po lasku. W tym, niepojętym dla nas, rozruchu nie " +
      "pozostawało nam, jak rozproszyć się i przeczekać aż rzecz się wyjaśni. (…) Nie było innej rady, jak porozumieć się ze " +
      "szkołą podchorążych. (…) Nabielak znowu pobiegł do szkoły podchorążych i znowu miał wracać z niczym, kiedy spotkał " +
      "Wysockiego. (…) Obliczyliśmy się – było nas osiemnastu. Nabiliśmy karabiny i ruszyliśmy w pochód dwoma oddziałami, " +
      "złożonymi każdy z dziewięciu ludzi. (…) Wkrótce musieliśmy przyspieszyć kroku; usłyszeliśmy strzał i krzyk człowieka " +
      "z Ogrodu (…). Jednocześnie prawie z tym strzałem wpadliśmy przez bramę na dziedziniec Belwederu. (…) Przebiegliśmy pędem, " +
      "z łoskotem, którego łatwo można się domyślić; dół i pierwsze piętro i nigdzie księcia”</i></p></div>" +
      '<p class="source"><i>Źródło: M. Ciejko, Notatki z lekcji. Historia. Wiek XIX, Kraków 2011, s. 48.</i></p>',
    parts: [
      ["1. Tekst źródłowy odnosi się do wydarzeń mających miejsce podczas powstania styczniowego.", false],
      ["2. W tekście przedstawiono noc wybuchu powstania listopadowego.", true],
      ["3. Opisywany wybuch powstania miał miejsce pod zaborem rosyjskim.", true],
      ["4. Oddział belwederski pojmał wielkiego księcia Konstantego.", false],
      ["5. Oddział belwederski ruszył do walki na Belweder bez broni.", false],
      ["6. Przedstawione w tekście źródłowym powstanie zakończyło się uchwaleniem konstytucji Królestwa Polskiego.", false],
      ["7. W czasie przedstawionego w tekście źródłowym powstania carem Rosji był Aleksander II.", false]
    ].map(([q, a]) => ({ t: "tf", q, a })),
    note: "Tekst opisuje noc 29 listopada 1830 r. (powstanie listopadowe). 4 – wielki książę Konstanty zdołał się ukryć („nigdzie księcia”). " +
      "5 – „Nabiliśmy karabiny”. 6 – po klęsce powstania car zniósł konstytucję i nadał Statut organiczny (1832). 7 – carem był Mikołaj I." }
];
