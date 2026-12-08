// The cookie policy, both locales, plus the table of what is actually
// set.
//
// Every row below was checked against the code rather than copied from a
// template:
//
// - NEXT_LOCALE is next-intl's. Its lifetime is stated as a session
//   because next-intl's default localeCookie config is only
//   { name, sameSite } and LocaleCookieConfig omits maxAge — so no
//   Max-Age is ever sent and the browser drops it on close. Stating
//   "1 year" here, which is the usual guess, would have been false.
// - teladev_consent is this site's own; see lib/consent.ts for the
//   six-month window and why it is a cookie rather than localStorage.
// - The two _ga entries are Google's, and they only ever exist after a
//   visitor has clicked accept.
//
// There is no fourth-party row because there is no fourth party: the
// fonts are self-hosted by next/font at build time, the map is a plain
// link, and there are no embeds.

import { CONSENT_COOKIE } from "@/lib/consent";
import type { CookieTables, LegalDocuments } from "@/data/legal/types";

export const cookieTables: CookieTables = {
  lt: {
    columns: {
      name: "Slapukas",
      purpose: "Kam jis",
      provider: "Kas jį nustato",
      lifetime: "Kiek galioja",
      category: "Kategorija",
    },
    rows: [
      {
        name: "NEXT_LOCALE",
        purpose: "Atsimena, kurią kalbą pasirinkote.",
        provider: "Ši svetainė",
        lifetime: "Iki naršyklės uždarymo",
        category: "Būtinas",
      },
      {
        name: CONSENT_COOKIE,
        purpose: "Atsimena jūsų pasirinkimą dėl slapukų, kad neklausčiau kaskart.",
        provider: "Ši svetainė",
        lifetime: "6 mėnesiai",
        category: "Būtinas",
      },
      {
        name: "_ga",
        purpose: "Atskiria lankytojus vieną nuo kito.",
        provider: "Google Analytics",
        lifetime: "2 metai",
        category: "Statistika — tik sutikus",
      },
      {
        name: "_ga_*",
        purpose: "Išlaiko Google Analytics 4 seansą.",
        provider: "Google Analytics",
        lifetime: "2 metai",
        category: "Statistika — tik sutikus",
      },
    ],
  },
  en: {
    columns: {
      name: "Cookie",
      purpose: "What it does",
      provider: "Set by",
      lifetime: "Lasts",
      category: "Category",
    },
    rows: [
      {
        name: "NEXT_LOCALE",
        purpose: "Remembers which language you chose.",
        provider: "This site",
        lifetime: "Until you close the browser",
        category: "Necessary",
      },
      {
        name: CONSENT_COOKIE,
        purpose: "Remembers your cookie choice so I do not ask again.",
        provider: "This site",
        lifetime: "6 months",
        category: "Necessary",
      },
      {
        name: "_ga",
        purpose: "Tells one visitor apart from another.",
        provider: "Google Analytics",
        lifetime: "2 years",
        category: "Statistics — only with consent",
      },
      {
        name: "_ga_*",
        purpose: "Holds the Google Analytics 4 session.",
        provider: "Google Analytics",
        lifetime: "2 years",
        category: "Statistics — only with consent",
      },
    ],
  },
};

