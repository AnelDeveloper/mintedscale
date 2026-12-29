/**
 * English copy. This file defines the shape every other language must match:
 * `Dictionary` is derived from it, so a missing key in a translation is a
 * build error rather than a blank spot on the page.
 *
 * HOUSE RULE: nothing here claims a result that has not happened.
 */
export const en = {
  locale: "en",
  htmlLang: "en",

  seo: {
    title: "MintedScale: video, websites, apps and AI for your business",
    description:
      "You run the business, we do the rest: video editing and social profiles, websites, apps, custom software and AI. Book a call.",
    ogAlt: "MintedScale. You run the business. We do the rest.",
    slogan: "You run the business. We do the rest.",
  },

  skipToContent: "Skip to content",
  nav: {
    cta: "Book a call",
    ctaShort: "Book",
    theme: "Switch theme",
    otherLanguage: "Bosanski",
  },

  hero: {
    headline: "You run the business. We do the rest.",
    rows: [
      { title: "Get seen", detail: "video editing + running your profiles" },
      { title: "Get online", detail: "website + app" },
      { title: "Work faster", detail: "custom software + AI" },
    ],
  },

  how: {
    title: "How we do it",
    video: {
      title: "From footage to post",
      label: "Teaser for Joker Akademija",
      steps: [
        { title: "You film, or we film you", text: "Either way works." },
        { title: "We edit", text: "Cuts, captions, colour and music." },
        { title: "We post", text: "A teaser for Joker Akademija." },
      ],
      tags: { cut: "Cut", detail: "Details", motion: "Animation", text: "Text" },
    },
    app: {
      title: "From sketch to app",
      label: "A walk through the Joker Akademija app",
      steps: [
        { title: "Sketch", text: "We agree what goes where." },
        { title: "Design", text: "You see it before we build it." },
        { title: "Live", text: "Joker Akademija, on web and phone." },
      ],
      sketchTags: ["Heading", "Fields", "Button", "Language"],
      tags: { login: "Sign in", academy: "Academy", program: "Program", shop: "Shop" },
    },
    chat: {
      title: "From message to booking",
      steps: [
        { title: "A customer writes", text: "Even when you are off." },
        { title: "AI answers", text: "It knows your services and times." },
        { title: "The booking is in", text: "You just show up." },
      ],
      note: "Example conversation.",
      messages: [
        "Do you have anything on Friday?",
        "Yes, at 10:00 and at 14:00. Which suits you?",
        "10 works.",
        "Booked. See you on Friday!",
      ],
      day: "Friday",
      booked: "Booked",
    },
  },

  /** From the @mintedscale Instagram dashboard, last 30 days, read on 29 December 2026. */
  results: {
    title: "971,581 views in 30 days",
    lead: "On our own Instagram. 99.6% came from people who do not follow us.",
    note: "Instagram dashboard, 29 December 2026. Results differ from profile to profile.",
    alt: "Instagram dashboard: 971,581 views, 99.6% from non-followers, 98.2% from reels, 70,298 viewers.",
  },

  process: {
    title: "How we work together",
    steps: [
      { title: "Call", text: "You tell us what you need." },
      { title: "Offer", text: "You get a plan and a price." },
      { title: "Build", text: "You follow along and comment." },
      { title: "Launch", text: "Only once you approve." },
      { title: "Upkeep", text: "We stay with you." },
    ],
  },

  clients: {
    title: "Who trusts us",
    openApp: "Open the app",
    built: {
      accelit: "Platform, app and ticketing",
      puzzlit: "Platform and app",
      tdt: "Platform and app",
      nwar: "Platform and app",
    },
  },

  roles: {
    title: "Who does what",
    you: "You",
    say: "Say what you want",
    approve: "Approve",
    we: "Us",
    jobs: {
      film: "Film",
      edit: "Edit",
      publish: "Post",
      profiles: "Run profiles",
      website: "Website",
      app: "App",
      software: "Custom software",
      ai: "AI answers and books",
      care: "Maintain",
    },
  },

  contact: {
    title: "What do you need?",
    roles: { anel: "CEO", aldin: "Marketing Lead and Sales" },
    crew: { design: "Design", research: "Research", testing: "Testing" },
    crewTitle: "The team behind us",
  },

  /** The booking form. Every string a visitor can hit, including errors. */
  console: {
    tablistLabel: "How to reach us",
    callTab: "Book a call",
    callNote: "45 minutes",
    messageTab: "Send a message",
    messageNote: "We reply within two days",
    stepDay: "Choose a day",
    stepTime: "Choose a time",
    stepAbout: "Tell us what you need",
    loadingSlots: "Loading the calendar…",
    slotsError: "The calendar is unavailable.",
    tryAgain: "Try again",
    orMessage: "or send a message instead.",
    noSlots: "No open times right now. Send a message and we will make room.",
    pickDayFirst: "Pick a day first.",
    provisional: "We confirm the time by email.",
    minutes: "min",
    privacy: "We use your details only to reply to you.",
    submitCall: "Book a call",
    submitMessage: "Send message",
    sending: "Sending…",
    preferGoogle: "Prefer Google?",
    openAppointments: "Open our appointment page",
    optional: "optional",
    fields: {
      services: "What do you need?",
      name: "Your name",
      email: "Email",
      business: "Company or profile link",
      idea: "In a few words",
      ideaPlaceholder: "What you do and what you would like us to take on.",
    },
    services: {
      video: "Video and profiles",
      website: "Website",
      app: "App",
      software: "Software and AI",
    },
    done: {
      thanksCall: "Your call is booked.",
      thanksMessage: "Thank you. We will be in touch soon.",
      yourCall: "Time",
      joining: "Joining link",
      sentToEmail: "We will send it by email before the call",
      reference: "Reference",
    },
    errors: {
      generic: "Something went wrong. Try again.",
      unreachable: "The connection failed. Email us at {email}.",
      checkFields: "Check the highlighted fields.",
      slotTaken: "That time has just been taken. Pick another.",
      slotGone: "No longer available.",
      tooMany: "Too many attempts. Try again shortly.",
      sendFailed: "That did not send. Email us at {email}.",
      services: "Choose at least one.",
      name: "Enter your name.",
      nameLong: "That name is too long.",
      emailMissing: "Enter an email address.",
      emailInvalid: "That email address does not look right.",
      emailLong: "That email address is too long.",
      businessLong: "Keep it under 200 characters.",
      idea: "Tell us a little more, at least a sentence.",
      ideaLong: "Keep it under 2,000 characters.",
      slotMissing: "Choose a time for your call.",
      slotInvalid: "That time is not valid.",
      slotPast: "That time has already passed.",
    },
  },

  /** The confirmation email to whoever filled in the form. */
  receipt: {
    callSubject: "Your call with MintedScale ({ref})",
    messageSubject: "We have your message ({ref})",
    callTitle: "Your call is booked",
    messageTitle: "We have your message",
    callBody:
      "We will send the joining details before we talk. If anything changes, reply to this email and we will move it.",
    messageBody: "Thank you. You can expect a reply within two business days.",
    reference: "Reference",
    time: "Time",
    minutes: "minutes",
    join: "Join",
    contact: "Contact",
  },
};

export type Locale = "en" | "bs";
export type Dictionary = typeof en;
