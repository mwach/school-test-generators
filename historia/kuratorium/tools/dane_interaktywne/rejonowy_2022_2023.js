// Dane testu interaktywnego — format jak w tools/przyklad_testu_interaktywnego.js.
// Oryginalny arkusz etapu rejonowego 2022/2023 (KO Bydgoszcz, 09.12.2022), wszystkie zadania I–XX bez zmian;
// odpowiedzi z oficjalnego klucza (referencje/arkusze/2022-2023-rejonowy-historia-k.pdf, zaznaczenia kolorem).
// Zadania VI, VII, X, XI, XIV, XVII, XX przejęto z wariantu R1, a V, VIII, XII, XV, XVIII, XIX z wariantu R2
// (te same dane i ilustracje); I, II, III, IV, IX, XIII, XVI zbudowano od nowa z PDF-u arkusza.
//   python3 tools/zbuduj_test_interaktywny.py tools/dane_interaktywne/rejonowy_2022_2023.js --out output/test_rejonowy_2022_2023_interaktywny.html
const META = {
  wariant: "2022/2023",
  konkurs: "Wojewódzki Konkurs Przedmiotowy z Historii",
  etap: "Etap II – rejonowy",
  zakres: "działy I–XXI (do powstania styczniowego)",
  czas_min: 60,
  opis: "Oryginalny arkusz etapu rejonowego Kuratorium Oświaty w Bydgoszczy z 9 grudnia 2022 r. – wszystkie zadania " +
    "I–XX w oryginalnej kolejności i punktacji. Treść zadań i kolejność odpowiedzi bez zmian (poprawiono tylko oczywiste " +
    "literówki, odnotowane w uwagach), odpowiedzi zgodne z oficjalnym kluczem (kuratorium.bydgoszcz.pl). Ilustracje pochodzą " +
    "z PDF-u arkusza, źródła podano przy ilustracjach. To nie jest oficjalny arkusz konkursowy."
};
const IMG = {
  hammurabi: "assets/rejonowy_2223_hammurabi_mapa.jpg",
  kamienie: "assets/rejonowy_2223_kamienie.jpg",
  szkola: "assets/rejonowy_2223_szkola_atenska.jpg",
  schematy: "assets/rejonowy_2223_schematy.jpg",
  odkrycia: "assets/rejonowy_R2_odkrycia_geograficzne.jpg",
  ludwik: "assets/rejonowy_R1_ludwik_xiv.jpg",
  piotr: "assets/rejonowy_R2_reforma_brody.jpg",
  mapa1812: "assets/rejonowy_2223_mapa_1812.jpg",
  mapa1815: "assets/rejonowy_2223_mapa_1815.jpg",
  kolonizacja: "assets/rejonowy_2223_kolonizacja.jpg",
  kochanowski: "assets/rejonowy_R2_matejko_kochanowski.jpg",
  herby: "assets/rejonowy_2223_herby.jpg",
  uniaA: "assets/rejonowy_2223_mapa_unia_a.jpg",
  uniaB: "assets/rejonowy_2223_mapa_unia_b.jpg"
};
const fig = (img, cls, alt) => '<figure class="' + cls + '"><img alt="' + alt + '" src="' + IMG[img] + '"></figure>';
const zr = t => '<p class="source"><i>Źródło: ' + t + "</i></p>";
const SRC = "2022/2023, zad. ";
const ZL = " Zaznacz literę przy prawidłowej odpowiedzi.";
const TD = 'style="border:1px solid #999;padding:4px 8px;vertical-align:top;width:50%"';
const radios = rows => rows.map(([q, o, a]) => ({ t: "radio", q, opts: lettered(o), a }));
const tfs = rows => rows.map(([q, a]) => ({ t: "tf", q, a }));

