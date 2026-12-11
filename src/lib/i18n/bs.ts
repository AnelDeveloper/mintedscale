import type { Dictionary } from "./en";

/**
 * Bosnian. Typed against the English dictionary, so a forgotten key fails the
 * build instead of leaving a blank on the page.
 *
 * Terminology kept consistent: kreator, brend, publika, pratioci, podjela
 * prihoda, lansiranje. Bosnian forms — sedmica not tjedan, hiljada not
 * tisuća, zavisi not ovisi, niko not nitko, bijela tehnika not kućanski.
 *
 * Watch for calques. "Isporučiti softver" is logistics language for shipping
 * goods; software gets napraviti or razviti. "Trgovinski proizvod" is
 * merchandise, not commerce software. And translating "unglamorous" as
 * "neefektan" says inefficient, which is close to the opposite.
 */
export const bs: Dictionary = {
  locale: "bs",
  htmlLang: "bs",
  label: "BHS",

  site: {
    role: "Rast i izgradnja za kreatore",
    tagline: "Pretvaram kreatore u brendove.",
    description:
      "MintedScale pretvara publiku kreatora u brendove, proizvode i biznise. Strategija, proizvod i tehnologija od jednog čovjeka — uz podjelu prihoda, tako da unaprijed ne plaćaš ništa.",
  },

  seo: {
    title: "MintedScale — Brend i proizvodi za kreatore i influencere",
    description:
      "Pretvaram publiku kreatora i influencera u brendove, proizvode i aplikacije — strategija, razvoj i lansiranje uz podjelu prihoda. Unaprijed ne plaćaš ništa.",
    ogAlt: "MintedScale — tvoja publika je više od pratilaca. Brendovi za kreatore uz podjelu prihoda.",
    film: {
      name: "Kako sve funkcioniše — MintedScale",
      description:
        "Anel Kujović, osnivač MintedScale-a, objašnjava kako publika kreatora postaje brend i biznis: strategija, proizvod i lansiranje, uz podjelu prihoda.",
    },
  },

  nav: ["Rad", "Izgradnja", "AI sistem", "Kalkulator", "Koncepti"],
  applyCta: "Prijavi se",
  langLabel: "Jezik",
  menuOpen: "Otvori meni",
  menuClose: "Zatvori meni",
  skipToContent: "Preskoči na sadržaj",

  hero: {
    headline: ["Tvoja publika je", "više od pratilaca."],
    sub: "Pretvaram pažnju u brendove, proizvode i biznise — gradi ih i lansira jedan čovjek, uz podjelu prihoda. Unaprijed ne plaćaš ništa.",
    primaryCta: "Izgradi moj brend",
    secondaryCta: "Vidi kako radi",
    videoLabel: "Kako sve funkcioniše",
    videoNote: "",
    bar: [
      { value: "€0", label: "Unaprijed" },
      { value: "Podjela", label: "Zarađujem kad ti zaradiš" },
      { value: "8+ god", label: "Pravljenja proizvoda" },
    ],
    earnings: {
      lead: "Koliko kreator sa 250K zaradi na lansiranju",
      inputs: "250.000 pratilaca · 3% stopa angažmana · proizvod od €125",
      cta: "Izračunaj za sebe",
    },
    pill: {
      lead: "Radio sam za",
      companies: "kompanije",
      tail: "8+ godina iskustva",
    },
    creatorsPill: { lead: "Aplikacije za", creators: "kreatora" },
  },

  work: {
    eyebrow: "Dosadašnji rad",
    index: "01",
    headline: ["Pravljeno za", "prave kompanije."],
    body: "Osam godina platformi, aplikacija, web prodavnica i sistema koji ih drže u pogonu. Brendovi za kreatore su novo poglavlje — svaku kompaniju ispod možeš provjeriti.",
    selectLabel: "Izaberi projekat",
    visitLabel: "Otvori sajt",
    sectorLabel: "Sektor",
    placeLabel: "Sjedište",
    doesLabel: "Čime se bave",
    builtLabel: "Šta sam napravio",
    builtPending:
      "Opis projekta slijedi — kompanija je stvarna, tekst još nije napisan.",
    items: [
      {
        sector: "Poslovne IT usluge",
        place: "Melbourne, Australija",
        does: "Održavanje IT infrastrukture, sigurnost i podrška za mala i srednja preduzeća.",
        built: [
          "Web platforma i mobilna aplikacija",
          "Sistem za IT tikete",
          "Cybersecurity",
        ],
      },
      {
        sector: "Softverski proizvod",
        place: "Australija",
        does: "Kompanija koja razvija vlastitu aplikaciju.",
        built: [
          "Web platforma i mobilna aplikacija",
          "Njihov vlastiti proizvod",
        ],
      },
      {
        sector: "Obuka i licenciranje",
        place: "Viktorija, Australija",
        does: "Registrovana obrazovna ustanova za licence za teška vozila, viljuškare i građevinske mašine, na šest lokacija.",
        built: [
          "Web platforma i mobilna aplikacija",
          "Licenciranje za teška vozila i mašine",
        ],
      },
      {
        sector: "Servis na terenu",
        place: "Cijela Australija",
        does: "Servis bijele tehnike za domove i firme, online zakazivanje i izlasci na teren širom zemlje.",
        built: [
          "Web platforma i mobilna aplikacija",
          "Za servis na terenu širom zemlje",
        ],
      },
    ],
  },

  studio: {
    stats: [
      {
        value: "8+",
        label: "Godina pravljenja proizvoda",
        note: "Softver i online prodaja",
      },
      {
        value: "€0",
        label: "Za početak",
        note: "Ništa se ne plaća unaprijed",
      },
      {
        value: "Podjela",
        label: "Zarađujem kad ti zaradiš",
        note: "Nema rezultata, nema naknade",
      },
      {
        value: "4",
        label: "Dimenzije, jedan čovjek",
        note: "Brend · Proizvod · Rast · Tehnologija",
      },
    ],
    clientsLabel: "Dosadašnji rad na proizvodima",
    clientsCaveat:
      "Softver i sistemi za prodaju koje sam napravio za ove kompanije. Brendovi kreatora su novo poglavlje — ti rezultati dolaze ovdje kada se dogode, ne prije.",
    followLabel: "Prati kako razvijam",
  },

  diagnosis: {
    eyebrow: "Problem",
    index: "02",
    headline: ["Kreatori imaju pažnju.", "Rijetki grade brend."],
    body: "Milioni kreatora svaki dan grade publiku. Skoro ništa od te pažnje ne postane nešto njihovo. Pratioce samo iznajmljuješ — čim prestaneš objavljivati, prestaje i zarada. Brend je imovina. Ima vrijednost i zarađuje i kad spavaš, i može se prodati.",
    costLabel: "Cijena",
    faults: [
      {
        code: "01",
        title: "Ne postoji jasna strategija brenda",
        body: "Publika zna tebe, ali ne i za šta se zalažeš. Bez stava svaka saradnja izgleda isto i nijedna se ne naslanja na prethodnu.",
        state: "Nedefinisano",
        loss: "Cijenu određuje sponzor",
      },
      {
        code: "02",
        title: "Nema sistema proizvoda",
        body: "Jedno lansiranje, pa tišina. Nema kataloga, nema cjenovnih nivoa, nema lanca nabavke — pa prihod zavisi od toga hoćeš li objaviti i sutra.",
        state: "Neizgrađeno",
        loss: "€0 između objava",
      },
      {
        code: "03",
        title: "Nema održivog poslovnog modela",
        body: "Prihod je zamjena tvojih sati za sponzorske ugovore. Ništa ne radi bez tebe u kadru, tvoj kalendar je granica.",
        state: "Nije tvoje",
        loss: "Granica = tvoje vrijeme",
      },
    ],
  },

  method: {
    eyebrow: "Rast i izgradnja",
    index: "03",
    headline: ["Od kreatora", "do brenda."],
    body: "Niz koraka, odrađen po redu. Svaki korak proizvede nešto što je tvoje prije nego počne sljedeći.",
    cta: "Počni graditi svoj brend",
    steps: [
      {
        n: "01",
        title: "Analiza",
        body: "Nauči da razumiješ svoju publiku, identitet i prilike.",
        detail:
          "Sistem analizira tvoju publiku: ko su, šta već kupuju, gdje je potražnja dovoljno jaka da se na nju može postaviti cijena. Rezultat je teza o pozicioniranju, a ne kolaž slika.",
        output: "Teza o publici · Mapa prilika",
        time: "Sedmica 1–2",
      },
      {
        n: "02",
        title: "Građenje",
        body: "Kreiraj identitet, pozicioniranje i strategiju svog brenda.",
        detail:
          "Ime, uticaj, tonalitet i priča zbog kojih cijena ima smisla. Pravljeno tako da preživi i kad tvoje lice nije u kadru.",
        output: "Sistem identiteta · Knjiga brenda",
        time: "Sedmica 3–6",
      },
      {
        n: "03",
        title: "Plasiranje",
        body: "Razvijam proizvode, ponude i digitalnu imovinu.",
        detail:
          "Proizvod, cijene, pakovanje, prodavnica i samo plasiranje — usklađeno uz tvoj kalendar objava, da se pažnja fokusira na nešto što se može kupiti.",
        output: "Linija proizvoda · Prodavnica · Plan plasmana",
        time: "Sedmica 7–12",
      },
      {
        n: "04",
        title: "Rast",
        body: "Pretvaram tvoj brend u pravi biznis.",
        detail:
          "Zadržavanje kupaca, marža, procesi i sistemi koji kompaniji omogućavaju da raste brže od tvog rasporeda objavljivanja.",
        output: "Operativni model · Sistemi rasta",
        time: "Mjesec 4+",
      },
    ],
  },

  engine: {
    eyebrow: "Vlastiti razvoj",
    index: "04",
    headline: ["Izgradio sam vlastiti", "AI sistem za monetizaciju."],
    body: "Većina studija nagađa šta će tvoja publika kupiti, pa ti naplati nagađanje. Ja sam napravio softver koji prvo pročita publiku — pa se proizvod bira po dokazima, a ne po ukusu.",
    serif: "Nagađanje je ono što košta. Ono je uklonjeno.",
    videoLabel: "Unutar sistema",
    asideBody:
      "Svaka saradnja počinje analizom iz sistema. Rezultat vidiš prije nego se obavežeš.",
    asideCta: "Analiziraj moju publiku",
    videoNote:
      "Snimak stvarnog proizvoda. Prikazani kreator je primjer, nije partner.",
    appCaption: "Rezultat analize",
    appNote: "Projekcija na osnovu tvojih brojki — nije zarađen prihod.",
    enlarge: "Otvori u punoj veličini",
    close: "Zatvori",
    moreAgents: "Pet od dvadeset osam. Ostali rade unutar aplikacije.",
    shotsLabel: "Unutar proizvoda",
    shots: [
      "Pregled — nadzorna ploča kreatora, s očekivanim prihodom kao rasponom i stepenom pouzdanosti",
      "Plan — devedeset dana kroz iste četiri faze koje ova stranica opisuje",
      "Agenti — dvadeset osam njih, grupisanih po fazama, svaki daje po jedan rezultat",
      "Views Tracker — rezultati analize jednog agenta",
    ],
    producesLabel: "Rezultat",
    modules: [
      {
        code: "01",
        title: "Brand Analyzer",
        tag: "Optimizacija brenda",
        body: "Čita tvoj profil, komentare i ono na šta tvoja publika već reaguje, pa ocjenjuje gdje je pozicioniranje slabo.",
        metric: "Izvještaj o pozicioniranju",
      },
      {
        code: "02",
        title: "Content Strategist",
        tag: "Sadržaj koji prodaje",
        body: "Povezuje šta objavljuješ sa onim što se prodaje, da ti kalendar objava i prodavnica prestanu raditi jedno protiv drugog.",
        metric: "Plan sadržaja",
      },
      {
        code: "03",
        title: "Audience Growth",
        tag: "Brži rast publike",
        body: "Pronalazi gdje se stvarno nalazi angažovani dio tvoje publike i šta privlači još takvih.",
        metric: "Plan rasta",
      },
      {
        code: "04",
        title: "Deal Finder",
        tag: "Pronalazak saradnji",
        body: "Izdvaja brendove čiji se kupci podudaraju sa tvojom publikom i koliko plaćaju kreatorima tvoje veličine.",
        metric: "Lista saradnji",
      },
      {
        code: "05",
        title: "Income Optimizer",
        tag: "Veći prihod",
        body: "Modelira tvoje nivoe cijena i redoslijed plasmana, pa projektuje kako izgleda cijela godina.",
        metric: "Model prihoda",
      },
    ],
  },

  calculator: {
    eyebrow: "Kalkulator prihoda",
    index: "05",
    headline: ["Koliko tvoja publika", "zaista vrijedi?"],
    body: "Pomjeri klizače. Računica je prikazana u cijelosti — nema 'crne kutije' i nema 'praznih' obećanja.",
    audienceLabel: "Tvoja publika",
    followersLabel: "Pratioci",
    engagementLabel: "Stopa angažmana",
    engagementHint:
      "Koliki dio tvojih pratilaca zaista lajkuje, komentariše ili gleda — nije tvoj udio u prihodu",
    priceLabel: "Cijena proizvoda",
    leversLabel: "Šta pomjera ovu cifru",
    projectedLabel: "Projekcija prvog plasmana",
    yearLabel: "Potencijal za 12 mjeseci",
    engagedRow: "Angažovana publika",
    conversionRow: "Konverzija plasmana",
    conversionValue: "angažovanih",
    buyersRow: "Očekivani kupci",
    priceRow: "Cijena po prodaji",
    cta: "Želim ovaj prihod",
    levers: [
      "Koliko ponuda odgovara onome što tvoja publika već kupuje",
      "Imaš li vlastitu listu e-pošte ili samo iznajmljuješ platformu",
      "Nivoi cijena — ulazni proizvod podiže glavni",
      "Raspored plasmana uz tvoj kalendar objava",
    ],
    disclaimer:
      "Model, a ne obećanje. Primjenjuje stopu konverzije plasmana na tvoju angažovanu publiku — tvoja niša, ponuda i kvalitet liste pomjeraju je u oba smjera. Računicu prikazujem da je možeš provjeriti i osporiti.",
  },

  concepts: {
    eyebrow: "Koncepti",
    index: "06",
    headline: ["Prvo na papiru,", "pa tek onda uživo."],
    body: "Tri kreatora s kojima bih rado radio i tačno ono što bih za svakog napravio. Ovo su planovi, a ne bivši klijenti — pročitaj ih da procijeniš razmišljanje, jer razmišljanje je ono što unajmljuješ.",
    disclaimer:
      "Koncepti. Kreatori su ilustrativnog karaktera, metodologija je stvarna. Brojke su projekcije iz modela u mom kalkulatoru, a ne rezultati — MintedScale tek očekuje prve partnere.",
    cta: "Zatraži svoj koncept",
    conceptWord: "Koncept",
    beforeLabel: "Gdje su sada",
    afterLabel: "Šta bih izgradio",
    projectedLabel: "Projekcija prvog plasmana",
    audienceRow: "Publika",
    engagedRow: "Angažovani",
    buyersRow: "Kupci",
    priceRow: "Cijena",
    ladderLabel: "Nivoi cijena",
    modelLabel: "Poslovni model",
    horizonLabel: "Rok izgradnje",
    items: [
      {
        handle: "Fitnes kreator",
        field: "Trening i oporavak",
        beforeSummary:
          "Četiri godine svakodnevnog sadržaja o treningu. Prihod od pojedinačnih sponzorskih ugovora, dogovorenih preko poruka, s cijenom određenom napamet.",
        beforePoints: [
          "Nema vlastitog proizvoda",
          "Cijenu određuje sponzor",
          "Bez prihoda između objava",
        ],
        line: "Oporavak i hidratacija",
        afterSummary:
          "Brend za oporavak s vlastitim stavom, direktna prodaja, uz pretplatu koja se naplaćuje bez obzira da li ona objavljuje ili ne.",
        deliverables: [
          "Identitet i pakovanje",
          "Vlastita prodavnica na Shopifyju",
          "Linija od 9 proizvoda",
          "Pretplata i zadržavanje kupaca",
        ],
        ladderTiers: ["Ulazni", "Glavni", "Paket"],
        model: "Pretplata direktno kupcu · Veleprodaja",
        horizon: "11 mjeseci do pune linije proizvoda",
      },
      {
        handle: "Kreator u finansijama",
        field: "Lične finansije",
        beforeSummary:
          "Objašnjava novac milionu ljudi. Zarađuje preko partnerskih linkova ka proizvodima koje nije napravio niti ih kontroliše.",
        beforePoints: [
          "Publika mu vjeruje, a kupuje negdje drugo",
          "Ne može diktirati cijenu",
          "Prihod zavisi od platforme",
        ],
        line: "Finansijska edukacija",
        afterSummary:
          "Škola s programom, kalendarom predavanja i softverom — naplaćena kao edukacija, a ne kao klik na partnerski link.",
        deliverables: [
          "Nastavni program i struktura kalendara",
          "Web aplikacija — praćenje i lekcije",
          "Program certifikacije",
          "Licenciranje kompanijama",
        ],
        ladderTiers: ["Ulazni", "Generacija", "Licenca"],
        model: "Školarina po generaciji polaznika · Pretplata na softver",
        horizon: "14 mjeseci do licenciranja",
      },
      {
        handle: "Kreator u dizajnu",
        field: "Enterijeri i dizajn",
        beforeSummary:
          "Dugi videi o enterijerima s odanom publikom. Prihod je udio od reklama — puno pregleda, mala marža.",
        beforePoints: [
          "Prihod vezan za CPM",
          "Nema fizičkog proizvoda",
          "Ima ukus, ali ništa nije vezano uz njega",
        ],
        line: "Predmeti i rasvjeta",
        afterSummary:
          "Dizajnerska kuća koja pravi proizvode pod njenim imenom, uz licencne ugovore koji plaćaju i bez ijedne objave.",
        deliverables: [
          "Vlastiti identitet i pravac dizajna",
          "Prva kolekcija — 14 komada",
          "Proizvodnja i struktura licenciranja",
          "Kanal prodaje i izložbeni prostor",
        ],
        ladderTiers: ["Grafika", "Predmet", "Rasvjeta"],
        model: "Marža na proizvod · Licencne naknade",
        horizon: "16 mjeseci do prve kolekcije",
      },
    ],
  },

  films: {
    eyebrow: "Filmovi partnera",
    index: "07",
    headline: ["Jesi li ti", "sljedeći?"],
    body: "Partneri koji su već uživo: klikni karticu i otvori aplikaciju koju sam napravio za njih. Sljedeći kadar je rezervisan za tebe — ne izmišljen.",
    cta: "Budi prvi",
    slotLabel: "Jesi li ti sljedeći?",
    status: "Slobodno",
    frameWord: "Kadar",
    liveStatus: "Uživo",
    openApp: "Otvori aplikaciju",
  },

  team: {
    eyebrow: "Tim",
    index: "08",
    headline: ["S kim", "radiš."],
    body: "Dvojica za jednim stolom: jedan gradi proizvod, drugi ga dovodi do prave publike.",
    bridge: { lines: ["Jedan gradi.", "Drugi prodaje."], flow: ["Proizvod", "Publika"] },
    people: {
      anel: {
        role: "Osnivač · Proizvod i tehnologija",
        note: "Gradi brend, aplikaciju i shop. 8+ godina iskustva u izradi proizvoda.",
      },
      aldin: {
        role: "Prodaja i marketing",
        note: "Vodi marketing za sportiste i kreatore.",
      },
    },
  },

  faq: {
    eyebrow: "Pitanja",
    index: "09",
    headline: ["Prije nego se", "prijaviš."],
    items: [
      {
        q: "Koliko košta?",
        a: "Unaprijed ništa. Radim uz podjelu prihoda: ja gradim brend, proizvod i tehnologiju o svom trošku i uzimam dio onoga što zaradi. Ako ne zaradi ništa, ne zarađujem ni ja. Procenat zavisi od toga koliko toga gradimo, pa ga postavljamo zajedno na pozivu — i ide u pisani ugovor, vremenski ograničeno, prije nego bilo šta počne. Ne potpisuješ nikakav udio u svojoj firmi.",
      },
      {
        q: "Nov si u brendovima za kreatore. Zašto bih riskirao?",
        a: "Zbog načina na koji je postavljena cijena, finansijski rizik ne nosiš ti nego ja. Rad na proizvodima nije nov: osam godina platformi, aplikacija i prodavnica za kompanije poput Accelit IT, Puzzles IT, TDT Training i Nationwide Appliance Repairs. Novo je to što to primjenjujem na brendove kreatora, i radije ću to reći otvoreno nego izmisliti listu kreatora. Počni besplatnom analizom i procijeni rad prije nego se obavežeš na nešto.",
      },
      {
        q: "Kolika mi publika treba?",
        a: "Nema konkretnih brojeva, ali angažman je daleko važniji od broja pratilaca. Publika od 30 hiljada koja komentariše i kupuje vrijedi više od 500 hiljada koji samo prođu pored. Ako brojke još ne opravdavaju saradnju, reći ću ti to otvoreno umjesto da uzmem posao.",
      },
      {
        q: "Koliko traje dok nešto ne bude vidljivo?",
        a: "Prvi plan u roku od 48 sati od poziva. Digitalni proizvod je proces od 8 do 12 sedmica; fizički proizvod traje duže, jer zavisi od proizvodnje/dobavljača. Cijeli raspored dobiješ prije nego počnemo, a ne poslije.",
      },
      {
        q: "Već imam proizvod. Možeš li i dalje pomoći?",
        a: "Često je to i bolja polazna tačka. Analiziram šta postoji, popravljam pozicioniranje i cijene, pa oko toga gradim sistem umjesto da krećemo od nule.",
      },
      {
        q: "Ko je vlasnik brenda?",
        a: "Ti — ime, identitet, prodavnica, lista kupaca, sve je na tvoje ime od prvog dana. Podjela prihoda je udio u prihodu, a ne u vlasništvu brenda.",
      },
    ],
  },

  application: {
    eyebrow: "Prijava",
    index: "10",
    headline: ["Spremni da svoje ime", "pretvorite u brend?"],
    body: "Ako si kreator i želiš izgraditi nešto veće od sadržaja, hajde da razgovaramo. Bez plaćanja unaprijed — zarađujem kad ti zaradiš.",
    writeToUs: "Ili mi piši",
    terms: [
      "Ništa se ne plaća unaprijed — zarađujem kad ti zaradiš.",
      "Brend, proizvod i lista kupaca su tvoji.",
      "Svaku prijavu čitam ja, a ne robot.",
      "Odgovor očekuj u roku od dva radna dana.",
    ],
  },

  console: {
    header: "Privatne konsultacije",
    confidential: "Povjerljivo",
    tablistLabel: "Kako do mene",
    callTab: "Zakaži poziv",
    callNote: "45 minuta, sa mnom",
    messageTab: "Pošalji poruku",
    messageNote: "Odgovaram u roku od dva dana",
    stepDay: "Izaberi dan",
    stepTime: "Izaberi vrijeme",
    stepAbout: "Reci mi o sebi",
    loadingSlots: "Učitavanje mog kalendara",
    slotsError: "Kalendar nije dostupan.",
    tryAgain: "Pokušaj ponovo",
    orMessage: "ili mi radije pošalji poruku.",
    noSlots:
      "Trenutno nema slobodnih termina — pošalji poruku pa ću napraviti mjesta.",
    pickDayFirst: "Prvo izaberi dan.",
    provisional: "Termini su privremeni dok ih ne potvrdim.",
    minutes: "min",
    privacyCall: "Tvoji podaci dolaze direktno meni. Ništa se ne dijeli dalje.",
    privacyMessage: "Šalje se na {email}. Ništa se ne dijeli dalje.",
    submitCall: "Potvrdi moj poziv",
    submitMessage: "Pošalji prijavu",
    sending: "Šaljem",
    preferGoogle: "Više voliš Google?",
    openAppointments: "Otvori moju stranicu za zakazivanje",
    fields: {
      name: "Ime i prezime",
      namePlaceholder: "Lena Ruiz",
      email: "E-pošta",
      emailPlaceholder: "ti@email.com",
      platform: "Glavna platforma",
      select: "Izaberi",
      handle: "Korisničko ime",
      handlePlaceholder: "tvojeime",
      followers: "Pratioci",
      followersHint: "120000 ili 120k",
      followersPlaceholder: "412000",
      ideaCall: "Šta želiš izgraditi?",
      ideaMessage: "Poruka",
      ideaPlaceholder:
        "Šta radiš, ko te prati i kakav biznis želiš s druge strane toga.",
    },
    done: {
      received: "Prijava primljena",
      thanks: "Hvala. Javit ću ti se uskoro.",
      yourCall: "Tvoj poziv",
      joining: "Podaci za poziv",
      meetLink: "Google Meet link",
      sentToEmail: "Poslano na tvoju adresu e-pošte",
      quote: "Navedi {ref} ako mi trebaš pisati prije toga —",
    },
    errors: {
      generic: "Nešto je pošlo po zlu. Pokušaj ponovo.",
      unreachable: "Veza nije uspjela. Piši mi direktno na {email}.",
      checkFields: "Provjeri označena polja.",
      slotTaken: "Taj termin je trenutno zauzet. Izaberi drugi.",
      slotGone: "Više nije dostupno.",
      tooMany: "Previše pokušaja. Pokušaj ponovo za koji trenutak.",
      malformed: "Neispravan zahtjev.",
      sendFailed: "Nije poslano. Piši direktno na {email}.",
      name: "Upiši ime i prezime.",
      nameLong: "To ime je predugo.",
      emailMissing: "Upiši adresu e-pošte.",
      emailInvalid: "Ta adresa e-pošte ne izgleda ispravno.",
      emailLong: "Ta adresa e-pošte je predugačka.",
      platformMissing: "Izaberi platformu.",
      platformInvalid: "Izaberi platformu s liste.",
      handle: "Upiši korisničko ime.",
      handleLong: "To korisničko ime je predugo.",
      followers: "Upiši broj, npr. 120000 ili 120k.",
      followersUnreal: "Upiši realan broj pratilaca.",
      idea: "Reci mi malo više — barem jednu rečenicu.",
      ideaLong: "Skrati na ispod 2.000 znakova.",
      slotMissing: "Izaberi vrijeme za poziv.",
      slotInvalid: "To vrijeme nije ispravno.",
      slotPast: "To vrijeme je već prošlo.",
    },
    success: {
      call: "Tvoj termin je rezervisan.",
      message: "Hvala. Javit ću ti se uskoro.",
    },
  },

  finalCta: {
    eyebrow: "Sada primam partnere",
    headline: ["Tvoje ime može postati", "brend."],
    body: "Donesi publiku i apetit — ja donosim strategiju, proizvod, tehnologiju i plasman. Unaprijed se ne plaća ništa.",
    primary: "Počni graditi",
    secondary: "Piši mi",
  },

  footer: {
    studio: "Sekcije",
    contact: "Kontakt",
    apply: "Prijavi se",
  },

  video: { reserved: "Mjesto za video", play: "Pusti" },
};
