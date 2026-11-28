// Dane testu interaktywnego dla tools/zbuduj_test_interaktywny.py (format jak w tools/przyklad_testu_interaktywnego.js).
// Oryginalny arkusz etapu rejonowego 2018/2019 (KO Bydgoszcz, 10.12.2018, 90 minut, 17 zadań, 100 p.);
// odpowiedzi z oficjalnego klucza (referencje/arkusze/2018-2019-rejonowy-historia-k.pdf), sprawdzone merytorycznie.
// Zadania otwarte (tabele, krzyżówki, wpisywanie nazw) zamieniono na wybór z listy – 1 pole = 1 p., liczba pól = punktacja zadania.
// Zadania IV, VII, IX i XIV przeniesiono bez zmian z output/test_rejonowy_wariant_R2_interaktywny.html.
//   python3 tools/zbuduj_test_interaktywny.py tools/dane_interaktywne/rejonowy_2018_2019.js --out output/test_rejonowy_2018_2019_interaktywny.html
const META = {
  wariant: "2018/2019",
  konkurs: "Wojewódzki Konkurs Przedmiotowy z Historii",
  etap: "Etap II – rejonowy",
  zakres: "starożytność – XIX wiek (zakres arkusza 2018/2019)",
  czas_min: 90,
  opis: "Oryginalny arkusz etapu rejonowego Kuratorium Oświaty w Bydgoszczy z 10 grudnia 2018 r. (90 minut, 17 zadań, 100 p.). " +
    "Treść zadań, kolejność zadań i punktacja bez zmian, odpowiedzi zgodne z oficjalnym kluczem (kuratorium.bydgoszcz.pl). " +
    "W arkuszu papierowym część odpowiedzi wpisywało się samodzielnie (tabele, krzyżówki, nazwy) – tutaj wybiera się je z listy. " +
    "Ilustracje pochodzą z PDF-u arkusza, źródła podano przy ilustracjach. To nie jest oficjalny arkusz konkursowy."
};
const IMG = {
  symbole: "assets/rejonowy_1819_symbole.jpg",
  budowle: "assets/rejonowy_1819_budowle.jpg",
  waza: "assets/rejonowy_1819_waza.jpg",
  stany: "assets/rejonowy_1819_stany.jpg",
  herb: "assets/rejonowy_1819_herb.jpg",
  mapa: "assets/rejonowy_1819_mapa.jpg",
  powstania: "assets/rejonowy_1819_powstania.jpg"
};
const fig = (img, cls, alt) => '<figure class="' + cls + '"><img alt="' + alt + '" src="' + IMG[img] + '"></figure>';
const zr = t => '<p class="source"><i>Źródło: ' + t + "</i></p>";
const SRC = "2018/2019, zad. ";

const RELIGIE = ["buddyzm", "islam", "judaizm", "hinduizm", "chrześcijaństwo"];
const BOGOWIE = ["Jahwe", "Ahura Mazda", "Allah (Allach)", "Brahma", "Jezus Chrystus"];
const SWIATYNIE = ["meczet", "pagoda", "kościół", "zikkurat", "synagoga"];
const BUDOWLE = ["Panteon", "Koloseum", "Piramidy w Gizie", "Partenon", "Wielki Zikkurat w Ur"];
const PANSTWA = ["Persja", "Egipt", "Ateny (Grecja)", "Babilonia (Mezopotamia)", "Rzym (Cesarstwo Rzymskie)"];
const POWSTANIA = ["powstanie listopadowe", "powstanie krakowskie", "powstanie styczniowe", "powstanie kościuszkowskie"];

