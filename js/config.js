/*
  Všechny texty kalendáře jsou tady, takže je můžeš měnit bez sahání do kódu.
  Okénka (days) jsou ZATÍM ZÁSTUPNÁ: přepiš emoji, nadpis, text a spodní řádek.
  Zachovej strukturu (čárky, uvozovky, závorky). Emoji můžeš dávat kamkoliv.
*/
window.ADVENT_CONFIG = {

  /* ===== Kdy se okénka otevírají =====
     Okénko N jde otevřít od půlnoci N. prosince (čas podle timeZone).
     Po skončení roku `year` jsou otevřená všechna. */
  year: 2026,
  timeZone: "Europe/Prague",
  /* true = všechna okénka hned otevřená (jen na vyzkoušení u tebe, NEPOSÍLAT online s true) */
  openAll: false,

  nameVocative: "Baruško",                 // oslovení v nadpisu
  from: "Honzík",                          // podpis
  brand: "Baruščin advent",                // text vlevo nahoře
  storageKey: "advent-2026",               // změň, pokud chceš smazat její otevřená okénka

  intro: {
    kicker: "Veselé Vánoce, Bobíku!",
    lead: "Připravil jsem ti adventní kalendář. Každý den v prosinci se tu otevře jedno okénko a v něm něco jen pro tebe.",
    button: "Ukaž mi kalendář",
    scrollCue: "Co je asi dole...?"
  },

  calendar: {
    kicker: "Adventní kalendář",
    title: "Každý den jedno okénko",
    lead: "Otevřít můžeš dnešní okénko a všechna, která jsi zatím nestihla. Na ta další si musíš počkat 😘",
    progress: "Otevřeno {n} z 31",
    today: "dnes"
  },

  /* ===== 31 okének =====
     emoji = co uvidí za dvířky, title = nadpis, text = popis, meta = malý řádek dole (může být prázdný "") */
  days: [
    { day: 1,  emoji: "🕯️", title: "První okénko!", text: "Začíná advent a s ním i tvůj kalendář. Každý den tu na tebe čeká něco malého. Dneska: obří pusa na dobré ráno.", meta: "Vyzvednout u Honzíka · hned" },
    { day: 2,  emoji: "☕", title: "Horká čokoláda", text: "Udělám ti horkou čokoládu se šlehačkou a marshmallows. Stačí říct.", meta: "Kupon · platí celý prosinec" },
    { day: 3,  emoji: "💌", title: "Proč tě miluju #1", text: "Protože se směješ i mým hloupým vtipům. (Hlavně těm hloupým.)", meta: "Vzkaz" },
    { day: 4,  emoji: "🍪", title: "Pečeme cukroví", text: "Jeden večer společného pečení. Ty vybereš druhy, já umyju nádobí.", meta: "Kupon · domluvíme den" },
    { day: 5,  emoji: "😈", title: "Mikuláš a čert", text: "Byla jsi letos hodná? (Správná odpověď je ano.) Večer na tebe čeká něco sladkého.", meta: "Mikulášská nadílka" },
    { day: 6,  emoji: "🎬", title: "Filmový večer", text: "Ty vybíráš film, já dělám popcorn a nekomentuju to, ani když to bude romantika.", meta: "Kupon · 1× večer" },
    { day: 7,  emoji: "💆‍♀️", title: "Masáž zádíček", text: "Dvacet minut masáže bez reklam. Svalíky si to zaslouží.", meta: "Kupon · 20 min" },
    { day: 8,  emoji: "🧣", title: "Zimní procházka", text: "Teple se oblékneme a půjdeme se projít mezi vánoční světýlka. Na konci svařák nebo punč.", meta: "Kupon · venku" },
    { day: 9,  emoji: "💌", title: "Proč tě miluju #2", text: "Protože i obyčejný den je s tebou o moc lepší.", meta: "Vzkaz" },
    { day: 10, emoji: "🍳", title: "Snídaně do postýlky", text: "Jedno ráno ti přinesu snídani až do postele. Menu podle tvého přání.", meta: "Kupon · 1× ráno" },
    { day: 11, emoji: "🎶", title: "Naše písnička", text: "Pusť si naši písničku a mysli na mě. Já na tebe myslím pořád.", meta: "Vzkaz" },
    { day: 12, emoji: "🎄", title: "Zdobíme stromeček", text: "Společně nazdobíme stromeček. Ty jsi šéf dekorací, já držím žebřík.", meta: "Kupon · domluvíme den" },
    { day: 13, emoji: "📸", title: "Naše fotka", text: "Najdi naši nejhezčí společnou fotku a pošli mi ji. Já pošlu tu svoji a uvidíme, jestli se shodneme.", meta: "Úkol na dnešek" },
    { day: 14, emoji: "⭐", title: "Přání bez ale", text: "Dneska ti splním jedno přání bez jediného ale.", meta: "Kupon · platí dnes" },
    { day: 15, emoji: "🛁", title: "Večer pro tebe", text: "Napustím ti vanu, zapálím svíčky a nechám tě v klidu odpočívat.", meta: "Kupon · 1× večer" },
    { day: 16, emoji: "💌", title: "Proč tě miluju #3", text: "Protože máš to nejhezčí srdíčko, jaké znám.", meta: "Vzkaz" },
    { day: 17, emoji: "🍝", title: "Večeře podle tebe", text: "Vyber si, kam půjdeme na večeři, nebo co ti uvařím. Bez diskuze.", meta: "Kupon · 1× večeře" },
    { day: 18, emoji: "🎲", title: "Herní večer", text: "Deskovky, karty nebo piškvorky. Kdo prohraje, dává pusu.", meta: "Kupon · 1× večer" },
    { day: 19, emoji: "🧸", title: "Mazlíkovací kupon", text: "Platí na neomezené mazlení. Nelze vyčerpat.", meta: "Kupon · bez omezení" },
    { day: 20, emoji: "✉️", title: "Dopis", text: "Dneska na tebe čeká opravdový dopis. Zeptej se mě na něj.", meta: "Vyzvednout u Honzíka" },
    { day: 21, emoji: "❄️", title: "Nejdelší noc v roce", text: "Dneska je nejdelší noc, tak ji strávíme spolu pod dekou.", meta: "Zimní slunovrat" },
    { day: 22, emoji: "🎁", title: "Tajné přání", text: "Vymysli si cokoliv a já ti to dneska splním (v rozumných mezích 😅).", meta: "Kupon · platí dnes" },
    { day: 23, emoji: "🍷", title: "Předvánoční rande", text: "Poslední večer před Štědrým dnem jen pro nás dva.", meta: "Večer" },
    { day: 24, emoji: "🎄", title: "Štědrý den", text: "Veselé Vánoce, Baruško! Jsi ten nejhezčí dárek, jaký jsem kdy dostal. Pod stromečkem na tebe něco čeká 🤫", meta: "Štědrý večer" },
    { day: 25, emoji: "🎅", title: "Boží hod", text: "Dneska se jen válíme, jíme cukroví a koukáme na pohádky.", meta: "Celý den" },
    { day: 26, emoji: "🍰", title: "Den sladkostí", text: "Dneska máš cukroví bez počítání. Já hlídám, aby nedošlo.", meta: "Svatý Štěpán" },
    { day: 27, emoji: "💌", title: "Proč tě miluju #4", text: "Protože se mnou máš trpělivost. A že jí potřebuješ!", meta: "Vzkaz" },
    { day: 28, emoji: "🌟", title: "Plán na příští rok", text: "Napiš tři věci, které chceš příští rok spolu zažít. Já napíšu taky a porovnáme.", meta: "Úkol" },
    { day: 29, emoji: "💃", title: "Tancování v obýváku", text: "Pustíme si hudbu a budeme tancovat, i když to neumím.", meta: "Kupon · 1× večer" },
    { day: 30, emoji: "📷", title: "Náš rok", text: "Projdeme si spolu fotky z celého roku a vybereme ty nejhezčí.", meta: "Večer" },
    { day: 31, emoji: "🥂", title: "Silvestr", text: "Děkuju za celý tenhle rok. Ten příští bude ještě lepší, protože ho budu mít s tebou. O půlnoci tě políbím jako první.", meta: "O půlnoci" }
  ],

  // Kliknutí na okénko, které ještě nejde otevřít: jedna z vět + kdy se otevře
  notYet: ["Ještě ne 😜", "Nekoukej dopředu 🙈", "Trpělivost, holčičko 😘", "Hezký pokus 😏", "Tohle okénko je zamčené 🔒"],
  opensTomorrow: "Otevře se zítra.",
  opensIn: "Otevře se za {n} {dní}.",
  dayWords: ["den", "dny", "dní"],         // 1 den, 2–4 dny, 5+ dní

  // Pětinásobné kliknutí na velký stromeček na začátku ukáže tohle
  secret: "Našla jsi tajemství 🙈 Jsi moje zvědavé zlatíčko! Za tohle máš pusu navíc.",

  // Drobné texty rozhraní
  ui: {
    month: "prosince",                     // „13. prosince“
    close: "Zavřít 💗",
    doorLabel: "{d}. prosinec",
    doorOpenLabel: "{d}. prosinec, otevřeno: {title}",
    doorLockedLabel: "{d}. prosinec, zatím zamčeno",
    treeLabel: "Stromeček. Zkus na něj kliknout víckrát?"
  }
};
