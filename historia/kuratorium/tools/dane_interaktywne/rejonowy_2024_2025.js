// Dane testu interaktywnego dla tools/zbuduj_test_interaktywny.py.
// Oryginalny arkusz etapu rejonowego 2024/2025 (KO Bydgoszcz, 09.12.2024) odtworzony 1:1 – wszystkie zadania I–XV,
// oryginalna kolejność, treść, kolejność odpowiedzi i punktacja; odpowiedzi z oficjalnego klucza
// (referencje/arkusze/2024-2025-rejonowy-historia-k.pdf).
//   python3 tools/zbuduj_test_interaktywny.py tools/dane_interaktywne/rejonowy_2024_2025.js --out output/test_rejonowy_2024_2025_interaktywny.html
const META = {
  wariant: "2024/2025",
  konkurs: "Wojewódzki Konkurs Przedmiotowy z Historii",
  etap: "Etap II – rejonowy",
  zakres: "działy I–XXI (do powstania styczniowego)",
  czas_min: 60,
  opis: "Oryginalny arkusz etapu rejonowego Kuratorium Oświaty w Bydgoszczy z 9 grudnia 2024 r. w wersji interaktywnej. " +
    "Wszystkie zadania, ich kolejność, treść, kolejność odpowiedzi i punktacja bez zmian; odpowiedzi zgodne " +
    "z oficjalnym kluczem (kuratorium.bydgoszcz.pl). Ilustracje pochodzą z PDF-u arkusza, źródła podano przy ilustracjach. " +
    "To nie jest oficjalny arkusz konkursowy."
};
const IMG = {
  bastylia: "assets/rejonowy_2425_bastylia.jpg",
  koronacja: "assets/rejonowy_2425_koronacja.jpg",
  waterloo: "assets/rejonowy_2425_waterloo.jpg",
  karykatura: "assets/rejonowy_2425_karykatura.jpg",
  lazienki: "assets/rejonowy_2425_lazienki.jpg",
  godlo: "assets/rejonowy_R1_godlo_1863.jpg"
};
const abc = arr => arr.map((t, i) => "abcdef"[i] + ". " + t);
const fig = (img, cls, alt) => '<figure class="' + cls + '"><img alt="' + alt + '" src="' + IMG[img] + '"></figure>';
const SRC = "2024/2025, zad. ";
const TF_LEAD = "Oceń prawdziwość informacji podanych w poniższych zdaniach. Zaznacz „Prawda”, jeśli zdanie jest prawdziwe, a „Fałsz”, jeśli jest fałszywe:";
const POW = ["Powstanie listopadowe", "Powstanie styczniowe"];
const ZAB = ["austriackiego", "pruskiego", "rosyjskiego"];
const KP = ["Wielkim Księstwie Poznańskim", "Królestwie Polskim", "Rzeczpospolitej Krakowskiej (Wolnym Mieście Krakowie)"];

