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
  brand: "Baruščin adventní kalendář",                // text vlevo nahoře
  storageKey: "advent-2026-v2",               // změň, pokud chceš smazat její otevřená okénka

  intro: {
    kicker: "Veselé Vánoce, Bobíku!",
    lead: "Připravil jsem adventní kalendář přímo pro tebe. Každý den si tu můžeš otevřít jedno okénko a v něm najít něco přímo pro tebe.",
    button: "Ukaž mi kalendář",
    scrollCue: "Co je asi dole...?🤔"
  },

  calendar: {
    kicker: "Adventní kalendář",
    title: "Každý den jedno okénko",
    lead: "Otevřít můžeš dnešní okénko a všechna, která jsi zatím nestihla. Na ta další si musíš počkat 😁",
    progress: "Otevřeno {n} z 31",
    today: "dnes",
    scrollCue: "Tvoje kupony"
  },

  /* ===== 31 okének =====
     emoji = co uvidí za dvířky, title = nadpis, text = popis, meta = malý řádek dole (může být prázdný "") */
  days: [
    { day: 1,  emoji: "🕯️", title: "První okénko!", text: "Začíná advent a s ním i tvůj kalendář. Každý den tu na tebe čeká něco malého. Dneska: obří pusa na dobré ráno.", meta: "Vyzvednout u Honzíka · hned" },
    { day: 2,  emoji: "☕", title: "Horká čokoláda", text: "Udělám ti horkou čokoládu se šlehačkou a marshmallows. Stačí říct.", meta: "Kupon · platí celý prosinec" },
    { day: 3,  emoji: "💌", title: "Proč tě miluju #1", text: "Protože se mi moc líbí, jak se chováš a jak v životě funguješ. Děláš mi každý den radost!", meta: "Vzkaz" },
    { day: 4,  emoji: "🅱️", title: "Máš svátek holčičko!", text: "Dneska tě všechny Barušky oslavují, víš to? Zeptej se Honzíka, co pro tebe má!", meta: "Dárky a zážitky" },
    { day: 5,  emoji: "😈", title: "Mikuláš a čert", text: "Byla jsi letos hodná? (Správná odpověď je AAANOOOIOOOUJOJOJO 🙂‍↕️.) Hledej a najdeš nadílku.", meta: "Mikulášská nadílka" },
    { day: 6,  emoji: "🎬", title: "Filmový večer", text: "Ty vybíráš film a já dělám popcorn. Zachumláme tě a budeme koukat.", meta: "Kupon · domluvíme den" },
    { day: 7,  emoji: "💆‍♀️", title: "Masáž zádíček", text: "Dvacet minut masáže bez reklam. Svalíky si to zaslouží.", meta: "Kupon · 20 min" },
    { day: 8,  emoji: "🧣", title: "Zimní procházka", text: "Teple se oblékneme a půjdeme se projít mezi zasněžená (doufám) pole. Po procházce bude horký čajík.", meta: "Kupon · venku" },
    { day: 9,  emoji: "💌", title: "Proč tě miluju #2", text: "Protože mě neustále překvapuješ a děláš mě na tebe pyšným.", meta: "Vzkaz" },
    { day: 10, emoji: "🍳", title: "Snídaně do postýlky", text: "Jedno ráno ti přinesu snídani až do postýlky. Menu podle tvého přání.", meta: "Kupon · 1× ráno" },
    { day: 11, emoji: "🥣", title: "Miska plná dobrůtek", text: "Koupíme si náš oblíbený Poke bowl a sníme si ho na pěkném místě.", meta: "Vzkaz" },
    { day: 12, emoji: "📸", title: "Naše fotka", text: "Najdi naši nejhezčí společnou fotku a pošli mi ji. Já pošlu tu svoji a uvidíme, jestli se shodneme.", meta: "Úkol na dnešek" },
    { day: 13, emoji: "⭐", title: "Přání bez ale", text: "Dneska ti splním jedno přání bez jediného ale.", meta: "Kupon · platí dnes" },
    { day: 14, emoji: "🎲", title: "Herní večer", text: "Deskovky, karty nebo piškvorky. Kdo prohraje, dává pusu.", meta: "Kupon · 1× večer" },
    { day: 15, emoji: "🧸", title: "Mazlíkovací kupon", text: "Platí na neomezené mazlení. Nelze vyčerpat.", meta: "Kupon · bez omezení" },
    { day: 16, emoji: "💌", title: "Proč tě miluju #3", text: "Protože jsi ta nejhezčí holčička s nejhezčí dušičkou na světě.", meta: "Vzkaz" },
    { day: 17, emoji: "🎁", title: "Tajné přání", text: "Vymysli si cokoliv a já udělám všechno pro to, abych to dneska splnil.", meta: "Kupon · platí dnes" },
    { day: 18, emoji: "🚗", title: "Jedeme jedeme", text: "Jedna společná večerní projížďka. Ty vybereš směr a já tam pojedu.", meta: "Kupon · domluvíme den" },
    { day: 19, emoji: "⛄", title: "Děláme sněhuláka", text: "Udělej sněhuláka s Honzíkem. A ať je pořádně veliký!", meta: "Úkol na dnešek" },
    { day: 20, emoji: "💐", title: "Kytička jen pro tebe", text: "Až ti začne uvadat tvoje nová kytička, přinesu ti novou.", meta: "Kupon · Uvidíme kdy" },
    { day: 21, emoji: "❄️", title: "Nejdelší noc v roce", text: "Dneska je nejdelší noc, tak ji strávíme spolu.", meta: "Zimní slunovrat" },
    { day: 22, emoji: "✉️", title: "Dopis", text: "Dneska na tebe čeká opravdový dopis. Zeptej se mě na něj.", meta: "Vyzvednout u Honzíka" },
    { day: 23, emoji: "💌", title: "Proč tě miluju #4", text: "Protože jsi moc hodná, starostlivá a vždy chceš, aby se lidé kolem tebe měli hezky. Můžu vedle tebe růst a jsem za tebe moc vděčný.", meta: "Vzkaz" },
    { day: 24, emoji: "🎄", title: "Štědrý den", text: "Veselé Vánoce, Baruško! Víš, že jsi ten nejhezčí dáreček, který mi kdy do života přicestoval? Pod stromečkem na tebe něco určitě čeká a spolu to oslavíme popozítří. Už se moc těším! Zatím se koukej, třeba uvidíš prasátko.", meta: "Štědrý večer" },
    { day: 25, emoji: "⛸️", title: "Bruslení", text: "Honzík tě zve na brusle! Popadni brusličky a rovnováhu a jde se na to.", meta: "Kupon · domluvíme den" },
    { day: 26, emoji: "💆‍♀️", title: "Masáž masáží", text: "Celotělová hodinová masáž. Od hrášků až po hlavičku. Ani ouška neodejdou bez masáže.", meta: "Kupon · 1 masáž" },
    { day: 27, emoji: "🎄", title: "Naše Vánoce", text: "Neslyšíš náhodou zvonění? Naše Vánoce jsou tu! Najdi dárečky na tajném místě (pod stromečkem) od Ježíška (Honzíka) a rozbaluj rozbaluj!", meta: "Vánoce #2" },
    { day: 28, emoji: "💌", title: "Proč tě miluju #5", text: "Protože se mnou máš trpělivost a pořád mě moc podporuješ. Moc si toho vážím!", meta: "Vzkaz" },
    { day: 29, emoji: "📷", title: "Náš rok", text: "Projdeme si spolu co se stalo za celý rok a všechno probereme a zhodnotíme.", meta: "Večer" },
    { day: 30, emoji: "🌟", title: "Plán na příští rok", text: "Oba napíšeme tři věci, které chceme příští rok spolu zažít, a pak je porovnáme.", meta: "Úkol" },
    { day: 31, emoji: "🎆", title: "Silvestr", text: "Děkuju za celý tenhle rok holčičko. Neumím si představit nikoho lepšího s kým bych ho mohl strávit. Pojedeme se o půlnoci koukat na ohňostroje.", meta: "O půlnoci" }
  ],

  /* ===== Kupony a plány (sekce pod kalendářem) =====
     Tady odškrtáváš, co už jste spolu splnili: done: false = čeká, done: true = splněno.
     Ona uvidí jen kupony z okének, která už otevřela (a ty, které jsou splněné).
     Řádek můžeš smazat nebo přidat ({ day: 5, done: false }). Kupon mimo kalendář přidáš takhle:
       { emoji: "🎟️", title: "Název", text: "Popis", meta: "Kupon", done: false }
     Po změně: commit + push (viz README). */
  coupons: {
    kicker: "Tvoje kupony",
    title: "Všechno, co tě ještě čeká",
    lead: "Tady máš pohromadě všechny kupony a plány z okének. Až něco spolu splníme, odškrtnu to.",
    progress: "Splněno {done} z {n}",
    todo: "Čeká na tebe",
    done: "Splněno",
    stamp: "Splněno ✓",
    more: "Další kupony se schovávají v okénkách 🎁",
    empty: "Zatím tu nic není. Otevři nějaké okénko 😉",
    items: [
      { day: 1,  done: true },  // První okénko!
      { day: 2,  done: false },  // Horká čokoláda
      { day: 6,  done: true },  // Filmový večer
      { day: 7,  done: true },  // Masáž zádíček
      { day: 8,  done: false },  // Zimní procházka
      { day: 10, done: false },  // Snídaně do postýlky
      { day: 11, done: true },  // Miska plná dobrůtek
      { day: 12, done: false },  // Naše fotka
      { day: 13, done: false },  // Přání bez ale
      { day: 14, done: false },  // Herní večer
      { day: 15, done: false },  // Mazlíkovací kupon
      { day: 17, done: false },  // Tajné přání
      { day: 18, done: false },  // Jedeme jedeme
      { day: 19, done: true },  // Děláme sněhuláka
      { day: 20, done: false },  // Kytička jen pro tebe
      { day: 21, done: true },  // Nejdelší noc v roce
      { day: 22, done: false },  // Dopis
      { day: 25, done: false },  // Bruslení
      { day: 26, done: false },  // Masáž masáží
      { day: 29, done: false },  // Náš rok
      { day: 30, done: false },  // Plán na příští rok
      { day: 31, done: false }   // Silvestr
    ]
  },

  // Kliknutí na okénko, které ještě nejde otevřít: jedna z vět + kdy se otevře
  notYet: ["Ještě ne 😜", "Nekoukej dopředu 🙈", "Trpělivost holčičko 😘", "Hezký pokus 😏", "Tohle okénko je zamčené 🔒", "Nebuď zvědavá 🙂‍↔️"],
  opensTomorrow: "Otevře se zítra.",
  opensIn: "Otevře se za {n} {dní}.",
  dayWords: ["den", "dny", "dní"],         // 1 den, 2–4 dny, 5+ dní

  /* ===== Zlaté prasátko =====
     Skáče po stránce, schovává se za okénka, kupony a stromeček a zase vykukuje.
     enabled: true = zapnuto, false = vypnuto. pause = přibližná pauza mezi výstupy v sekundách (víc = vzácnější). */
  pig: { enabled: true, pause: 2 },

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