const TASKS = [
  { id: "I", src: SRC + "I", pts: 5, area: "P",
    lead: "Przeanalizuj poniższe źródła i korzystając z własnej wiedzy dokończ zdania znajdujące się poniżej." + ZL,
    html: '<div class="quote"><p class="qt">Źródło I – fragment Kodeksu</p><p><i>' +
      "§ 195. Jeśli syn ojca swego uderzył, rękę utną mu.<br>" +
      "§ 196. Jeśli obywatel oko obywatelowi wybił, oko wybiją mu.<br>" +
      "§ 197. Jeżeli kość obywatela złamał, kość mu złamią.<br>" +
      "§ 199. Jeśli oko niewolnika obywatela wybił lub kość niewolnika obywatela złamał, połowę ceny jego zapłaci.<br>" +
      "§ 200. Jeśli obywatel ząb obywatelowi równemu sobie wybił, ząb wybiją mu.<br>" +
      "§ 206. Jeśli obywatel obywatela w bójce uderzył i ranę mu zadał, człowiek ten przysięgnie: „Człowieka tego umyślnie nie uderzyłem” i lekarza opłaci.</i></p></div>" +
      zr("http://biblioteka.kijowski.pl/antyk%20azjatycki/01.%20hammurabi%20-%20kodeks.pdf") +
      '<p class="qt"><strong>Źródło II – mapa</strong></p>' + fig("hammurabi", "mid", "Źródło II – mapa") +
      zr("http://bdp.ibe.edu.pl/tool-page/53") +
      '<p class="qt"><strong>Źródło III – ilustracje</strong></p>' + fig("kamienie", "mid", "Źródło III – ilustracje 1 i 2") +
      zr("1 – https://nl.m.wikipedia.org/wiki/Bestand:Rosetta_Stone_BW.jpeg; 2 – http://www.isztuka.edu.pl/i-sztuka/node/212"),
    parts: radios([
      ["1. Kodeks powstał za panowania króla Hammurabiego w:", ["XVIII wieku p.n.e.,", "XVII wieku p.n.e.,", "XVI wieku p.n.e.,", "XV wieku p.n.e."], 0],
      ["2. Został spisany na terenie zaznaczonym na mapie (źródło II) cyfrą:", ["1,", "2,", "3,", "4."], 3],
      ["3. Tekst kodeksu został umieszczony na kamieniu zaprezentowanym w źródle III pod numerem:", ["1,", "2."], 1],
      ["4. Kodeks został spisany pismem:", ["hieroglificznym,", "klinowym,", "alfabetycznym."], 1],
      ["5. Główną zasadą kodeksu była zasada „oko za oko, ząb za ząb”. Dowodem na potwierdzenie tej tezy są paragrafy:", ["196 i 200,", "195 i 206,", "196 i 199."], 0]
    ]),
    note: "1 – Hammurabi panował ok. 1792–1750 p.n.e., kodeks spisano ok. 1754 p.n.e. 2 – cyfra 4 to Mezopotamia (między Eufratem " +
      "a Tygrysem). 3 – ilustracja 2 to stela z kodeksem (Luwr); ilustracja 1 to kamień z Rosetty. Poprawiono literówkę " +
      "w pyt. 5 („ząb, za ząb” → „ząb za ząb”)." },

  { id: "II", src: SRC + "II", pts: 5, area: "P",
    lead: "Poniżej znajduje się dzieło, którego autorem jest Rafael Santi i pięć zdań z nim związanych. Rozstrzygnij, czy zdanie jest prawdziwe, czy fałszywe i zaznacz literę przy prawidłowej odpowiedzi.",
    html: fig("szkola", "mid", "Rafael Santi, Szkoła ateńska") +
      zr("https://pl.wikipedia.org/wiki/Szko%C5%82a_Ate%C5%84ska#/media/Plik:%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg"),
    parts: tfs([
      ["1. Dzieło „Szkoła ateńska” przedstawia spotkanie wielkich filozofów starożytnych.", true],
      ["2. Filozofia jako dziedzina nauki powstała w starożytnym Rzymie.", false],
      ["3. Malowidło zostało wykonane techniką fresku.", true],
      ["4. Obraz powstał w czasach baroku.", false],
      ["5. W czasach, w których tworzył Rafael Santi żył także Marcello Bacciarelli.", false]
    ]),
    note: "2 – filozofia powstała w starożytnej Grecji. 4 – fresk powstał w latach 1509–1511 w Watykanie, w epoce renesansu. " +
      "5 – Rafael żył w latach 1483–1520, a Marcello Bacciarelli (malarz Stanisława Augusta) w latach 1731–1818." },

  { id: "III", src: SRC + "III", pts: 6, area: "P",
    lead: "Uzupełnij tekst dotyczący chrześcijaństwa. Wybierz prawidłowe informacje z nawiasów.",
    parts: [{ t: "gaptext",
      text: "Jezus urodził się w {0} około 7 – 8 roku p.n.e. Głosił nauki, które wskazywały, jak osiągnąć życie wieczne i zbawienie. " +
        "Towarzyszyło mu {1} apostołów. Około 30 roku n.e. został skazany na śmierć przez {2}. Działalność Jezusa i apostołów " +
        "została opisana w {3} Testamencie. Chrześcijaństwo przyciągało wielu wyznawców, których przez wiele lat prześladowano. " +
        "Dopiero w 313 roku n.e cesarz rzymski {4} Wielki wydał edykt mediolański, w którym zrównał chrześcijaństwo z innymi " +
        "religiami. Chrześcijaństwo stało się religią panującą w Cesarstwie Rzymskim pod koniec {5} wieku n.e.",
      gaps: [
        { opts: ["Palestynie", "Syrii"], a: 0 }, { opts: ["10", "12"], a: 1 }, { opts: ["powieszenie", "ukrzyżowanie"], a: 1 },
        { opts: ["Starym", "Nowym"], a: 1 }, { opts: ["Teodozjusz", "Konstantyn"], a: 1 }, { opts: ["IV", "V"], a: 0 }
      ] }],
    note: "Edykt mediolański (313) wydali Konstantyn Wielki i Licyniusz; religią panującą chrześcijaństwo uczynił Teodozjusz Wielki " +
      "(edykt z 380 r., zakaz kultów pogańskich 391–392), czyli pod koniec IV w." },

  { id: "IV", src: SRC + "IV", pts: 4, area: "P",
    lead: "Przeanalizuj poniższe schematy i dokończ zdania znajdujące się poniżej." + ZL,
    html: fig("schematy", "mid", "Schematy stosunków lennych") +
      zr("https://opracowania.pl/opracowania/historia/wczesne-sredniowiecze-feudalizm-stosunki-spoleczne,oid,2283"),
    parts: radios([
      ["1. Schematy przedstawiają stosunki społeczne charakterystyczne dla czasów:", ["starożytnych,", "średniowiecza."], 1],
      ["2. Do pomocy zbrojnej zobowiązany był:", ["wasal,", "senior."], 0],
      ["3. Ceremonia publicznej przysięgi wierności składana na Biblię lub relikwie nazywana była:", ["inwestyturą,", "hołdem lennym."], 1],
      ["4. Nadanie lenna było przekazaniem dobra:", ["wasalowi przez seniora,", "seniorowi przez wasala."], 0]
    ]),
    note: "3 – inwestytura to symboliczne nadanie lenna przez seniora; przysięgę wierności składał wasal podczas hołdu lennego." },

  { id: "V", src: SRC + "V", pts: 4, area: "P",
    lead: "Przeanalizuj poniższą mapkę. Następnie korzystając z informacji ze źródła i własnej wiedzy rozstrzygnij, czy zdanie jest prawdziwe, czy fałszywe i zaznacz literę przy prawidłowej odpowiedzi.",
    html: fig("odkrycia", "", "Mapa do zadania V") +
      zr("https://www.epodreczniki.pl/reader/c/246229/v/10/t/student-canon/m/j0000008FHB5v8#j0000008FHB5v8_0000004P"),
    parts: tfs([
      ["1. Mapa przedstawia świat w okresie wielkich odkryć geograficznych w XV – XVI wieku.", true],
      ["2. Linię podziału świata pomiędzy Portugalią a Hiszpanią (wł. Kastylią) oznaczono na mapie literą B.", false],
      ["3. W wyniku odkryć geograficznych Australia stała się posiadłością kolonialną Hiszpanii.", false],
      ["4. Czerwoną strzałką na mapie oznaczono miejsce śmierci Ferdynanda Magellana.", true]
    ]),
    note: "2 – linię z traktatu w Tordesillas (1494) oznaczono literą A (B to linia z Saragossy, 1529). 3 – Australia nie była " +
      "kolonią hiszpańską; od 1788 r. kolonizowali ją Brytyjczycy. 4 – Magellan zginął w 1521 r. na Filipinach." },

  { id: "VI", src: SRC + "VI", pts: 5, area: "P",
    lead: "Poniżej umieszczono ilustrację przedstawiającą jednego z królów Francji nazywanego „królem Słońce”. Rozpoznaj władcę i dokończ zdania znajdujące się poniżej." + ZL,
    html: fig("ludwik", "narrow", "Portret króla Francji") + zr("https://mm.pwn.pl/ency/jpg/583/1c/d89i5619.jpg"),
    parts: radios([
      ["1. Obraz przedstawia króla:", ["Ludwika XIII,", "Ludwika XIV,", "Ludwika XV."], 1],
      ["2. Władca żył w czasach:", ["renesansu,", "oświecenia,", "baroku."], 2],
      ["3. Za jego panowania ukształtował się ustrój polityczny, nazywany:", ["absolutyzmem,", "absolutyzmem oświeconym."], 0],
      ["4. Ustrój ten został zlikwidowany we Francji w wyniku:", ["wielkiej rewolucji francuskiej,", "podbojów napoleońskich,", "Wiosny Ludów."], 0],
      ["5. W XVII wieku w Anglii ukształtowała się monarchia:", ["patrymonialna,", "absolutna,", "parlamentarna."], 2]
    ]),
    note: "Portret Ludwika XIV pędzla H. Rigauda (1701)." },

  { id: "VII", src: SRC + "VII", pts: 5, area: "P",
    lead: "Przeczytaj uważnie poniższy tekst i dokończ zdania znajdujące się poniżej." + ZL,
    html: '<div class="quote"><p class="qt">„Artykuł I</p>' +
      '<p>§1. Wszelka niniejszym przyznana władza ustawodawcza przysługuje Kongresowi Stanów Zjednoczonych, który składa się z Senatu i z Izby Reprezentantów.</p>' +
      '<p>§2. W skład Izby Reprezentantów wchodzą członkowie wybierani co dwa lata przez ludność poszczególnych stanów (…)</p>' +
      '<p>§3. Senat Stanów Zjednoczonych składa się z senatorów wybieranych po dwu z każdego stanu przez jego ciało ustawodawcze na lat sześć; każdy senator rozporządza jednym głosem.</p>' +
      '<p class="qt">Artykuł II</p>' +
      '<p>§1. Władzę wykonawczą sprawuje prezydent Stanów Zjednoczonych Ameryki. Urząd swój pełni przez okres lat czterech, a wybierany jest wraz z obieranym na ten sam okres wiceprezydentem (…)</p>' +
      '<p class="qt">Artykuł III</p>' +
      '<p>§1. Władzę sądową Stanów Zjednoczonych sprawuje jeden Sąd Najwyższy oraz takie sądy niższe, jakie z biegiem czasu Kongres ustanowi i utworzy. Sędziowie zarówno Sądu Najwyższego, jak i niższych sądów pozostają na swym urzędzie, dopóki sprawują go nienagannie”</p></div>' +
      zr("http://www.kolousa.wssm.edu.pl/res/konstytucja.pdf"),
    parts: radios([
      ["1. Powyższy fragment pochodzi z:", ["Deklaracji Niepodległości,", "Konstytucji Francji,", "Deklaracji Praw Człowieka i Obywatela,", "Konstytucji USA."], 3],
      ["2. Wprowadzał zasadę podziału władzy w państwie pomiędzy:", ["dwie władze,", "trzy władze,", "cztery władze."], 1],
      ["3. Autorem dzieła „O duchu praw”, w którym zakładano podział władzy w państwie, był:", ["Karol Monteskiusz,", "Erazm z Rotterdamu,", "Jakub Rousseau."], 0],
      ["4. Według zapisów dokumentu na czteroletnią kadencję wybierano:", ["senatorów,", "prezydenta,", "sędziów."], 1],
      ["5. Stanowieniem prawa zajmowała się władza:", ["ustawodawcza,", "wykonawcza,", "sądowa."], 0]
    ]),
    note: "Fragment Konstytucji Stanów Zjednoczonych z 1787 r. (trójpodział władzy według Monteskiusza)." },

  { id: "VIII", src: SRC + "VIII", pts: 6, area: "P",
    lead: "Poniżej znajduje się ilustracja nawiązująca do reform oświeceniowych przeprowadzonych w XVIII wieku w jednym z państw europejskich. Na podstawie własnej wiedzy dokończ zdania znajdujące się poniżej." + ZL,
    html: fig("piotr", "mid", "Ilustracja do zadania VIII") + zr("https://zpe.gov.pl/a/przeczytaj/DyHk1VOZV"),
    parts: [
      { t: "radio", q: "1. Ilustracja przedstawia reformę przeprowadzoną w:", opts: lettered(["Austrii,", "Rosji,", "Prusach."]), a: 1 },
      { t: "radio", q: "2. Reforma polegała na nakazie:", opts: lettered(["golenia bród szlachcicom,", "obcinania długich włosów chłopom,", "skracania płaszczy mieszczanom."]), a: 0 },
      { t: "multi", pick: 3, q: "3. W czasie swego panowania ten sam władca przeprowadził jeszcze inne reformy (wybierz trzy spośród poniższych):",
        opts: lettered(["wprowadził powszechny obowiązek szkolny,", "założył Sankt Petersburg, który ustanowił nową stolicą,", "stworzył flotę, zakładał szkoły oficerskie i korpusy kadetów,", "utworzył władze centralne (Radę Państwa oraz ministerstwa),", "zniósł poddaństwo osobiste chłopów,", "wprowadził zmiany w organizacji kościoła prawosławnego."]), a: [1, 2, 5] },
      { t: "radio", q: "4. Wszystkie reformy doprowadziły do unowocześnienia państwa i zmiany ustroju, który określa się nazwą:", opts: lettered(["absolutyzmu,", "monarchii parlamentarnej,", "absolutyzmu oświeconego."]), a: 2 }
    ],
    note: "Reformy Piotra I Wielkiego. Pyt. 3 jest warte 3 p. – 1 p. za każdą poprawnie zaznaczoną reformę (D – Radę Państwa i ministerstwa " +
      "utworzył Aleksander I, E – poddaństwo zniósł Aleksander II w 1861 r.). Pyt. 4 – odpowiedź według oficjalnego klucza; w podręcznikach " +
      "ustrój Rosji Piotra I bywa nazywany po prostu absolutyzmem, a absolutyzm oświecony kojarzony głównie z Katarzyną II." },

  { id: "IX", src: SRC + "IX", pts: 6, area: "P",
    lead: "Porównaj poniższe mapy, następnie rozstrzygnij, czy zdanie jest prawdziwe, czy fałszywe i zaznacz literę przy prawidłowej odpowiedzi.",
    html: '<p class="qt"><strong>MAPA 1</strong></p>' + fig("mapa1812", "", "Mapa 1 – Europa w 1812 r.") +
      zr("https://dzieje.pl/infografiki/europa-w-roku-1812") +
      '<p class="qt"><strong>MAPA 2</strong></p>' + fig("mapa1815", "", "Mapa 2 – Europa w 1815 r.") +
      zr("https://dzieje.pl/infografiki/europa-w-roku-1815"),
    parts: tfs([
      ["1. Mapa nr 1 przedstawia Europę w czasie panowania Napoleona Bonaparte we Francji.", true],
      ["2. Mapa nr 2 przedstawia zmiany terytorialne w Europie po kongresie wiedeńskim.", true],
      ["3. Nowym państwem, które pojawiło się na mapie Europy w 1815 roku było Królestwo Sardynii.", false],
      ["4. Z północnej części Cesarstwa Francuskiego wyodrębniło się Królestwo Niderlandów.", true],
      ["5. Terytorium Królestwa Polskiego było większe niż terytorium Księstwa Warszawskiego.", false],
      ["6. Zachodnia część Cesarstwa Austriackiego weszła w skład Związku Niemieckiego.", true]
    ]),
    note: "3 – Królestwo Sardynii istniało od 1720 r. i jest też na mapie nr 1. 5 – Królestwo Polskie (ok. 128 tys. km²) było mniejsze " +
      "niż Księstwo Warszawskie po 1809 r. (ok. 155 tys. km²)." },

  { id: "X", src: SRC + "X", pts: 4, area: "P",
    lead: "Poniżej znajdują się 4 pytania, do każdego przygotowano po 4 odpowiedzi, z których tylko jedna jest prawdziwa." + ZL,
    parts: radios([
      ["1. Rewolucja przemysłowa została zapoczątkowana w XVIII wieku na terenie:", ["Francji,", "Anglii,", "Rosji,", "Prus."], 1],
      ["2. Mechanizacja produkcji w fabrykach włókienniczych została zapoczątkowana dzięki wykorzystaniu maszyn:", ["parowych,", "elektrycznych,", "spalinowych,", "gazowych."], 0],
      ["3. Konstruktorem pierwszego parowca (1807 rok) był:", ["James Watt,", "George Stephenson,", "Samuel Morse,", "Robert Fulton."], 3],
      ["4. Jednym ze skutków rewolucji przemysłowej w Europie był:", ["dynamiczny rozwój miast,", "gwałtowny spadek liczby ludności,", "rozwój organizacji cechowych,", "zwiększenie wymiaru pańszczyzny."], 0]
    ]),
    note: "2 – pierwsze przędzarki napędzano ręcznie lub kołem wodnym, ale upowszechnienie mechanizacji przyniosła maszyna parowa " +
      "J. Watta; spośród podanych odpowiedzi tylko ta jest poprawna. 3 – parowiec „Clermont” R. Fultona (1807)." },

  { id: "XI", src: SRC + "XI", pts: 5, area: "L",
    lead: "Przeczytaj uważnie poniższy tekst i dokończ zdania znajdujące się poniżej." + ZL,
    html: '<div class="quote"><p class="qt">KRONIKA GALLA ANONIMA (fragment)</p>' +
      '<p><i>[…] cesarz rzymski z podziwem powiedział: „Na koronę mego cesarstwa, to, co widzę, jest czymś więcej, niż dochodziły mnie wieści!” […] „Nie godzi się kogoś takiego i tak znakomitego męża, jak jednego z dostojników nazywać księciem albo hrabią, lecz przystoi wynieść w chwale ozdobionego koroną na tron królewski. I zdejmując ze swej głowy diadem cesarski, włożył go na głowę […] dla związku przyjaźni, a zamiast chorągwi triumfalnej dał mu w darze gwóźdź z Krzyża Pańskiego wraz z włócznią św. Maurycego […].</i></p></div>' +
      zr("https://zjazdgnieznienski.weebly.com/gall-anonim.html"),
    parts: radios([
      ["1. Wydarzenie opisane w źródle miało miejsce w:", ["II połowie IX wieku,", "II połowie X wieku,", "I połowie XI wieku."], 1],
      ["2. Cesarz rzymski przedstawiony w źródle to cesarz:", ["Otton I,", "Otton II,", "Otton III."], 2],
      ["3. Władcą, który przyjął cesarza w Gnieźnie, był:", ["Bolesław Chrobry,", "Mieszko I,", "Bolesław Śmiały."], 0],
      ["4. Polski książę został koronowany na króla Polski:", ["10 lat później,", "15 lat później,", "25 lat później."], 2],
      ["5. Jednym ze skutków tego spotkania było:", ["utworzenie arcybiskupstwa w Gnieźnie,", "chrzest Polski,", "uznanie biskupa Wojciecha za świętego."], 0]
    ]),
    note: "Zjazd gnieźnieński (1000 r.). Pułapka w pyt. 1: rok 1000 to ostatni rok X wieku. 4 – koronacja Bolesława Chrobrego w 1025 r. " +
      "5 – chrzest Polski to 966 r., a kanonizacja Wojciecha nastąpiła w 999 r., przed zjazdem. Poprawiono literówkę w pyt. 3 („przyjąć” → „przyjął”)." },

  { id: "XII", src: SRC + "XII", pts: 5, area: "L",
    lead: "Uzupełnij poniższy tekst. Wybierz prawidłowe informacje z nawiasów.",
    parts: [{ t: "gaptext",
      text: "Po śmierci Władysława Hermana w 1102 roku utrzymał się podział państwa pomiędzy jego synów. Wielkopolską i Mazowszem rządził {0}, a drugi Śląskiem i Małopolską. Bracia prowadzili odmienną politykę zagraniczną, co doprowadziło do konfliktu między nimi i opuszczenia kraju przez Zbigniewa. Zwrócił się on o pomoc do cesarza niemieckiego {1}, którego wojska w 1109 roku wkroczyły do Polski. Symbolem tego najazdu stała się obrona grodu {2}. Wojska niemieckie wycofały się z Polski, a Bolesław zgodził się na powrót brata, którego uwięził i oślepił. Po jego śmierci Bolesław rozpoczął podbój {3}. Aby po jego śmierci jego synowie nie prowadzili walk o władzę, określił zasady sukcesji tronu, które zaczęły obowiązywać po jego śmierci w roku {4}.",
      gaps: [
        { opts: ["Zbigniew", "Bolesław"], a: 0 }, { opts: ["Henryka II", "Henryka V"], a: 1 },
        { opts: ["Głogów", "Niemcza"], a: 0 }, { opts: ["Pomorza", "Śląska"], a: 0 }, { opts: ["1136", "1138"], a: 1 }
      ] }],
    note: "Wyprawa Henryka V na Polskę (1109) i obrona Głogowa; testament Bolesława Krzywoustego zaczął obowiązywać po jego śmierci w 1138 r." },

  { id: "XIII", src: SRC + "XIII", pts: 5, area: "L",
    lead: "Przeanalizuj poniższą mapę, następnie rozstrzygnij, czy zdanie jest prawdziwe, czy fałszywe i zaznacz literę przy prawidłowej odpowiedzi.",
    html: fig("kolonizacja", "mid", "Zasięg kolonizacji na prawie niemieckim na ziemiach polskich w XIII w.") +
      zr("http://wlaczpolske.pl/index.php?etap=10&i=903"),
    parts: tfs([
      ["1. Kolonizacja na prawie niemieckim miała miejsce w okresie rozbicia dzielnicowego.", true],
      ["2. Kolonizacja na prawie niemieckim była związana tylko z procesem powstawania miast.", false],
      ["3. Osadnicy z Niemiec i Europy Zachodniej osiedlali się przede wszystkim na terenach wschodniej Polski.", false],
      ["4. Miasta z przewagą ludności polskiej powstawały przede wszystkim na terenie centralnej i wschodniej Polski.", true],
      ["5. Osadnicy z Niemiec chętnie osiedlali się w Chełmnie, Toruniu, Malborku, w bezpośrednim sąsiedztwie Państwa Zakonu Krzyżackiego, ponieważ był to zakon niemiecki.", true]
    ]),
    note: "2 – mapa pokazuje też obszary objęte rolniczą kolonizacją niemiecką (lokacje wsi). 3 – osadnicy kierowali się przede wszystkim " +
      "na zachodnie ziemie Polski (Pomorze Zachodnie, Śląsk, zachodnia Wielkopolska). 5 – odpowiedź według oficjalnego klucza; ściśle biorąc " +
      "Chełmno, Toruń i Malbork leżały w granicach państwa zakonnego, a nie w jego sąsiedztwie." },

  { id: "XIV", src: SRC + "XIV", pts: 4, area: "L",
    lead: "Poniżej znajduje się treść przywilejów dla szlachty nadawanych przez królów z dynastii Jagiellonów. Wskaż przy każdym z nich literę, przy której zapisano prawidłowy rok i miejsce jego nadania.",
    parts: radios([
      ["1. Uzależnienie nakładania nowych podatków, wydawania nowych praw i zwoływania pospolitego ruszenia od zgody sejmików.", ["1496, Piotrków,", "1454, Cerkwica, Nieszawa,", "1374, Koszyce."], 1],
      ["2. Zakazanie mieszczanom nabywania dóbr ziemskich, ograniczenie prawa chłopów do opuszczenia wsi do jednego w ciągu roku.", ["1505, Radom,", "1423, Warta,", "1496, Piotrków."], 2],
      ["3. Zakazanie królowi wydawania ustaw bez uzyskania zgody szlachty, reprezentowanej przez Senat i izbę poselską.", ["1422, Czerwińsk,", "1505, Radom,", "1355, Buda."], 1],
      ["4. Zagwarantowanie nietykalności majątkowej szlachcie bez prawomocnego wyroku sądu.", ["1422, Czerwińsk,", "1430, Jedlnia,", "1496, Piotrków."], 0]
    ]),
    note: "1 – przywileje cerkwicko-nieszawskie (1454). 2 – przywilej piotrkowski (1496). 3 – konstytucja Nihil novi (Radom 1505). " +
      "4 – przywilej czerwiński (1422)." },

  { id: "XV", src: SRC + "XV", pts: 4, area: "L",
    lead: "Poniżej znajduje się ilustracja przedstawiająca obraz Jana Matejki. Na podstawie własnej wiedzy dokończ zdania znajdujące się poniżej, wybierz prawidłową odpowiedź w nawiasie.",
    html: fig("kochanowski", "mid", "Obraz Jana Matejki") + zr("https://upload.wikimedia.org/wikipedia/commons/6/68/Treny_normal.jpg"),
    parts: [{ t: "gaptext",
      text: "1. Obraz przedstawia wybitnego poetę i pisarza {0}.<br>2. Jego twórczość przypadła na czasy {1}.<br>3. Artysta opłakuje śmierć Urszuli, swojej ukochanej {2}.<br>4. Przeżycia związane ze stratą ukochanej opisał w {3}.",
      gaps: [
        { opts: ["Jana Kochanowskiego", "Mikołaja Reja"], a: 0 }, { opts: ["średniowiecza", "renesansu"], a: 1 },
        { opts: ["wnuczki", "córki"], a: 1 }, { opts: ["„Trenach”", "„Fraszkach”"], a: 0 }
      ] }],
    note: "Obraz J. Matejki „Jan Kochanowski nad zwłokami Urszulki” (1862)." },

  { id: "XVI", src: SRC + "XVI", pts: 6, area: "L",
    lead: "Poniżej znajdują się źródła. Przeanalizuj je i wskaż prawidłowe odpowiedzi przy zdaniach umieszczonych poniżej.",
    html: '<p class="qt"><strong>Źródło 1</strong></p>' +
      '<table style="width:100%;margin:6px 0 10px"><tr><th ' + TD + '>A</th><th ' + TD + '>B</th></tr><tr>' +
      "<td " + TD + ">Wielki Książę z wszystkimi braćmi swymi jeszcze nieochrzczonymi, krewniakami [...], wiarę świętego, rzymskiego " +
      "Kościoła przyjąć zamierza [...]. Jeżeli taż pani Węgier córę swą Jadwigę, królową polską przyrzeczoną odda mu w małżeństwo " +
      "[...] przyrzeka i zobowiązuje się wszelkie ziemie zagrabione i straty Królestwa Polskiego [...] odzyskać własnymi zachodami i kosztami.</td>" +
      "<td " + TD + ">Iż już Korona i Wielkie Księstwo Litewskie jest jedno nierozdzielne i nieróżne ciało, a także nieróżna, ale jedna " +
      "spólna Rzeczpospolita, która się ze dwu państw i narodów w jeden lud zniosła i spoiła</td></tr>" +
      '<tr><td ' + TD + '><i style="font-size:90%">Źródło: Teksty źródłowe do nauki historii w szkole, nr 10, Warszawa 1959, s. 39.</i></td>' +
      '<td ' + TD + '><i style="font-size:90%">Źródło: Teksty źródłowe do nauki historii w szkole, nr 20, Warszawa 1959, s. 7.</i></td></tr></table>' +
      '<p class="qt"><strong>Źródło 2</strong></p>' + fig("herby", "mid", "Źródło 2 – herby A i B") +
      zr("A – https://de.wikipedia.org/wiki/Datei:Herb_XXX .svg; B – https://pl.wikipedia.org/wiki/Herb_Ksi%C4%99#/media/Plik:Coat_of_Arms_of_Duchy_of_Warsaw.svg") +
      '<p class="qt"><strong>Źródło 3</strong></p><p class="qt"><strong>A</strong></p>' + fig("uniaA", "", "Źródło 3 – mapa A") +
      '<p class="qt"><strong>B</strong></p>' + fig("uniaB", "", "Źródło 3 – mapa B") +
      zr("http://wlaczpolske.pl/index.php?etap=10&i=1242&nomenu=1"),
    parts: [
      { t: "radio", q: "1. W źródle 1 fragment tekstu unii lubelskiej znajduje się pod literą:", opts: ["A.", "B."], a: 1 },
      { t: "radio", q: "2. W źródle 2 herb Polski i Litwy po podpisaniu unii lubelskiej znajduje się pod literą:", opts: ["A.", "B."], a: 0 },
      { t: "radio", q: "3. W źródle 3 mapa Rzeczpospolitej Obojga Narodów znajduje się pod literą:", opts: ["A.", "B."], a: 1 },
      { t: "multi", pick: 3, q: "4. Zaznacz litery przy informacjach dotyczących postanowień unii polsko – litewskiej w Lublinie (wybierz trzy spośród poniższych):",
        opts: lettered(["była to unia realna,", "wielki książę litewski przyjął chrzest,", "Polska i Litwa miała wspólny sejm,", "do Rzeczpospolitej włączono m.in. Wołyń,", "wielki książę litewski ożenił się z królową Polski."]), a: [0, 2, 3] }
    ],
    note: "1 – tekst A to akt unii w Krewie (1385), B – akt unii lubelskiej (1569). 2 – herb A: Orzeł i Pogoń Rzeczypospolitej Obojga " +
      "Narodów; B – herb Księstwa Warszawskiego (Orzeł i herb saski). 3 – mapa A: Polska i Litwa w XIV–XV w.; B – Rzeczpospolita po 1569 r. " +
      "Pyt. 4 jest warte 3 p. – 1 p. za każdą poprawnie zaznaczoną odpowiedź; B i E dotyczą unii w Krewie. Wołyń (z Podlasiem, " +
      "Kijowszczyzną i Bracławszczyzną) włączono do Korony tuż przed zawarciem unii." },

  { id: "XVII", src: SRC + "XVII", pts: 6, area: "L",
    lead: "Spośród wymienionych poniżej przyczyn wojen Polski w XVII wieku wybierz te, które zapoczątkowały konflikty ze Szwecją, Rosją i Turcją. Przy każdym z państw zaznacz znakiem X po dwie litery. (UWAGA! Przyczyn jest więcej – dwie nie pasują do żadnego z państw!)",
    html: '<ul class="list"><li>A. chęć odzyskania tronu przez Zygmunta III Wazę,</li><li>B. współpraca królów Polski z Habsburgami,</li>' +
      '<li>C. pomoc w zdobyciu tronu dla Dymitra (rzekomego syna Iwana IV),</li><li>D. rywalizacja o Śląsk,</li>' +
      '<li>E. podpisanie ugody w Perejasławiu,</li><li>F. chęć podziału ziem polskich,</li>' +
      '<li>G. zamiar oderwania od Polski Inflant,</li><li>H. zatargi graniczne pomiędzy Kozakami i Tatarami.</li></ul>',
    parts: [
      ["Przyczyny wojen ze Szwecją:", [0, 6]], ["Przyczyny wojen z Rosją:", [2, 4]], ["Przyczyny wojen z Turcją:", [1, 7]]
    ].map(([q, a]) => ({ t: "multi", row: true, pick: 2, q, opts: ["A", "B", "C", "D", "E", "F", "G", "H"], a })),
    note: "Szwecja: A i G. Rosja: C i E. Turcja: B i H. Zbędne: D i F. 1 p. za każdą poprawnie zaznaczoną literę. " +
      "Poprawiono literówkę w E („Perejesławiu” → „Perejasławiu”)." },

  { id: "XVIII", src: SRC + "XVIII", pts: 6, area: "L",
    lead: "Oceń, czy poniższe zdania są prawdziwe, czy fałszywe i zaznacz literę przy prawidłowej odpowiedzi.",
    parts: tfs([
      ["1. Jedną z cech sarmatyzmu była niechęć do obcych obyczajów i religii innych od katolickiej.", true],
      ["2. Teatr narodowy powstał w Polsce w XVII wieku.", false],
      ["3. Czasopismo „Monitor” było wydawane z inicjatywy Stanisława Augusta Poniatowskiego.", true],
      ["4. Marcello Bacciarelli był nazywany „malarzem Warszawy”.", false],
      ["5. „Obiady czwartkowe” organizował August III.", false],
      ["6. Za panowania Augusta II Mocnego utworzono Collegium Nobilium.", false]
    ]),
    note: "2 – Teatr Narodowy powstał w 1765 r. (XVIII w.). 4 – „malarzem Warszawy” nazywano Bernarda Bellotta (Canaletta). " +
      "5 – obiady czwartkowe wydawał Stanisław August Poniatowski. 6 – Collegium Nobilium założył Stanisław Konarski w 1740 r., za Augusta III. " +
      "W poleceniu usunięto powtórzone „i”." },

  { id: "XIX", src: SRC + "XIX", pts: 5, area: "L",
    lead: "Uzupełnij zdania dotyczące postanowień Konstytucji 3 Maja, wybierz właściwe informacje w nawiasach.",
    parts: [{ t: "gaptext",
      text: "1. Rzeczpospolita stała się monarchią {0}.<br>2. Władza ustawodawcza w państwie była w rękach {1}.<br>3. Władza królewska była {2}.<br>4. Sejmy zwyczajne miały być zwoływane co {3} lata.<br>5. Religią panującą była religia {4}.",
      gaps: [
        { opts: ["konstytucyjną", "absolutną"], a: 0 }, { opts: ["Straży Praw", "izby poselskiej i senatu"], a: 1 },
        { opts: ["dziedziczna", "wybieralna czyli elekcyjna"], a: 0 }, { opts: ["dwa", "trzy"], a: 0 }, { opts: ["katolicka", "prawosławna"], a: 0 }
      ] }],
    note: "Straż Praw była organem władzy wykonawczej; tron miał być dziedziczny (po Stanisławie Auguście – dynastia saska)." },

  { id: "XX", src: SRC + "XX", pts: 4, area: "L",
    lead: "Wybierz dwie przyczyny i dwa skutki wymienionych poniżej powstań narodowych.",
    parts: [
      { t: "multi", pick: 2, q: "1. Wśród <u>przyczyn powstania listopadowego</u> można wskazać (zaznacz dwie odpowiedzi):",
        opts: lettered(["plan użycia polskiej armii do tłumienia rewolucji w Belgii,", "krwawe tłumienie manifestacji patriotycznych Polaków,", "wykrycie Sprzysiężenia Piotra Wysockiego,", "przeprowadzenie poboru do wojska rosyjskiego młodych Polaków."]), a: [0, 2] },
      { t: "multi", pick: 2, q: "2. Wśród <u>skutków powstania styczniowego</u> można wskazać (zaznacz dwie odpowiedzi):",
        opts: lettered(["utworzenie Kraju Przywiślańskiego,", "ogłoszenie Statutu Organicznego,", "rozpoczęcie wzmożonej rusyfikacji,", "zlikwidowanie polskiego wojska i sejmu."]), a: [0, 2] }
    ],
    note: "Pyt. 1: B i D to przyczyny powstania styczniowego (manifestacje 1861, branka 1863). Pyt. 2: B i D to skutki powstania " +
      "listopadowego. 1 p. za każdą poprawnie zaznaczoną odpowiedź." }
];
