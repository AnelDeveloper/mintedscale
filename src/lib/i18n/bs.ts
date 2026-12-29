import type { Dictionary } from "./en";

/** Bosnian, ijekavica. Also what Croatian and Serbian visitors see. */
export const bs: Dictionary = {
  locale: "bs",
  htmlLang: "bs",

  seo: {
    title: "MintedScale: video, website, aplikacije i AI za tvoj posao",
    description:
      "Ti vodi posao, mi sve ostalo: video montaža i vođenje profila, website, aplikacije, softver po mjeri i AI. Zakaži razgovor.",
    ogAlt: "MintedScale. Ti vodi posao. Mi sve ostalo.",
    slogan: "Ti vodi posao. Mi sve ostalo.",
  },

  skipToContent: "Preskoči na sadržaj",
  nav: {
    cta: "Zakaži razgovor",
    ctaShort: "Zakaži",
    theme: "Promijeni temu",
    otherLanguage: "English",
  },

  hero: {
    headline: "Ti vodi posao. Mi sve ostalo.",
    rows: [
      { title: "Budi viđen", detail: "video montaža + vođenje profila" },
      { title: "Budi online", detail: "website + aplikacija" },
      { title: "Radi brže", detail: "softver po mjeri + AI" },
    ],
  },

  how: {
    title: "Kako to radimo",
    video: {
      title: "Od snimka do objave",
      label: "Teaser za Joker Akademiju",
      steps: [
        { title: "Ti snimiš, ili te snimimo mi", text: "Svejedno je." },
        { title: "Montiramo", text: "Rez, natpisi, boja i muzika." },
        { title: "Objavimo", text: "Teaser za Joker Akademiju." },
      ],
      tags: { cut: "Rez", detail: "Detalji", motion: "Animacije", text: "Tekst" },
    },
    app: {
      title: "Od skice do aplikacije",
      label: "Prolazak kroz aplikaciju Joker Akademija",
      steps: [
        { title: "Skica", text: "Dogovorimo šta gdje stoji." },
        { title: "Dizajn", text: "Vidiš izgled prije izrade." },
        { title: "Uživo", text: "Joker Akademija, na webu i telefonu." },
      ],
      sketchTags: ["Naslov", "Polja", "Dugme", "Jezik"],
      tags: { login: "Prijava", academy: "Akademija", program: "Program", shop: "Shop" },
    },
    chat: {
      title: "Od poruke do termina",
      steps: [
        { title: "Kupac piše", text: "I kad ti ne radiš." },
        { title: "AI odgovori", text: "Zna tvoje usluge i termine." },
        { title: "Termin je upisan", text: "Ti samo dođeš." },
      ],
      note: "Primjer razgovora.",
      messages: [
        "Imate li termin u petak?",
        "Imamo u 10:00 i u 14:00. Šta ti odgovara?",
        "Može u 10.",
        "Upisano. Vidimo se u petak!",
      ],
      day: "Petak",
      booked: "Upisano",
    },
  },

  results: {
    title: "971.581 pregled za 30 dana",
    lead: "Na našem Instagramu. 99,6% je od ljudi koji nas ne prate.",
    note: "Instagram panel, 29. decembar 2026. Rezultati se razlikuju od profila do profila.",
    alt: "Instagram panel: 971.581 pregled, 99,6% od ljudi koji ne prate profil, 98,2% kroz reels, 70.298 gledalaca.",
  },

  process: {
    title: "Kako izgleda saradnja",
    steps: [
      { title: "Razgovor", text: "Kažeš šta ti treba." },
      { title: "Ponuda", text: "Dobiješ plan i cijenu." },
      { title: "Izrada", text: "Pratiš i komentarišeš." },
      { title: "Objava", text: "Tek kad ti odobriš." },
      { title: "Održavanje", text: "Ostajemo uz tebe." },
    ],
  },

  clients: {
    title: "Ko nam vjeruje",
    openApp: "Otvori aplikaciju",
    built: {
      accelit: "Platforma, aplikacija i ticketing",
      puzzlit: "Platforma i aplikacija",
      tdt: "Platforma i aplikacija",
      nwar: "Platforma i aplikacija",
    },
  },

  roles: {
    title: "Ko šta radi",
    you: "Ti",
    say: "Kažeš šta želiš",
    approve: "Odobriš",
    we: "Mi",
    jobs: {
      film: "Snimamo",
      edit: "Montiramo",
      publish: "Objavljujemo",
      profiles: "Vodimo profile",
      website: "Website",
      app: "Aplikacija",
      software: "Softver po mjeri",
      ai: "AI odgovara i zakazuje",
      care: "Održavamo",
    },
  },

  contact: {
    title: "Šta ti treba?",
    roles: { anel: "CEO", aldin: "Marketing Lead i Sales" },
    crew: { design: "Dizajn", research: "Istraživanje", testing: "Testiranje" },
    crewTitle: "Tim iza nas",
  },

  console: {
    tablistLabel: "Kako do nas",
    callTab: "Zakaži razgovor",
    callNote: "45 minuta",
    messageTab: "Pošalji poruku",
    messageNote: "Odgovaramo u roku od dva dana",
    stepDay: "Izaberi dan",
    stepTime: "Izaberi vrijeme",
    stepAbout: "Reci nam šta ti treba",
    loadingSlots: "Učitavamo kalendar…",
    slotsError: "Kalendar trenutno nije dostupan.",
    tryAgain: "Pokušaj ponovo",
    orMessage: "ili nam pošalji poruku.",
    noSlots: "Trenutno nema slobodnih termina. Pošalji poruku pa ćemo naći vrijeme.",
    pickDayFirst: "Prvo izaberi dan.",
    provisional: "Termin potvrđujemo mailom.",
    minutes: "min",
    privacy: "Tvoje podatke koristimo samo da ti odgovorimo.",
    submitCall: "Zakaži razgovor",
    submitMessage: "Pošalji poruku",
    sending: "Šaljemo…",
    preferGoogle: "Više voliš Google?",
    openAppointments: "Otvori našu stranicu za zakazivanje",
    optional: "nije obavezno",
    fields: {
      services: "Šta ti treba?",
      name: "Ime",
      email: "Email",
      business: "Firma ili link profila",
      idea: "Ukratko",
      ideaPlaceholder: "Čime se baviš i šta želiš da preuzmemo.",
    },
    services: {
      video: "Video i profili",
      website: "Website",
      app: "Aplikacija",
      software: "Softver i AI",
    },
    done: {
      thanksCall: "Razgovor je zakazan.",
      thanksMessage: "Hvala. Javljamo se uskoro.",
      yourCall: "Termin",
      joining: "Link za poziv",
      sentToEmail: "Šaljemo ga mailom prije razgovora",
      reference: "Broj upita",
    },
    errors: {
      generic: "Nešto je pošlo po zlu. Pokušaj ponovo.",
      unreachable: "Veza nije uspjela. Piši nam na {email}.",
      checkFields: "Provjeri označena polja.",
      slotTaken: "Taj termin je upravo zauzet. Izaberi drugi.",
      slotGone: "Više nije dostupno.",
      tooMany: "Previše pokušaja. Pokušaj ponovo malo kasnije.",
      sendFailed: "Nije poslano. Piši nam na {email}.",
      services: "Izaberi barem jedno.",
      name: "Upiši ime.",
      nameLong: "To ime je predugo.",
      emailMissing: "Upiši email adresu.",
      emailInvalid: "Ta email adresa ne izgleda ispravno.",
      emailLong: "Ta email adresa je preduga.",
      businessLong: "Skrati na ispod 200 znakova.",
      idea: "Reci nam malo više, barem jednu rečenicu.",
      ideaLong: "Skrati na ispod 2.000 znakova.",
      slotMissing: "Izaberi vrijeme za razgovor.",
      slotInvalid: "To vrijeme nije ispravno.",
      slotPast: "To vrijeme je već prošlo.",
    },
  },

  receipt: {
    callSubject: "Tvoj razgovor s MintedScale ({ref})",
    messageSubject: "Primili smo tvoju poruku ({ref})",
    callTitle: "Razgovor je zakazan",
    messageTitle: "Primili smo tvoju poruku",
    callBody:
      "Podatke za poziv šaljemo prije razgovora. Ako se nešto promijeni, odgovori na ovaj mail pa ćemo pomjeriti termin.",
    messageBody: "Hvala. Odgovor možeš očekivati u roku od dva radna dana.",
    reference: "Broj upita",
    time: "Termin",
    minutes: "minuta",
    join: "Link za poziv",
    contact: "Kontakt",
  },
};