const TASKS = [
  { id: "I", src: SRC + "I", pts: 9, area: "P",
    lead: "Poniżej umieszczono symbole trzech religii monoteistycznych. Rozpoznaj je i korzystając z własnej wiedzy uzupełnij tabelę – wybierz właściwe odpowiedzi.",
    html: fig("symbole", "", "Symbole trzech religii") + zr("https://wszystkiesymbole.pl/Kategoria/symbole-religijne/"),
    parts: [
      ["A – nazwa religii", RELIGIE, 2], ["A – imię Boga", BOGOWIE, 0], ["A – nazwa świątyni (miejsce modlitw)", SWIATYNIE, 4],
      ["B – nazwa religii", RELIGIE, 4], ["B – imię Boga", BOGOWIE, 4], ["B – nazwa świątyni (miejsce modlitw)", SWIATYNIE, 2],
      ["C – nazwa religii", RELIGIE, 1], ["C – imię Boga", BOGOWIE, 2], ["C – nazwa świątyni (miejsce modlitw)", SWIATYNIE, 0]
    ].map(([q, opts, a]) => ({ t: "select", q, opts, a })),
    note: "A – gwiazda Dawida: judaizm, Jahwe, synagoga. B – ryba (ichthys): chrześcijaństwo, Jezus Chrystus, kościół. " +
      "C – półksiężyc z gwiazdą: islam, Allah (w kluczu pisownia „Allach”), meczet. W arkuszu źródłowym tabelę wypełniało się samodzielnie." },

  { id: "II", src: SRC + "II", pts: 6, area: "P",
    lead: "Rozpoznaj budowle starożytne i przy odpowiednich literach wybierz ich nazwy oraz państwo, w którym powstała.",
    html: fig("budowle", "", "Budowle starożytne A, B, C"),
    parts: [
      ["A – nazwa budowli", BUDOWLE, 3], ["A – państwo", PANSTWA, 2],
      ["B – nazwa budowli", BUDOWLE, 1], ["B – państwo", PANSTWA, 4],
      ["C – nazwa budowli", BUDOWLE, 2], ["C – państwo", PANSTWA, 1]
    ].map(([q, opts, a]) => ({ t: "select", q, opts, a })),
    note: "A – Partenon (świątynia Ateny na Akropolu), Ateny. B – Koloseum (amfiteatr Flawiuszów), Rzym – cesarstwo. " +
      "C – piramidy w Gizie (m.in. Cheopsa), Egipt. W arkuszu źródłowym nazwy wpisywało się samodzielnie." },

  { id: "III", src: SRC + "III", pts: 5, area: "P",
    lead: "Poniżej umieszczono ilustrację przedstawiającą przedmiot związany z kulturą starożytnej Grecji. Rozpoznaj go i uzupełnij tekst umieszczony poniżej, wybierając brakujące informacje.",
    html: fig("waza", "narrow", "Waza grecka") + zr("https://sites.google.com/site/11historiastarozytna11/kultura-starozytnej-grecji/malarstwo-figuratywne"),
    parts: [{ t: "gaptext",
      text: "Powyższa ilustracja przedstawia wazę grecką. Naczynia te wykonywano z {0}. Malowidła wykonano w stylu {1}. " +
        "Przedstawiają one jedną z dyscyplin pięcioboju – {2}. Były one rozgrywane w czasie igrzysk sportowych. " +
        "Najważniejsze odbywały się w mieście {3} ku czci boga Zeusa. Pierwsze z nich odbyły się {4} lata temu.",
      gaps: [
        { opts: ["marmuru", "gliny", "brązu"], a: 1 },
        { opts: ["czarnofigurowym", "czerwonofigurowym", "geometrycznym"], a: 0 },
        { opts: ["rzut dyskiem", "zapasy", "bieg"], a: 2 },
        { opts: ["Delfy", "Olimpia", "Korynt"], a: 1 },
        { opts: ["2293", "3293", "2793"], a: 2 }
      ] }],
    note: "Czarne postacie na jasnym tle gliny – styl czarnofigurowy; biegacze – bieg (stadion). Igrzyska w Olimpii ku czci Zeusa; " +
      "pierwsze w 776 r. p.n.e., czyli 2793 lata przed rokiem arkusza (2018; bez roku zerowego: 776 + 2018 − 1). " +
      "W arkuszu źródłowym luki uzupełniało się samodzielnie." },

  { id: "IV", src: SRC + "IV", pts: 10, area: "P",
    lead: "Poniżej znajduje się 10 pytań, do których przygotowano po 4 odpowiedzi. Tylko jedna jest prawdziwa. Zaznacz prawidłową odpowiedź.",
    parts: [
      ["1. Monarchią despotyczną w czasach starożytnych było państwo:", ["Egipt,", "Grecja,", "Rzym,", "Indie."], 0],
      ["2. Pierwszą formą ustroju starożytnego Rzymu było:", ["cesarstwo,", "republika,", "królestwo,", "demokracja."], 2],
      ["3. Urzędnikiem republiki rzymskiej powoływanym w sytuacjach krytycznych dla państwa był:", ["konsul,", "dyktator,", "pretor,", "edyl."], 1],
      ["4. Monarchia Karola Wielkiego była monarchią:", ["patrymonialną,", "parlamentarną,", "absolutną,", "konstytucyjną."], 0],
      ["5. Parlament angielski ukształtował się w wieku:", ["XII,", "XIV,", "XIII,", "XV."], 2],
      ["6. Autorem powiedzenia „Państwo to ja” podkreślającego władzę absolutną był król Ludwik:", ["XV,", "XIII,", "XVI,", "XIV."], 3],
      ["7. Król Francji Ludwik XVI zmarł w 1793 roku w wyniku:", ["ran odniesionych w pojedynku,", "ścięcia na gilotynie,", "długiej choroby,", "nieszczęśliwego wypadku."], 1],
      ["8. Absolutyzm oświecony ukształtował się pod wpływem haseł epoki:", ["Baroku,", "Renesansu,", "Średniowiecza,", "Oświecenia."], 3],
      ["9. Zasadę trójdzielności władzy zastosowano po raz pierwszy w konstytucji:", ["USA,", "Polski,", "Francji,", "Austrii."], 0],
      ["10. W wyniku rewolucji francuskiej prawo do udziału w rządzeniu państwem uzyskali:", ["duchowni,", "szlachta,", "burżuazja,", "chłopi."], 2]
    ].map(([q, o, a]) => ({ t: "radio", q, opts: lettered(o), a })) },

  { id: "V", src: SRC + "V", pts: 5, area: "P",
    lead: "Poniżej znajduje się ilustracja przedstawiająca przedstawicieli trzech stanów w średniowieczu. Rozpoznaj je i dokończ zdania, wybierając właściwą odpowiedź.",
    html: fig("stany", "mid", "Przedstawiciele trzech stanów") +
      zr("https://pl.wikipedia.org/wiki/Stan_(zbiorowo%C5%9B%C4%87_spo%C5%82eczna)#/media/File:Cleric-Knight-Workman.jpg"),
    parts: [
      ["1. Postać z lewej strony symbolizuje przedstawiciela:", 0],
      ["2. Postać w środku symbolizuje przedstawiciela:", 1],
      ["3. Postać z prawej strony symbolizuje przedstawiciela:", 2],
      ["4. Na ilustracji nie ma przedstawiciela:", 3]
    ].map(([q, a]) => ({ t: "select", q, a,
      opts: ["duchowieństwa (stanu duchownego)", "rycerstwa (stanu rycerskiego)", "chłopstwa (stanu chłopskiego)", "mieszczaństwa (stanu mieszczańskiego)"] }))
      .concat([{ t: "select", q: "5. Szlachta wywodziła się ze stanu:", opts: ["duchownego", "mieszczańskiego", "rycerskiego", "chłopskiego"], a: 2 }]),
    note: "Duchowny (tonsura), rycerz (hełm garnczkowy, kolczuga, tarcza), chłop (łopata). Brak mieszczanina. Szlachta wywodzi się z rycerstwa. " +
      "Karty odpowiedzi z początkami zdań nie ma w materiałach – początki zdań odtworzono z klucza." },

  { id: "VI", src: SRC + "VI", pts: 5, area: "P",
    lead: "Poniżej znajduje się pięć zdań dotyczących skutków odkryć geograficznych XV i XVI wieku. Oceń prawdziwość zdań. Zaznacz „Prawda”, jeśli zdanie jest prawdziwe, a „Fałsz”, jeśli jest fałszywe.",
    html: "<p><strong>ODKRYCIA GEOGRAFICZNE:</strong></p>",
    parts: [
      ["1. spowodowały napływ złota i srebra do Europy.", true],
      ["2. doprowadziły do przeludnienia Europy Zachodniej.", false],
      ["3. potwierdziły teorię o istnieniu krańców świata i żyjących tam potworach.", false],
      ["4. spowodowały powstanie kolonii przynoszących zyski państwom europejskim.", true],
      ["5. doprowadziły do zniszczenia kultury Majów, Inków i Azteków.", true]
    ].map(([q, a]) => ({ t: "tf", q, a })),
    note: "2 – odkrycia nie wywołały przeludnienia, przeciwnie – część ludności emigrowała do kolonii. " +
      "3 – podróże (zwłaszcza wyprawa Magellana) potwierdziły kulistość Ziemi i obaliły wyobrażenia o krańcach świata." },

  { id: "VII", src: SRC + "VII", pts: 5, area: "P",
    lead: "Poniżej umieszczono charakterystyki pięciu epok w historii kultury. Przeczytaj je uważnie, następnie wybierz ich nazwy.",
    parts: [
      ["1. Początek tej epoki przypada na pierwsze lata XIX wieku w Anglii i Niemczech. Główną jej cechą był bunt przeciwko ideałom oświecenia, przeciwko feudalizmowi, absolutyzmowi, mieszczańskim ideałom życia, konwenansom krępującym jednostkę. Przedmiotem rozważań była wolność jednostki, wolność narodu oraz kult uczucia.", 3],
      ["2. Narodziła się w XV wieku we Włoszech, trwała w Europie do końca XVI wieku. W tym okresie odrodziła się kultura czasów starożytnej Grecji i Rzymu. Artyści w swych dziełach nawiązywali do mitologii, w architekturze wykorzystywano m.in. tympanony, łuki, kolumny i kopuły.", 2],
      ["3. Kierunek w kulturze europejskiej, którego trwanie datuje się od końca XVI wieku do XVIII wieku. Nieoficjalny styl Kościoła katolickiego czasów potrydenckich, charakteryzujący się bogactwem i przepychem.", 0],
      ["4. Ukształtowała się w połowie V wieku i trwała do końca XIV wieku. W tym czasie powstała większość państw europejskich, język łaciński był językiem uniwersalnym, w rzeźbie i malarstwie przeważała tematyka religijna, w architekturze obowiązywały dwa style: romański i gotycki.", 4],
      ["5. Narodziła się w XVIII wieku. Jej podstawą był ruch intelektualny, który poddał surowej krytyce ustalone przez wieki poglądy i postawy. U jej podstaw leżały: racjonalizm i empiryzm. Powstał nowy ideał człowieka, koncepcje naturalnych praw i wolności człowieka, trójpodziału władzy w państwie.", 1]
    ].map(([q, a]) => ({ t: "select", q, opts: ["Barok", "Oświecenie", "Renesans (Odrodzenie)", "Romantyzm", "Średniowiecze"], a })),
    note: "W arkuszu źródłowym nazwy epok wpisywało się samodzielnie – tutaj wybiera się je z listy." },

  { id: "VIII", src: SRC + "VIII", pts: 5, area: "P",
    lead: "Rozwiąż krzyżówkę – do każdego objaśnienia wybierz właściwe hasło. Miejsca związane z epoką napoleońską:",
    parts: [
      ["1. Starcie zbrojne, do którego doszło 18 czerwca 1815 roku, ostatnia bitwa Napoleona Bonaparte.", ["Ligny", "Wagram", "Waterloo", "Iławka Pruska (Eylau)"], 2],
      ["2. Bitwa, która toczyła się od 26 do 29 listopada 1812 roku pomiędzy wycofującymi się spod Moskwy wojskami francuskimi i ich sojusznikami a wojskami rosyjskimi.", ["Borodino", "Berezyna", "Smoleńsk", "Małojarosławiec"], 1],
      ["3. Nazywana „bitwą narodów” – starcie zbrojne stoczone w dniach 16–19 października 1813 roku między wojskami francuskimi i ich sojusznikami a wojskami koalicji antyfrancuskiej.", ["Drezno", "Lützen", "Budziszyn", "Lipsk"], 3],
      ["4. Miasto, w którym w 1814 roku ogłoszono detronizację Napoleona.", ["Wiedeń", "Paryż", "Londyn", "Berlin"], 1],
      ["5. Bitwa stoczona 2 grudnia 1805 roku, w czasie której Francuzi rozgromili połączone siły austriacko-rosyjskie.", ["Ulm", "Jena", "Austerlitz", "Frydland"], 2]
    ].map(([q, o, a]) => ({ t: "radio", q, opts: lettered(o), a })),
    note: "Waterloo (1815), Berezyna (1812), Lipsk (1813), Paryż (senat ogłosił detronizację 2–3 kwietnia 1814), Austerlitz (1805). " +
      "Hasło krzyżówki: TYLŻA (w arkuszu nie było punktowane osobno). W objaśnieniu 5 usunięto oczywistą literówkę arkusza („rozgromili pod połączone siły”)." },

  { id: "IX", src: SRC + "IX", pts: 5, area: "L",
    lead: "Przeczytaj uważnie fragment Kroniki Galla Anonima poświęcony jednemu z władców i, korzystając z informacji w nim zawartych oraz własnej wiedzy, dokończ zdania umieszczone pod tekstem, wybierając właściwą informację.",
    html: '<div class="quote"><p>Pewnego dnia siedział (…) w mieście Krakowie przed pałacem w otoczeniu swego dworu i oglądał rozłożone na kobiercach haracze Rusinów i innych ludów, składających (mu) daniny. Otóż zdarzyło się, że był przy tym obecny pewien ubogi a obcy kleryk i zobaczył ogrom tych wszystkich skarbów. A gdy tak z niezmiernym podziwem wbijał oczy w te masy bogactw i pomyślał [przy tym] o własnym ubóstwie, westchnął z głośnym jękiem. Zapytany więc przez króla, o czym myślał, wzdychając tak żałośnie, kleryk z drżeniem odparł: „Królu – panie! przypatrując się swojej nędzy i swemu ubóstwu, a waszej chwale i waszemu majestatowi, porównywałem, jak niepodobne są sobie szczęście i bieda, i westchnąłem z wielkiej boleści!” Wtedy (…) król rzecze: „Jeżeli z powodu ubóstwa westchnąłeś, to znalazłeś w królu (…) pocieszyciela swego niedostatku. Przystąp tedy do bogactw, które (tak) podziwiasz, i ilekolwiek zdołasz za jednym razem unieść, niech będzie twoim!” – Przystąpiwszy tedy ów biedaczek tak wyładował złotem i srebrem swój płaszcz, że mu pękł od zbytniego ciężaru, a kosztowności się wysypały. Wtedy szczodry król zerwał płaszcz ze swych ramion, dał go biednemu klerykowi (…) i pomagając mu, jeszcze większymi kosztownościami go obładował.</p></div>' +
      '<p class="source">Źródło: http://www.historiapolski.eu/viewtopic.php?f=22&amp;t=171&amp;start=30</p>',
    parts: [
      ["1. Powyższy fragment dotyczy króla", ["Bolesława Śmiałego", "Bolesława Chrobrego"], 0],
      ["2. Opisane wydarzenia miały miejsce w", ["I połowie XI wieku", "II połowie XI wieku"], 1],
      ["3. Fragment kroniki podkreśla … władcy.", ["hojność", "skąpstwo"], 0],
      ["4. Władca przedstawiony we fragmencie kroniki związany był ze", ["św. Stanisławem", "św. Wojciechem"], 0],
      ["5. Gall Anonim pisał swoją kronikę", ["w czasach opisanego władcy", "po śmierci opisanego władcy"], 1]
    ].map(([q, opts, a]) => ({ t: "radio", q, opts, a })) },

  { id: "X", src: SRC + "X", pts: 5, area: "L",
    lead: "Poniżej znajduje się 15 postaci historycznych związanych z historią i kulturą Polski. Uporządkuj je – dla każdej grupy wybierz trzy postacie w kolejności, w jakiej żyły chronologicznie (pierwsza → druga → trzecia).",
    html: '<div class="box">Michał Korybut Wiśniowiecki • Ignacy Krasicki • Jan Długosz • Stefan Batory • Wit Stwosz • Jan Kochanowski • ' +
      "Zygmunt I Stary • Wincenty Kadłubek • Bernardo Bellotto • Jan Andrzej Morsztyn • Gall Anonim • August II Mocny • " +
      "Jan Olbracht • Artur Grottger • Władysław Jagiełło</div>",
    parts: [
      ["KRONIKARZE", ["Gall Anonim → Wincenty Kadłubek → Jan Długosz", "Wincenty Kadłubek → Gall Anonim → Jan Długosz",
        "Gall Anonim → Jan Długosz → Wincenty Kadłubek", "Gall Anonim → Wincenty Kadłubek → Jan Andrzej Morsztyn"], 0],
      ["PISARZE", ["Jan Kochanowski → Ignacy Krasicki → Jan Andrzej Morsztyn", "Jan Andrzej Morsztyn → Jan Kochanowski → Ignacy Krasicki",
        "Jan Kochanowski → Ignacy Krasicki → Artur Grottger", "Jan Kochanowski → Jan Andrzej Morsztyn → Ignacy Krasicki"], 3],
      ["ARTYŚCI", ["Bernardo Bellotto → Wit Stwosz → Artur Grottger", "Wit Stwosz → Artur Grottger → Bernardo Bellotto",
        "Wit Stwosz → Bernardo Bellotto → Artur Grottger", "Wit Stwosz → Bernardo Bellotto → Ignacy Krasicki"], 2],
      ["JAGIELLONOWIE", ["Władysław Jagiełło → Zygmunt I Stary → Jan Olbracht", "Władysław Jagiełło → Jan Olbracht → Zygmunt I Stary",
        "Jan Olbracht → Władysław Jagiełło → Zygmunt I Stary", "Władysław Jagiełło → Jan Olbracht → Stefan Batory"], 1],
      ["KRÓLOWIE ELEKCYJNI", ["Michał Korybut Wiśniowiecki → Stefan Batory → August II Mocny", "Stefan Batory → August II Mocny → Michał Korybut Wiśniowiecki",
        "Stefan Batory → Michał Korybut Wiśniowiecki → Jan Olbracht", "Stefan Batory → Michał Korybut Wiśniowiecki → August II Mocny"], 3]
    ].map(([q, o, a]) => ({ t: "radio", q, opts: lettered(o), a })),
    note: "Kronikarze: Gall Anonim (XII w.), Wincenty Kadłubek (XII/XIII w.), Jan Długosz (XV w.). Pisarze: Kochanowski (1530–1584), " +
      "Morsztyn (1621–1693), Krasicki (1735–1801). Artyści: Wit Stwosz (XV/XVI w.), Bernardo Bellotto (1722–1780), Artur Grottger (1837–1867). " +
      "Jagiellonowie: Władysław Jagiełło, Jan Olbracht (ur. 1459), Zygmunt I Stary (ur. 1467). Królowie elekcyjni: Stefan Batory (1576–1586), " +
      "Michał Korybut Wiśniowiecki (1669–1673), August II Mocny (od 1697). W arkuszu 15 nazwisk wpisywało się do tabeli 5 × 3 za 5 p.; " +
      "klucz nie podaje zasad punktacji, więc przyjęto 1 p. za cały wiersz (grupę). W arkuszu pisownia „Belotto” – poprawiono na Bellotto." },

  { id: "XI", src: SRC + "XI", pts: 5, area: "L",
    lead: "Poniżej umieszczono herb państwa polskiego. Korzystając z własnej wiedzy wykonaj polecenia znajdujące się pod ilustracją, wybierając właściwą odpowiedź.",
    html: fig("herb", "mid", "Herb państwa polskiego z literami A, B, C") + zr("http://www.herby.umk.pl/wystawa/herb/"),
    parts: [
      ["1. Jak nazywano państwo, którego symbolem był powyższy herb?", ["Księstwo Warszawskie", "Rzeczpospolita Obojga Narodów", "Wielkie Księstwo Litewskie", "Królestwo Polskie (kongresowe)"], 1],
      ["2. Po jakim wydarzeniu historycznym państwo to zostało utworzone?", ["unia w Krewie", "unia horodelska", "unia brzeska", "unia lubelska"], 3],
      ["3. Za panowania którego władcy miało miejsce to wydarzenie?", ["Zygmunta I Starego", "Stefana Batorego", "Zygmunta II Augusta", "Władysława Jagiełły"], 2],
      ["4. Jak nazywają się elementy zaznaczone na ilustracji literami A i B?", ["A – Orzeł (biały), B – Pogoń (litewska)", "A – Pogoń (litewska), B – Orzeł (biały)", "A – Pogoń (litewska), B – Gryf", "A – Kolumny Giedymina, B – Orzeł (biały)"], 1],
      ["5. Jaki ustrój polityczny symbolizuje element oznaczony literą C?", ["republikę", "teokrację", "oligarchię", "monarchię (królestwo)"], 3]
    ].map(([q, o, a]) => ({ t: "radio", q, opts: lettered(o), a })),
    note: "Herb Rzeczypospolitej Obojga Narodów (Orzeł i Pogoń), utworzonej po unii lubelskiej 1569 r. za Zygmunta II Augusta; " +
      "korona – monarchia. Klucz podaje w pyt. 4 dwie nazwy (A i B) za łącznie 1 p., dlatego pyt. 4 to jedno pole." },

  { id: "XII", src: SRC + "XII", pts: 10, area: "L",
    lead: "Rozwiąż krzyżówkę – do każdego objaśnienia (podanych w przypadkowej kolejności) wybierz właściwe hasło.",
    parts: [
      ["1. Ciężkozbrojna jazda polska (XVI-XVIII w.) uzbrojona m.in. w półzbroje ze skrzydłami, szyszaki oraz kopie i broń białą sieczną;", ["husaria", "pancerni", "lisowczycy", "dragonia"], 0],
      ["2. Zbrojne wystąpienie szlachty przeciw królowi pod hasłami obrony praw i swobód szlacheckich;", ["sejmik", "pospolite ruszenie", "rokosz", "trybunał"], 2],
      ["3. Wybór króla przez ogół szlachty;", ["koronacja", "sukcesja", "interregnum", "elekcja"], 3],
      ["4. Zrzeczenie się tronu przez władcę;", ["detronizacja", "abdykacja", "regencja", "interregnum"], 1],
      ["5. Najważniejszy dokument w państwie (ustawa zasadnicza) określający ustrój państwa, prawa i obowiązki obywateli;", ["przywilej", "konstytucja", "statut", "edykt"], 1],
      ["6. Z języka greckiego – rządy nielicznych, określenie grupy magnatów dominujących w życiu politycznym państwa;", ["demokracja", "arystokracja", "oligarchia", "tyrania"], 2],
      ["7. Szczególnie ważny publicznie ogłaszany list królewski, później również proklamacje hetmanów, wojewodów, konfederacji;", ["diariusz", "przywilej", "bulla", "uniwersał"], 3],
      ["8. Związek zbrojny szlachty organizowany w celu wywalczenia ważnych celów politycznych;", ["sejmik", "konfederacja", "senat", "pospolite ruszenie"], 1],
      ["9. Potoczne określenie oddziałów chłopskich uzbrojonych w kosy, walczących w powstaniu kościuszkowskim;", ["kosynierzy", "lisowczycy", "pancerni", "piechota łanowa"], 0],
      ["10. Styl życia i myślenia szlachty polskiej w XVII wieku, którego cechami były m. in.: wiara w pochodzenie od starożytnych Sarmatów, duma z wolności i równości członków stanu szlacheckiego.", ["humanizm", "barok", "sarmatyzm", "kontrreformacja"], 2]
    ].map(([q, o, a]) => ({ t: "radio", q, opts: lettered(o), a })),
    note: "Hasła: husaria, rokosz, elekcja, abdykacja, konstytucja, oligarchia, uniwersał, konfederacja, kosynierzy, sarmatyzm – 10 haseł za 10 p. " +
      "Hasło główne krzyżówki: LIBERUM VETO (w arkuszu nie było punktowane osobno). Numery objaśnień dodano tylko dla porządku." },

  { id: "XIII", src: SRC + "XIII", pts: 5, area: "L",
    lead: "Poniżej umieszczono mapę Rzeczpospolitej Obojga Narodów. Korzystając z własnej wiedzy i analizy mapy oceń, które ze zdań znajdujących się pod mapą są prawdziwe, a które fałszywe.",
    html: fig("mapa", "", "Mapa Rzeczypospolitej Obojga Narodów z literami A–D") +
      zr("https://pl.wikipedia.org/wiki/Wojna_polsko-rosyjska_(1609%E2%80%931618)#/media/File:Rzeczpospolita_Dymitriads.png"),
    parts: [
      ["1. Mapa przedstawia Rzeczpospolitą w XVI wieku.", false],
      ["2. Literą A na mapie oznaczono teren Inflant.", true],
      ["3. Literą B na mapie oznaczono ziemię, która stała się lennem Rzeczypospolitej w XV wieku.", true],
      ["4. Literą C na mapie oznaczono ziemię siewierską.", false],
      ["5. Literą D na mapie oznaczono teren, który w II połowie XVII wieku został włączony do Rosji.", true]
    ].map(([q, a]) => ({ t: "tf", q, a })),
    note: "1 – mapa przedstawia Rzeczpospolitą z początku XVII w. (okres dymitriad i wojny z Rosją 1609–1618, z ziemią smoleńską). " +
      "3 – Prusy Zakonne stały się lennem Polski na mocy II pokoju toruńskiego (1466); od 1525 r. jako Prusy Książęce. " +
      "4 – literą C oznaczono ziemię smoleńską (Smoleńsk). 5 – zgodnie z kluczem: ziemie na wschód od Dniepru przypadły Rosji " +
      "na mocy rozejmu w Andruszowie (1667), a Zaporoże – na mocy pokoju Grzymułtowskiego (1686). W arkuszu źródłowym numery zdań wpisywało się do tabeli." },

  { id: "XIV", src: SRC + "XIV", pts: 4, area: "L",
    lead: "Połącz odpowiednio nazwy instytucji utworzonych w XVIII wieku z ich krótką charakterystyką.",
    html: '<ul class="list"><li><strong>A.</strong> Pierwsza świecka szkoła kształcąca kadry oficerskie, a zarazem przysposabiająca młodzież szlachecką do życia publicznego.</li>' +
      '<li><strong>B.</strong> Szkoła średnia dla młodzieży szlacheckiej, w której nauczano przedmiotów matematyczno-przyrodniczych.</li>' +
      '<li><strong>C.</strong> Pierwsze ministerstwo edukacji, którego celem była reforma polskiego systemu szkolnego.</li>' +
      '<li><strong>D.</strong> Jego zadaniem było przygotowanie nowoczesnych programów nauczania i podręczników do wszystkich typów szkół.</li></ul>',
    parts: [
      ["KOMISJA EDUKACJI NARODOWEJ", 2], ["SZKOŁA RYCERSKA", 0], ["TOWARZYSTWO DO KSIĄG ELEMENTARNYCH", 3], ["COLLEGIUM NOBILIUM", 1]
    ].map(([q, a]) => ({ t: "select", inline: true, q, opts: ["A", "B", "C", "D"], a })) },

  { id: "XV", src: SRC + "XV", pts: 6, area: "L",
    lead: "Poniżej znajdują się fragmenty Konstytucji 3 Maja 1791 roku. Przeczytaj uważnie tekst i odpowiedz na pytania, wybierając właściwą odpowiedź.",
    html: '<div class="quote">' +
      "<p><strong>I Religia panująca</strong><br>Religią narodową panującą jest i będzie wiara święta rzymska katolicka ze wszystkimi jej prawami; (...)</p>" +
      "<p><strong>II Szlachta i ziemianie</strong><br>Szanując pamięć przodków naszych jako fundatorów rządu wolnego, stanowi szlacheckiemu wszystkie swobody, wolności, prerogatywy pierwszeństwa w życiu prywatnym i publicznym najuroczyściej zapewniamy;(...)</p>" +
      "<p><strong>III Miasta i mieszczanie</strong><br>Prawo na teraźniejszym sejmie zapadłe pod tytułem „Miasta nasze królewskie wolne w państwach Rzeczypospolitej” w zupełności utrzymane mieć chcemy i za część niniejszej konstytucji deklarujemy;(...)</p>" +
      "<p><strong>IV Chłopi włościanie</strong><br>Lud rolniczy, spod którego ręki płynie najobfitsze bogactw krajowych źródło,(...), pod opiekę prawa i rządu krajowego przyjmujemy;(...)</p>" +
      "<p><strong>V Rząd, czyli oznaczenie władz publicznych</strong><br>Wszelka władza społeczności ludzkiej początek swój bierze z woli narodu. Aby więc całość państw, wolność obywatelska i porządek społeczności w równej wadze na zawsze zostawały, trzy władze rząd narodu polskiego składać powinny i z woli prawa niniejszego na zawsze składać będą, to jest: władza prawodawcza w Stanach zgromadzonych, władza najwyższa wykonawcza w królu i Straży, i władza sądownicza w jurysdykcjach;(...)</p>" +
      "<p><strong>VI Sejm, czyli władza prawodawcza</strong><br>Wszystko i wszędzie większością głosów decydowane być powinno. Przeto „liberum veto”, konfederacje wszelkiego gatunku i sejmy konfederackie jako duchowi niniejszej konstytucji przeciwne, rządy obalające, społeczność niszczące, na zawsze znosimy.(...)</p>" +
      "<p><strong>VII Król, władza wykonawcza</strong><br>Tron polski elekcyjnym przez familie mieć na zawsze chcemy i stanowimy. Dynastia przyszłych królów polskich zacznie się na osobie Fryderyka Augusta, dzisiejszego elektora saskiego, (...). Najstarszy syn króla panującego po ojcu na tron następować ma.</p>" +
      "<p><strong>VIII Władza sądownicza</strong><br>Władza sądownicza nie może być wykonywaną ani przez Władzę prawodawczą, ani przez Króla: lecz przez Magistratury na ten koniec ustanowione i wybierane.(...)Sądy pierwszej Instancyi dla każdego województwa, ziemi i powiatu, do których Sędziowie wybierani będą na sejmikach.(...) Od tych sądów iść będzie apelacja na Trybunały główne dla każdej prowincji być mające, złożone równie z osób na sejmikach wybranych.(...)</p></div>" +
      zr("https://www.infor.pl/prawo/konstytucja/teksty-polskich-konstytucji/76731,Konstytucja-3-Maja-z-1791-roku.html"),
    parts: [
      ["1. Kto według konstytucji jest źródłem władzy?", ["król", "Kościół katolicki", "naród", "Straż Praw"], 2],
      ["2. Jaką zasadę ustrojową wprowadzała konstytucja w artykule V?", ["zasadę trójdzielności władzy", "zasadę liberum veto", "zasadę wolnej elekcji", "zasadę tolerancji religijnej"], 0],
      ["3. W jaki sposób miały zapadać decyzje w sejmie?", ["jednomyślnie", "większością głosów", "decyzją króla", "decyzją senatu"], 1],
      ["4. Kto miał zapoczątkować rządy nowej dynastii?", ["Stanisław August Poniatowski", "książę Józef Poniatowski", "elektor saski Fryderyk August", "król pruski Fryderyk Wilhelm II"], 2],
      ["5. Jakie prawo uchwalone na Sejmie Czteroletnim włączono do konstytucji w artykule III?", ["prawo o zniesieniu pańszczyzny", "prawo o miastach („Miasta nasze królewskie wolne w państwach Rzeczypospolitej”)", "prawa kardynalne", "artykuły henrykowskie"], 1],
      ["6. Kto miał decydować o wyborze sędziów sądów pierwszej instancji?", ["król", "Straż Praw", "senat", "sejmiki"], 3]
    ].map(([q, o, a]) => ({ t: "radio", q, opts: lettered(o), a })),
    note: "Odpowiedzi z klucza: źródłem władzy jest naród; trójpodział władzy; decyzje większością głosów; nowa dynastia od elektora saskiego " +
      "Fryderyka Augusta; prawo o miastach włączone do konstytucji; sędziów wybierają sejmiki. Pytań z karty odpowiedzi nie ma w materiałach – " +
      "odtworzono je z klucza. W tekście poprawiono literówkę arkusza „krolów” na „królów”." },

  { id: "XVI", src: SRC + "XVI", pts: 6, area: "L",
    lead: "Poniżej znajduje się tekst dotyczący Księstwa Warszawskiego. Przeczytaj go uważnie i uzupełnij, wybierając brakujące informacje.",
    parts: [{ t: "gaptext",
      text: "Księstwo Warszawskie powstało z inicjatywy cesarza Francuzów {0} w roku {1} na mocy pokoju podpisanego w {2}. " +
        "Władcą Księstwa został {3}. W jego skład weszły ziemie drugiego i trzeciego zaboru {4}. " +
        "W 1809 roku powiększono obszar Księstwa o ziemie zabrane przez {5} w trzecim rozbiorze.",
      gaps: [
        { opts: ["Napoleona Bonaparte", "Ludwika XVIII", "Aleksandra I"], a: 0 },
        { opts: ["1805", "1807", "1809"], a: 1 },
        { opts: ["Wiedniu", "Erfurcie", "Tylży"], a: 2 },
        { opts: ["Józef Poniatowski", "Fryderyk August", "Stanisław August Poniatowski"], a: 1 },
        { opts: ["rosyjskiego", "austriackiego", "pruskiego"], a: 2 },
        { opts: ["Austrię", "Prusy", "Rosję"], a: 0 }
      ] }],
    note: "Księstwo Warszawskie utworzył Napoleon na mocy pokoju w Tylży (1807); władcą był król saski Fryderyk August; " +
      "po wojnie z Austrią (pokój w Schönbrunn, 1809) przyłączono ziemie III zaboru austriackiego. W arkuszu źródłowym luki uzupełniało się samodzielnie." },

  { id: "XVII", src: SRC + "XVII", pts: 4, area: "L",
    lead: "Poniżej umieszczono obrazy przedstawiające sceny z polskich powstań narodowych. Przy odpowiednich literach wybierz właściwe nazwy powstań.",
    html: fig("powstania", "", "Obrazy A–D przedstawiające sceny z powstań narodowych"),
    parts: [["A", 0], ["B", 3], ["C", 3], ["D", 2]].map(([q, a]) => ({ t: "select", inline: true, q: "Obraz " + q, opts: POWSTANIA, a })),
    note: "A – zdobycie Arsenału w Warszawie 29 listopada 1830 r. (powstanie listopadowe). B – przysięga Kościuszki na Rynku w Krakowie (1794). " +
      "C – bitwa pod Racławicami, kosynierzy (1794). D – branka (1863), bezpośrednia przyczyna powstania styczniowego. " +
      "Uwaga: Arsenał zdobywano także w insurekcji warszawskiej 1794 r.; klucz przypisuje rycinę A do powstania listopadowego." }
];