const TASKS = [
  { sec: "HISTORIA POWSZECHNA" },
  { id: "I", src: SRC + "I", pts: 10, area: "P",
    lead: "Uzupełnij tekst, wybierając właściwe pojęcia wymienione w nawiasach:",
    parts: [{ t: "gaptext",
      text: "Ludzie zaczęli prowadzić osiadły tryb życia w {0}. Dzięki temu mogli rozpocząć uprawę ziemi lub hodowlę zwierząt. " +
        "Wybierając miejsce do osiedlenia, decydowali się na bliską obecność rzek. W związku z tym Sumerowie założyli osady nad " +
        "m.in. {1}. Egipcjan i Sumerów, prócz zamieszkania nad rzekami, łączyła wiara w wielu bogów, czyli {2}. Ponadto {3} " +
        "wprowadzili mumifikację. Wierzono, że po śmierci zmarły trafi przed sąd boga {4}, który stwierdzi po wadze serca, na co " +
        "zasługuje zmarły. Oba ludy zadbały też o rozwój pisma. W przypadku Sumerów mieliśmy do czynienia z {5}. Natomiast " +
        "Egipcjanie opracowali sposób produkcji materiału piśmienniczego zwanego {6}. Starożytnym ludem, który różnił się od " +
        "Sumerów i Egipcjan w kwestii wiary, byli {7}. Istotnym elementem ich wiary była skrzynia, gdzie trzymano tablice " +
        "z Dziesięciorgiem Przykazań – była to {8}. Znajdowała się ona w świątyni {9} w Jerozolimie.",
      gaps: [
        { opts: ["paleolicie", "neolicie"], a: 1 }, { opts: ["Nilem", "Eufratem"], a: 1 }, { opts: ["monoteizm", "politeizm"], a: 1 },
        { opts: ["Egipcjanie", "Sumerowie"], a: 0 }, { opts: ["Ozyrysa", "Anubisa"], a: 0 }, { opts: ["pismem klinowym", "hieroglifami"], a: 0 },
        { opts: ["pergaminem", "papirusem"], a: 1 }, { opts: ["Izraelici", "Grecy"], a: 0 }, { opts: ["Tora", "Arka Przymierza"], a: 1 },
        { opts: ["Dawida", "Salomona"], a: 1 }
      ] }],
    note: "Poprawiono literówkę arkusza „Znajdował się ona” na „Znajdowała się ona”." },

  { id: "II", src: SRC + "II", pts: 4, area: "P",
    lead: TF_LEAD,
    parts: [
      ["1. Erechtejon to świątynia grecka poświęcona Atenie i Posejdonowi.", true],
      ["2. Igrzyska olimpijskie odbywały się co 5 lat.", false],
      ["3. Za Nerona doszło do pożaru Rzymu, o który oskarżono chrześcijan.", true],
      ["4. W 476 r. miał miejsce upadek cesarstwa wschodniorzymskiego.", false]
    ].map(([q, a]) => ({ t: "tf", q, a })),
    note: "2 – igrzyska olimpijskie odbywały się co 4 lata (olimpiada). 4 – w 476 r. upadło cesarstwo zachodniorzymskie; " +
      "wschodniorzymskie (bizantyjskie) przetrwało do 1453 r." },

  { id: "III", src: SRC + "III", pts: 10, area: "P",
    lead: "Poniżej znajduje się 10 pytań, do których zaproponowano po cztery odpowiedzi. Tylko jedna jest prawdziwa. Zaznacz literę oznaczającą prawidłową odpowiedź:",
    parts: [
      ["1. Cesarzem Państwa Franków był:", ["Pepin Krótki", "Karol Młot", "Karol Wielki", "Chlodwig"], 2],
      ["2. Mahomet zapoczątkował religię zwaną:", ["Prawosławiem", "Islamem", "Luteranizmem", "Judaizmem"], 1],
      ["3. Najbogatsza warstwa mieszczan w średniowieczu nazywana była:", ["Plebsem", "Pospólstwem", "Patrycjatem", "Gminem"], 2],
      ["4. Uroczyste przekazanie lenna nazywano:", ["Feudalizmem", "Inwestyturą", "Immunitetem", "Pasowaniem"], 1],
      ["5. Budynek, w którym urzędowały władze miasta, to:", ["Barbakan", "Baszta", "Bazylika", "Ratusz"], 3],
      ["6. Twórcą reguły zakonnej dla mnichów z klasztoru na górze Monte Cassino był:", ["Św. Franciszek z Asyżu", "Św. Benedykt", "Św. Bernard z Clairvaux", "Św. Alberyk"], 1],
      ["7. Sobór trydencki ustalił, że:", ["Do zbawienia konieczna jest tylko wiara", "Papież jest głową Kościoła i najwyższym autorytetem w sprawach wiary", "Nabożeństwa powinny odbywać się w językach ojczystych", "Należy zrezygnować z celibatu księży."], 1],
      ["8. Towarzystwo Jezusowe założył:", ["Ignacy Loyola", "Giordano Bruno", "Galileusz", "Jan Kalwin"], 0],
      ["9. Pierwszym żeglarzem, który w II poł. XV w. dotarł drogą morską do Indii, był żeglarz pochodzący z:", ["Portugalii", "Hiszpanii", "Anglii", "Francji"], 0],
      ["10. Jednym ze skutków odkryć geograficznych było:", ["Sprowadzenie do Europy pszenicy", "Wprowadzenie w Ameryce uprawy kukurydzy", "Śmierć wielu tysięcy Indian wskutek chorób i niewolniczej pracy", "Upowszechnienie w Europie kultury ludów prekolumbijskich"], 2]
    ].map(([q, o, a]) => ({ t: "radio", q, opts: abc(o), a })),
    note: "9 – Vasco da Gama (Portugalczyk) dotarł do Indii w 1498 r. 10 – kukurydza pochodzi z Ameryki (uprawiano ją tam przed " +
      "odkryciami), a pszenicę znano w Europie od starożytności." },

  { id: "IV", src: SRC + "IV", pts: 9, area: "P",
    lead: "Uzupełnij tekst odnoszący się do czasów nowożytnych, wybierając właściwe informacje podane w nawiasach:",
    parts: [{ t: "gaptext",
      text: "Nowożytność zapoczątkowana została odkryciem Ameryki przez {0}. W tej epoce doszło do pojawienia się nowych ustrojów, " +
        "jak monarchia absolutna we Francji w XVII w. za rządów {1} czy monarchia parlamentarna w Anglii zaistniała w momencie " +
        "opublikowania {2}. Natomiast w czasach oświecenia pojawiły się dążenia do wprowadzenia nowych zasad, jak umowa społeczna " +
        "sformułowana przez {3}. Również zwracano uwagę na trójpodział władzy, gdzie {4} ustanawia prawo. Nowożytność przyniosła " +
        "także utworzenie Stanów Zjednoczonych Ameryki. I to tutaj powołano pierwszego prezydenta, którym został {5}, a w {6} roku " +
        "uchwalono pierwszą na świecie konstytucję. Nowożytność przyniosła też rewolucję przemysłową, w wyniku której zaczęły " +
        "powstawać miejsca, gdzie produkcja odbywała się z wykorzystaniem maszyn, czyli {7}. Rewolucja ta przyniosła też zmiany " +
        "w zatrudnieniu, ponieważ zwiększyła się liczba miejsc pracy w {8}.",
      gaps: [
        { opts: ["Bartłomieja Diaza", "Krzysztofa Kolumba"], a: 1 }, { opts: ["Ludwika XIV", "Ludwika XVI"], a: 0 },
        { opts: ["Wielkiej Karty Swobód", "Deklaracji praw narodu angielskiego"], a: 1 },
        { opts: ["Monteskiusza", "Jana Jakuba Rousseau"], a: 1 }, { opts: ["władza ustawodawcza", "władza wykonawcza"], a: 0 },
        { opts: ["Abraham Lincoln", "Jerzy Waszyngton"], a: 1 }, { opts: ["1787", "1791"], a: 0 },
        { opts: ["manufaktury", "fabryki"], a: 1 }, { opts: ["rolnictwie", "przemyśle"], a: 1 }
      ] }],
    note: "Deklaracja praw (Bill of Rights) z 1689 r. utrwaliła w Anglii monarchię parlamentarną; Wielka Karta Swobód pochodzi z 1215 r. " +
      "Konstytucję USA uchwalono w 1787 r. (1791 – Konstytucja 3 maja i francuska)." },

  { id: "V", src: SRC + "V", pts: 5, area: "P",
    lead: "Poniżej znajdują się opisy odnoszące się do pięciu postaci. Wybierz prawidłową odpowiedź. Tylko jedna odpowiedź jest prawidłowa:",
    parts: [
      ["1. Uratował przyszłego prezydenta Stanów Zjednoczonych w czasie wojny o niepodległość Stanów Zjednoczonych.", ["Kazimierz Pułaski", "Tadeusz Kościuszko", "Beniamin Franklin", "Thomas Jefferson"], 0],
      ["2. Królowa Francji, żona Ludwika XVI, która została ścięta na gilotynie.", ["Katarzyna II", "Katarzyna Medycejska", "Maria Antonina", "Maria Stuart"], 2],
      ["3. Pierwszy konsul republiki francuskiej, cesarz Francuzów w latach 1804-1815.", ["Maximilian Robespierre", "Georges Danton", "Napoleon Bonaparte", "Jean-Paul Marat"], 2],
      ["4. Konstruktor maszyny parowej.", ["James Watt", "George Stephenson", "Michael Faraday", "Samuel Morse"], 0],
      ["5. Jeden z najsłynniejszych ideologów liberalizmu.", ["Karol Marks", "Robert Owen", "Adam Smith", "Edmund Burke"], 2]
    ].map(([q, o, a]) => ({ t: "radio", q, opts: abc(o), a })),
    note: "1 – Kazimierz Pułaski uratował Jerzego Waszyngtona w bitwie pod Brandywine (1777). 4 – James Watt skonstruował " +
      "udoskonaloną maszynę parową (1769); Stephenson zbudował parowóz." },

  { id: "VI", src: SRC + "VI", pts: 3, area: "P",
    lead: "Poniżej znajdują się trzy obrazy. Zaznacz wydarzenie przedstawione na obrazach. Tylko jedna odpowiedź jest prawidłowa:",
    parts: [
      ["bastylia", "", "ciekawostkihistoryczne.pl/…", ["Zburzenie Bastylii", "Bitwa pod Trafalgarem", "Bostońskie picie herbaty", "Bitwa pod Borodino"], 0],
      ["koronacja", "", "wikimedia.org/…", ["Koronacja Ludwika XVI", "Koronacja Karola I Stuarta", "Koronacja Napoleona Bonaparte", "Koronacja Katarzyny II"], 2],
      ["waterloo", "", "https://historia.org.pl/…", ["Bitwa pod Trafalgarem", "Bitwa pod Waterloo", "Bitwa nad Berezyną", "Bitwa pod Somosierrą"], 1]
    ].map(([img, cls, zr, o, a], i) => ({ t: "radio",
      q: (i + 1) + ". Obraz nr " + (i + 1) + fig(img, cls, "Obraz nr " + (i + 1)) +
        '<p class="source"><i>Źródło ilustracji: ' + zr + "</i></p>", opts: abc(o), a })),
    note: "1 – „Zdobycie Bastylii” J.-P. Houëla (14 lipca 1789). 2 – „Koronacja Napoleona” J.L. Davida (1804). " +
      "3 – „Bitwa pod Waterloo” F. Philippoteaux (1815). Poprawiono literówkę arkusza „Samosierrą” na „Somosierrą”." },

  { id: "VII", src: SRC + "VII", pts: 2, area: "P",
    lead: "Przyjrzyj się karykaturze i zapoznaj się z pytaniami. Zaznacz prawidłowe odpowiedzi. Przy każdym pytaniu jest tylko jedna prawidłowa odpowiedź:",
    html: fig("karykatura", "", "Karykatura do zadania VII") + '<p class="source"><i>Źródło ilustracji: https://zpe.gov.pl/…</i></p>',
    parts: [
      ["1. Karykatura odnosi się do:", ["Wojny secesyjnej", "Rewolucji angielskiej", "Rewolucji francuskiej", "Kongresu wiedeńskiego"], 3],
      ["2. Karykatura przedstawia zasadę:", ["Równowagi europejskiej", "Restauracji", "Legitymizmu"], 0]
    ].map(([q, o, a]) => ({ t: "radio", q, opts: abc(o), a })),
    note: "Karykatura „La balance politique” (1815) pokazuje uczestników kongresu wiedeńskiego ważących na szalach terytoria " +
      "(Saksonia, Polska, Włochy) – symbol zasady równowagi europejskiej." },

  { sec: "HISTORIA POLSKI" },
  { id: "VIII", src: SRC + "VIII", pts: 10, area: "L",
    lead: "Uzupełnij tekst odnoszący się do historii Polski, wybierając właściwe sformułowania podane w nawiasach:",
    parts: [{ t: "gaptext",
      text: "Początki Polski mają związek z dynastią {0}, która zaczęła rządy w państwie polskim w {1}. Pierwszym królem Polski " +
        "z tej dynastii był {2}, któremu udało się powiększyć terytorium kraju. Kolejne rządy polskich władców przyniosły różne " +
        "sytuacje, np. za rządów {3} doszło do konfliktu z biskupem krakowskim Stanisławem. Natomiast po śmierci {4} nastąpił " +
        "okres rozbicia dzielnicowego. Z kolei w 1295 r. na króla Polski został koronowany {5} – to wydarzenie uznawane jest za " +
        "początek zjednoczenia ziem polskich. Jednak król ten nie rządził długo z powodu zamachu w Rogoźnie. Następnie korona " +
        "polska przeszła w ręce władców {6}, czyli Wacława II i Wacława III. Później koronę królewską uzyskał {7}, który utracił " +
        "Pomorze Gdańskie na rzecz Krzyżaków. Następnie władzę przejął jego syn, będący ostatnim władcą Polski z tej dynastii. " +
        "Za jego rządów doszło do starań o odzyskanie ziem utraconych na rzecz Krzyżaków i ostatecznie udało się przyłączyć do " +
        "Polski {8}. Również zadbał o utworzenie pierwszego polskiego uniwersytetu w {9}.",
      gaps: [
        { opts: ["Przemyślidów", "Piastów"], a: 1 }, { opts: ["X w.", "XI w."], a: 0 },
        { opts: ["Mieszko I", "Bolesław Chrobry"], a: 1 }, { opts: ["Mieszka II", "Bolesława Śmiałego"], a: 1 },
        { opts: ["Kazimierza Odnowiciela", "Bolesława Krzywoustego"], a: 1 }, { opts: ["Przemysł II", "Władysław Łokietek"], a: 0 },
        { opts: ["Czech", "Węgier"], a: 0 }, { opts: ["Kazimierz Wielki", "Władysław Łokietek"], a: 1 },
        { opts: ["Pomorze Gdańskie", "Kujawy"], a: 1 }, { opts: ["Krakowie", "Warszawie"], a: 0 }
      ] }],
    note: "Kazimierz Wielki odzyskał Kujawy i ziemię dobrzyńską na mocy pokoju w Kaliszu (1343); Pomorze Gdańskie wróciło " +
      "do Polski dopiero w 1466 r. Akademię Krakowską założył w 1364 r." },

  { id: "IX", src: SRC + "IX", pts: 5, area: "L",
    lead: "Zaznacz prawidłową odpowiedź w poniższych zdaniach. Do każdego zdania pasuje tylko jedna prawidłowa odpowiedź:",
    parts: [
      ["1. Pierwszym królem Polski z dynastii Jagiellonów był:", ["Aleksander Jagiellończyk", "Kazimierz Jagiellończyk", "Władysław Warneńczyk", "Władysław Jagiełło"], 3],
      ["2. Pomorze Gdańskie zostało przyłączone do Polski w wyniku:", ["Pokoju w Oliwie", "I pokoju toruńskiego", "II pokoju toruńskiego", "Rozejmu w Sztumskiej Wsi"], 2],
      ["3. Pierwszym pisarzem, który tworzył tylko w języku polskim, był:", ["Jan Kochanowski", "Mikołaj Rej", "Andrzej Frycz Modrzewski", "Stanisław Staszic"], 1],
      ["4. Władysław Warneńczyk był królem Polski i:", ["Litwy", "Francji", "Czech", "Węgier"], 3],
      ["5. Hołd pruski był w roku:", ["1515", "1525", "1569", "1573"], 1]
    ].map(([q, o, a]) => ({ t: "radio", q, opts: abc(o), a })),
    note: "2 – II pokój toruński (1466) kończący wojnę trzynastoletnią. 4 – Władysław III był królem Węgier od 1440 r., zginął pod Warną (1444)." },

  { id: "X", src: SRC + "X", pts: 10, area: "L",
    lead: TF_LEAD,
    parts: [
      ["1. Akt Konfederacji warszawskiej zrównał w prawach katolików i wywodzących się ze szlachty przedstawicieli innych wyznań.", true],
      ["2. Gdańsk rozwinął się w czasach Jagiellonów ze względu na pośrednictwo w handlu.", true],
      ["3. W czasach Jagiellonów stanami uprzywilejowanymi była szlachta i mieszczaństwo, ponieważ tylko te stany miały prawo głosu w sejmie i na sejmikach.", false],
      ["4. Pierwszy polski król elekcyjny pochodził z Siedmiogrodu.", false],
      ["5. Dymitriady miały miejsce za rządów króla Zygmunta III Wazy.", true],
      ["6. W XVII w. Kozacy zamieszkiwali Zaporoże.", true],
      ["7. W 1656 r. król Władysław IV Waza złożył śluby lwowskie.", false],
      ["8. W czasach I Rzeczpospolitej w izbie poselskiej sejmu walnego decyzje podejmowano w myśl zasady jednomyślności, czyli posłowie obradowali tak długo, aż wszyscy wyrazili zgodę na ustanowienie nowego prawa.", true],
      ["9. Bitwę nad Żółtymi Wodami stoczyły armia koronna z Kozakami i Tatarami.", true],
      ["10. Husaria stanowiła formację polskiej jazdy, a jej znakiem rozpoznawczym były skrzydła.", true]
    ].map(([q, a]) => ({ t: "tf", q, a })),
    note: "3 – w sejmie i na sejmikach głos miała szlachta; mieszczaństwo nie było stanem uprzywilejowanym politycznie. " +
      "4 – pierwszym królem elekcyjnym był Henryk Walezy z Francji; z Siedmiogrodu pochodził drugi – Stefan Batory. " +
      "7 – śluby lwowskie złożył w 1656 r. Jan II Kazimierz Waza." },

  { id: "XI", src: SRC + "XI", pts: 3, area: "L",
    lead: "Przyjrzyj się ilustracji, a następnie odpowiedz na pytania. Do każdego pytania pasuje tylko jedna odpowiedź:",
    html: fig("lazienki", "", "Ilustracja do zadania XI") + '<p class="source"><i>Źródło ilustracji: dzieje.pl/…</i></p>',
    parts: [
      ["1. Budynek został wybudowany w stylu:", ["Barokowym", "Renesansowym", "Klasycystycznym"], 2],
      ["2. Pałac ten stanowił siedzibę króla:", ["Augusta II Mocnego", "Stanisława Augusta Poniatowskiego", "Jana III Sobieskiego"], 1],
      ["3. Styl, w którym został wybudowany ten pałac, odwoływał się do:", ["Starożytności", "Średniowiecza", "Baroku"], 0]
    ].map(([q, o, a]) => ({ t: "radio", q, opts: abc(o), a })),
    note: "Na ilustracji Pałac na Wyspie (Łazienki Królewskie w Warszawie), letnia rezydencja Stanisława Augusta Poniatowskiego, " +
      "przebudowana w stylu klasycystycznym, nawiązującym do architektury antycznej." },

  { id: "XII", src: SRC + "XII", pts: 10, area: "L",
    lead: "Uzupełnij tekst, wybierając z nawiasów właściwe sformułowania:",
    parts: [{ t: "gaptext",
      text: "W czasie rządów Stanisława Augusta Poniatowskiego doszło do {0} rozbiorów Polski. Ostatni z nich miał miejsce w {1} " +
        "roku i ostatecznie ziemie państwa polskiego zostały podzielone między Prusami, Rosją i {2}. Gdy na tronie francuskim " +
        "zasiadł Napoleon Bonaparte i zaczął walczyć z naszymi zaborcami, Polacy postanowili działać. W związku z tym we Włoszech " +
        "utworzono Legiony Polskie na czele z {3}. Jednak Napoleon różnie podchodził do Polaków, gdyż wykorzystywał ich również " +
        "do walki o interesy Francji i dlatego też wysłał kilka tysięcy legionistów na wyspę {4}. Jednak w 1806 r. wojska " +
        "francuskie zajęły Poznań, a potem Warszawę. Rok później w wyniku pokoju zawartego między Francją a Rosją i Prusami " +
        "w {5} udało się utworzyć Księstwo Warszawskie. Państewko uzyskało konstytucję wprowadzającą {6}. W czasie gdy Napoleon " +
        "prowadził wojnę z Hiszpanią, wojska austriackie ruszyły na Warszawę. Ks. Józef Poniatowski zebrał wojsko i postanowił " +
        "zastąpić drogę Austriakom. Do starcia doszło w roku 1809 pod {7}. Gdy Napoleon ostatecznie pokonał siły austriackie " +
        "niedaleko Wiednia, Austria musiała się zgodzić na powiększenie terytorium Księstwa Warszawskiego. Sukcesy cesarza " +
        "Francuzów nie trwały długo, gdyż ostatecznie został pokonany w 1815 r. w bitwie pod {8}. Natomiast w wyniku kongresu " +
        "wiedeńskiego na ziemiach polskich utworzono m.in. Królestwo Polskie podległe {9}.",
      gaps: [
        { opts: ["trzech", "czterech"], a: 0 }, { opts: ["1793", "1795"], a: 1 }, { opts: ["Austrią", "Szwecją"], a: 0 },
        { opts: ["gen. Janem Henrykiem Dąbrowskim", "ks. Józefem Poniatowskim"], a: 0 }, { opts: ["San Domingo", "Elbę"], a: 0 },
        { opts: ["Tylży", "Schoenbrunn"], a: 0 }, { opts: ["republikę", "monarchię konstytucyjną"], a: 1 },
        { opts: ["Zieleńcami", "Raszynem"], a: 1 }, { opts: ["Lipskiem", "Waterloo"], a: 1 }, { opts: ["Rosji", "Prusom"], a: 0 }
      ] }] },

  { id: "XIII", src: SRC + "XIII", pts: 7, area: "L",
    lead: "Zapoznaj się z opisami dotyczącymi ziem polskich pod zaborami. Wybierz, do jakiego zaboru odnoszą się podane opisy:",
    parts: [
      ["1. W 1815 r. została wprowadzona konstytucja ustanawiająca monarchię konstytucyjną w:", KP, 1],
      ["2. Na terenie tego zaboru na początku XIX w. zlikwidowano poddaństwo chłopów, nadając tej grupie wolność osobistą. – Sytuacja ta odnosi się do zaboru:", ZAB, 1],
      ["3. Ziemie polskie pod tym zaborem nie były uprzemysłowione. Jednak znajdowały się na tym terenie kopalnie soli w Bochni i Wieliczce. – Sytuacja ta odnosi się do zaboru:", ZAB, 0],
      ["4. Na terenie tego zaboru zniesienie pańszczyzny nastąpiło w 1848 r. – Sytuacja ta odnosi się do zaboru:", ZAB, 0],
      ["5. Na terenie tego zaboru istniał dobrze rozwinięty przemysł włókienniczy, przede wszystkim w Łodzi. – Sytuacja ta odnosi się do zaboru:", ZAB, 2],
      ["6. Franciszek Ksawery Drucki-Lubecki był ministrem skarbu w:", KP, 1],
      ["7. Na terenie Wielkiego Księstwa Poznańskiego była ograniczona autonomia. – Sytuacja ta odnosi się do zaboru:", ZAB, 1]
    ].map(([q, o, a]) => ({ t: "radio", q, opts: abc(o), a })),
    note: "2 – zabór pruski (edykt z 1807 r. znoszący poddaństwo osobiste). 4 – zabór austriacki (Galicja, 1848)." },

  { id: "XIV", src: SRC + "XIV", pts: 6, area: "L",
    lead: "Poniżej znajduje się sześć informacji odnoszących się do czasów powstania listopadowego i styczniowego. Wybierz, do jakiego powstania odnoszą się poniższe zdania:",
    parts: [
      ["1. Dyktatorem powstania był gen. Józef Chłopicki.", 0],
      ["2. Powstanie wybuchło w nocy, a spiskowcy ruszyli na Belweder, gdzie próbowali pojmać brata cara.", 0],
      ["3. Jedną z przyczyn powstania było ogłoszenie branki.", 1],
      ["4. Jedną z przyczyn wybuchu powstania była groźba wykrycia spisku organizowanego w Szkole Podchorążych.", 0],
      ["5. Doszło do nierozstrzygniętej bitwy o Olszynkę Grochowską.", 0],
      ["6. Jednym z dyktatorów powstania był Ludwik Mierosławski.", 1]
    ].map(([q, a]) => ({ t: "radio", q, opts: abc(POW), a })) },

  { id: "XV", src: SRC + "XV", pts: 6, area: "L",
    lead: "Zapoznaj się z tekstem źródłowym oraz godłem z pieczęci Rządu Narodowego z okresu powstania styczniowego. Następnie " + TF_LEAD.charAt(0).toLowerCase() + TF_LEAD.slice(1),
    html: '<div class="quote"><p><i>Manifest Tymczasowego Rządu Narodowego, 22 stycznia 1863 r.<br>Komitet Centralny jako Tymczasowy Rząd Narodowy</i></p>' +
      "<p><i>Nikczemny rząd najezdniczy, rozwścieklony oporem męczonej przezeń ofiary, postanowił zadać jej cios stanowczy: porwać kilkadziesiąt tysięcy najdzielniejszych, najgorliwszych jej obrońców, oblec w nienawistny mundur moskiewski i pognać tysiące mil na wieczną nędzę i zatracenie.</i></p>" +
      "<p><i>Polska nie chce, nie może poddać się bezopornie temu sromotnemu gwałtowi [...], powinna stawić energiczny opór. Zastępy młodzieży walecznej [...] poprzysięgły zrzucić przeklęte jarzmo lub zginąć [...].</i></p>" +
      "<p><i>Rząd Twój Narodowy wzywa Cię na pole walki, już ostatniej, na pole chwały i zwycięstwa [...].</i></p>" +
      "<p><i>Komitet Centralny Narodowy ogłasza wszystkich synów Polski, bez różnicy wiary i rodu, pochodzenia i stanu, wolnymi i równymi obywatelami kraju. Ziemia, którą lud rolniczy posiadał dotąd na prawach czynszu lub pańszczyzny, staje się od tej chwili bezwarunkową jego własnością, dziedzictwem wieczystym. Właściciele poszkodowani wynagrodzeni będą z ogólnych funduszów państwa. Wszyscy zaś komornicy i wyrobnicy, wstępujący w szeregi obrońców kraju, lub w razie zaszczytnej śmierci na polu chwały, rodziny ich otrzymują z dóbr narodowych dział obronionej od wrogów ziemi.</i></p>" +
      "<p><i>Do broni więc, Narodzie Polski, Litwy, Rusi, do broni!, bo godzina wspólnego wyzwolenia już wybiła, stary miecz nasz wydobyty, święty sztandar Orła, Pogoni i Archanioła rozwinięty.</i></p>" +
      "<p><i>A teraz odzywamy się do Ciebie, Narodzie Moskiewski: tradycyjnym hasłem naszym jest wolność i braterstwo ludów, dlatego też przebaczamy Ci nawet mord naszej Ojczyzny [...]. Przebaczamy Ci, bo i Ty jesteś nędzny i mordowany [...].</i></p></div>" +
      '<p class="source"><i>Źródło: Teksty źródłowe do nauki historii w szkole nr 35, Państwowe Zakłady Wydawnictw Szkolnych, Warszawa 1959, s. 18.</i></p>' +
      '<p><strong>Godło z pieczęci Rządu Narodowego z okresu powstania styczniowego</strong></p>' +
      fig("godlo", "narrow", "Godło z pieczęci Rządu Narodowego") +
      '<p class="source"><i>Źródło: pl.wikipedia.org/…</i></p>',
    parts: [
      ["1. Komitet Centralny przypomina o kilkudziesięciu tysiącach Polaków skazanych przez Rosjan na zesłanie.", false],
      ["2. Komitet Centralny wprowadził wolność i równość wszystkich stanów.", true],
      ["3. Komitet Centralny ustanowił prawo chłopów do posiadania ziemi, ale bez odszkodowania dla właścicieli ziemskich.", false],
      ["4. Komitet Centralny wzywa do walki naród Polski, Litwy i Rusi.", true],
      ["5. Na Godle pod literą C oznaczono symbol odpowiadający narodowi litewskiemu.", false],
      ["6. W Manifeście Komitet Centralny przebacza carowi za krzywdy wyrządzone Polsce.", false]
    ].map(([q, a]) => ({ t: "tf", q, a })),
    note: "1 – manifest mówi o brance (poborze do wojska rosyjskiego), nie o zesłaniu. 3 – właściciele mieli być wynagrodzeni " +
      "z funduszów państwa. 5 – litera C to Archanioł Michał, symbol Rusi; Litwę symbolizuje Pogoń (B). 6 – manifest przebacza " +
      "narodowi moskiewskiemu, nie carowi. Przy zdaniu 1 arkusz ma literówkę „b. Prawda” zamiast „a. Prawda”." }
];