export const cookiePolicy: LegalDocuments = {
  lt: {
    metaTitle: "Slapukų politika",
    metaDescription:
      "Kokius slapukus naudoja ši svetainė, kiek laiko jie galioja ir kaip bet kada pakeisti savo pasirinkimą.",
    heading: "Slapukų politika",
    intro:
      "Ši svetainė naudoja keturis slapukus. Du būtini, kad ji veiktų taip, kaip prašote. Du skirti statistikai, ir jie atsiranda tik jums sutikus.",
    updatedLabel: "Atnaujinta",
    sections: [
      {
        heading: "Kas yra slapukas",
        paragraphs: [
          "Slapukas — mažas tekstinis įrašas, kurį svetainė palieka jūsų naršyklėje. Jis leidžia atsiminti kai ką tarp puslapių: pavyzdžiui, kad pasirinkote lietuvių kalbą.",
        ],
      },
      {
        heading: "Būtini slapukai",
        paragraphs: [
          "Dviem slapukams sutikimo neprašau, nes be jų svetainė negalėtų padaryti to, ko patys paprašėte. Kalbos slapukas atsiranda tik tada, kai perjungiate kalbą. Sutikimo slapukas — tik tada, kai paspaudžiate vieną iš mygtukų; be jo klausimas kartotųsi kiekviename puslapyje, o tai reikštų, kad jūsų atsakymo neišgirdau.",
        ],
      },
      {
        heading: "Statistikos slapukai",
        paragraphs: [
          "Google Analytics 4 slapukai įrašomi tik jums paspaudus Sutinku. Kol to nepadarote, Google Analytics kodas į puslapį neįkeliamas — tad šių slapukų jūsų naršyklėje tiesiog nėra, o Google iš jūsų apsilankymo nieko negauna.",
          "Jei sutikimą atšaukiate, šie slapukai iš jūsų naršyklės ištrinami.",
        ],
      },
      {
        heading: "Slapukai, kuriuos naudoju",
        paragraphs: [],
        block: "cookieTable",
      },
      {
        heading: "Kaip pakeisti pasirinkimą",
        paragraphs: [
          "Pasirinkimą galite keisti bet kada ir tiek kartų, kiek norite — mygtuką rasite kiekvieno puslapio apačioje.",
        ],
        block: "consentSettings",
      },
      {
        heading: "Blokavimas naršyklėje",
        paragraphs: [
          "Slapukus taip pat galite blokuoti ar ištrinti savo naršyklės nustatymuose. Tai veikia visoms svetainėms, ne tik šiai, todėl kai kurios svetainės po to gali veikti ne taip, kaip įprasta. Šiai svetainei tai nepakenks: užblokavus visus slapukus, ji tiesiog pamirš pasirinktą kalbą.",
        ],
      },
      {
        heading: "Daugiau apie duomenis",
        paragraphs: [
          "Kas tiksliai renkama, kokiu teisiniu pagrindu, kam perduodama ir kokios yra jūsų teisės — aprašyta privatumo politikoje.",
        ],
        links: [{ label: "Privatumo politika", href: "/privacy" }],
      },
    ],
  },

  en: {
    metaTitle: "Cookie policy",
    metaDescription:
      "Which cookies this site uses, how long they last, and how to change your choice at any time.",
    heading: "Cookie policy",
    intro:
      "This site uses four cookies. Two are necessary for it to work the way you asked it to. Two are for statistics, and they only appear if you agree to them.",
    updatedLabel: "Last updated",
    sections: [
      {
        heading: "What a cookie is",
        paragraphs: [
          "A cookie is a small piece of text a site leaves in your browser. It lets the site remember something between pages — that you chose English, for instance.",
        ],
      },
      {
        heading: "Necessary cookies",
        paragraphs: [
          "Two cookies are set without asking, because without them the site could not do what you asked of it. The language cookie appears only when you switch language. The consent cookie appears only when you press one of the buttons; without it the question would repeat on every page, which would mean I had not heard your answer.",
        ],
      },
      {
        heading: "Statistics cookies",
        paragraphs: [
          "The Google Analytics 4 cookies are written only after you press Accept. Until then the Google Analytics code is not placed on the page at all — so these cookies are simply not in your browser, and Google receives nothing from your visit.",
          "If you withdraw consent, these cookies are deleted from your browser.",
        ],
      },
      {
        heading: "The cookies I use",
        paragraphs: [],
        block: "cookieTable",
      },
      {
        heading: "Changing your choice",
        paragraphs: [
          "You can change your choice at any time, as often as you like — the button is at the bottom of every page.",
        ],
        block: "consentSettings",
      },
      {
        heading: "Blocking cookies in your browser",
        paragraphs: [
          "You can also block or delete cookies in your browser's settings. That applies to every site, not just this one, so some sites may behave differently afterwards. It will not hurt this one: with all cookies blocked, it simply forgets which language you picked.",
        ],
      },
      {
        heading: "More about data",
        paragraphs: [
          "What exactly is collected, on what legal basis, who receives it and what rights you have is set out in the privacy policy.",
        ],
        links: [{ label: "Privacy policy", href: "/privacy" }],
      },
    ],
  },
};
