// The privacy policy, both locales.
//
// Written from what this codebase measurably does, not from a template:
// there is no contact form, no newsletter, no embedded map, no ad
// network, and the fonts are self-hosted at build time — so Google
// Analytics is the only external processor that appears here. A policy
// listing cookies and processors a site does not have is the common
// failure mode, and it is worse than useless: it describes a different
// site.
//
// First-person singular throughout, as PRODUCT.md requires of every
// surface. Nothing here claims a certification, an audit or a DPO,
// because none exists.

import { controller, supervisoryAuthority } from "@/data/legal/controller";
import type { LegalDocuments } from "@/data/legal/types";

const GOOGLE_PRIVACY_URL = "https://policies.google.com/privacy";

export const privacyPolicy: LegalDocuments = {
  lt: {
    metaTitle: "Privatumo politika",
    metaDescription:
      "Kaip tvarkau asmens duomenis teladev svetainėje: kokius duomenis renku, kokiu pagrindu, kam juos perduodu ir kokios yra jūsų teisės.",
    heading: "Privatumo politika",
    intro:
      "Šioje svetainėje renku kuo mažiau duomenų. Nėra registracijos, nėra užsakymo formos, nėra naujienlaiškio. Žemiau — tiksliai kas renkama, kodėl ir ką galite su tuo padaryti.",
    updatedLabel: "Atnaujinta",
    sections: [
      {
        heading: "Duomenų valdytojas",
        paragraphs: [
          `Duomenų valdytojas — ${controller.companyName}, įmonės kodas ${controller.companyCode}, ${controller.address.display}.`,
          "Tai mano įmonė: už visus šioje svetainėje tvarkomus asmens duomenis atsakau aš.",
          // Segments rather than one string: the address and the number
          // are the two things on this page a visitor might actually
          // want to act on, so they are real mailto: and tel: links.
          // Both come from data/contact.ts, so there is still exactly
          // one place where either value is written down.
          [
            "Bet kuriuo šioje politikoje aprašytu klausimu rašykite ",
            { label: controller.email.display, href: controller.email.href },
            " arba skambinkite ",
            { label: controller.phone.display, href: controller.phone.href },
            ".",
          ],
        ],
      },
      {
        heading: "Ką ši politika apima",
        paragraphs: [
          "Ši politika taikoma šiai svetainei. Ji neapima svetainių, į kurias čia yra nuorodų: paspaudę nuorodą į kliento svetainę ar į žemėlapį atsidursite kitoje svetainėje, kurioje galioja jos savininko taisyklės.",
        ],
      },
      {
        heading: "Svetainės statistika",
        paragraphs: [
          "Jei sutinkate, naudoju Google Analytics 4 — kad žinočiau, kiek žmonių apsilanko svetainėje, iš kur jie atėjo ir kurie puslapiai jiems aktualūs. Tai vienintelis išorinis įrankis šioje svetainėje.",
          "Teisinis pagrindas — jūsų sutikimas (BDAR 6 str. 1 d. a punktas). Kol sutikimo nėra, Google Analytics kodas į puslapį net neįkeliamas, todėl Google iš jūsų apsilankymo nieko negauna. Sutikimą galite atšaukti bet kada.",
          "Tvarkoma: apytikslė vieta (šalis, miestas), įrenginio ir naršyklės tipas, iš kur atėjote ir kuriuos puslapius atidarėte. Viso jūsų IP adreso Google Analytics 4 nesaugo.",
        ],
        links: [{ label: "Kokie slapukai naudojami", href: "/cookies" }],
      },
      {
        heading: "Kai man parašote arba paskambinate",
        paragraphs: [
          "Svetainėje nėra užklausos formos, todėl pats nieko apie jus nesurenku, kol nesusisiekiate. Jei parašote el. paštu arba paskambinate, gaunu tai, ką nurodote: vardą, el. pašto adresą ar telefono numerį ir savo žinutės turinį.",
          "Teisinis pagrindas — pasirengimas sudaryti sutartį jūsų prašymu arba mano teisėtas interesas atsakyti į užklausą (BDAR 6 str. 1 d. b ir f punktai). Šių duomenų nenaudoju reklamai ir niekam jų neperduodu.",
          "Susirašinėjimą saugau tol, kol jis reikalingas užklausai arba mūsų darbo santykiams, o paskui ištrinu.",
        ],
      },
      {
        heading: "Serverio įrašai",
        paragraphs: [
          "Svetainė veikia serveryje, kurį valdau pats. Serveris, kaip ir bet kuris kitas, fiksuoja techninius užklausų įrašus: IP adresą, laiką, užklausos adresą ir naršyklės tipą.",
          "Teisinis pagrindas — teisėtas interesas užtikrinti, kad svetainė veiktų ir būtų apsaugota (BDAR 6 str. 1 d. f punktas). Šie įrašai nėra siejami su svetainės statistika ir nenaudojami jūsų atpažinti.",
        ],
      },
      {
        heading: "Kam duomenys perduodami",
        paragraphs: [
          "Duomenų neparduodu ir neteikiu niekam, išskyrus du paslaugų teikėjus, be kurių svetainė neveiktų:",
        ],
        bullets: [
          "Google Ireland Limited ir Google LLC — svetainės statistika, tik jums sutikus.",
          "Hostinger International Ltd — serveris, kuriame veikia svetainė, ir el. paštas.",
        ],
        links: [
          {
            label: "Google privatumo politika",
            href: GOOGLE_PRIVACY_URL,
          },
        ],
      },
      {
        heading: "Duomenų perdavimas už EEE ribų",
        paragraphs: [
          "Google Analytics duomenys gali būti tvarkomi Jungtinėse Amerikos Valstijose. Tokiam perdavimui Google taiko ES ir JAV duomenų privatumo sistemą (EU-US Data Privacy Framework) ir Europos Komisijos patvirtintas standartines sutarčių sąlygas.",
          "Jei su statistikos slapukais nesutinkate, šio perdavimo tiesiog neįvyksta.",
        ],
      },
      {
        heading: "Kiek laiko duomenys saugomi",
        paragraphs: [],
        bullets: [
          "Svetainės statistika — 14 mėnesių. Tai ilgiausias laikotarpis, kurį leidžia Google Analytics 4.",
          "Sutikimo dėl slapukų įrašas — 6 mėnesius, paskui paklausiu iš naujo.",
          "Susirašinėjimas — kol reikalingas užklausai arba darbo santykiams.",
          "Serverio įrašai — trumpą techninį laikotarpį, po kurio perrašomi.",
        ],
      },
      {
        heading: "Jūsų teisės",
        paragraphs: ["Dėl savo asmens duomenų turite teisę:"],
        bullets: [
          "susipažinti su jais ir gauti kopiją;",
          "ištaisyti netikslius duomenis;",
          "prašyti juos ištrinti;",
          "apriboti jų tvarkymą;",
          "nesutikti su tvarkymu, kuris grindžiamas teisėtu interesu;",
          "gauti juos perkeliamu formatu;",
          "atšaukti sutikimą bet kuriuo metu — tai nepadaro ankstesnio tvarkymo neteisėto.",
        ],
      },
      {
        heading: "Kaip pasinaudoti šiomis teisėmis",
        paragraphs: [
          [
            "Užtenka parašyti ",
            { label: controller.email.display, href: controller.email.href },
            ". Atsakau per vieną mėnesį. Jei prašymas neaiškus, pirma paklausiu, ko tiksliai prašote, o ne atmesiu jį.",
          ],
          "Sutikimą dėl slapukų galite pakeisti nelaukdami mano atsakymo: svetainės apačioje yra Slapukų nustatymai. Jei nesutinkate, statistikos slapukai iš jūsų naršyklės ištrinami.",
        ],
      },
      {
        heading: "Skundas",
        paragraphs: [
          "Jei manote, kad tvarkau jūsų duomenis neteisėtai, pirmiausia parašykite man — greičiausiai tai bus greitesnis kelias. Taip pat turite teisę pateikti skundą priežiūros institucijai:",
          `${supervisoryAuthority.name}, ${supervisoryAuthority.address}.`,
        ],
        links: [
          {
            label: "vdai.lrv.lt",
            href: supervisoryAuthority.website,
          },
        ],
      },
      {
        heading: "Vaikai",
        paragraphs: [
          "Svetainė skirta verslui ir nėra nukreipta į vaikus. Sąmoningai vaikų duomenų nerenku.",
        ],
      },
      {
        heading: "Politikos pakeitimai",
        paragraphs: [
          "Jei kas nors pasikeis — pavyzdžiui, atsiras naujas įrankis — atnaujinsiu šią politiką ir pakeisiu viršuje nurodytą datą. Jei pakeitimas bus susijęs su sutikimu, paklausiu jūsų iš naujo, o ne laikysiu seno sutikimo galiojančiu.",
        ],
      },
    ],
  },

  en: {
    metaTitle: "Privacy policy",
    metaDescription:
      "How I handle personal data on the teladev site: what is collected, on what legal basis, who receives it, and what rights you have.",
    heading: "Privacy policy",
    intro:
      "This site collects as little as it can. There is no sign-up, no enquiry form and no newsletter. Below is exactly what is collected, why, and what you can do about it.",
    updatedLabel: "Last updated",
    sections: [
      {
        heading: "Who is responsible",
        paragraphs: [
          `The data controller is ${controller.companyName}, company code ${controller.companyCode}, ${controller.address.display}.`,
          "That is my company: I am responsible for every piece of personal data this site handles.",
          [
            "For anything described in this policy, write to ",
            { label: controller.email.display, href: controller.email.href },
            " or call ",
            { label: controller.phone.display, href: controller.phone.href },
            ".",
          ],
        ],
      },
      {
        heading: "What this policy covers",
        paragraphs: [
          "This policy covers this site. It does not cover sites linked from it: following a link to a client's site or to a map takes you somewhere else, where that owner's terms apply.",
        ],
      },
      {
        heading: "Site statistics",
        paragraphs: [
          "If you agree to it, I use Google Analytics 4 to see how many people visit, where they came from and which pages matter to them. It is the only external tool on this site.",
          "The legal basis is your consent (GDPR Art. 6(1)(a)). Until consent is given the Google Analytics code is not placed on the page at all, so Google receives nothing from your visit. You can withdraw consent at any time.",
          "What is processed: approximate location (country, city), device and browser type, where you arrived from, and which pages you opened. Google Analytics 4 does not store your full IP address.",
        ],
        links: [{ label: "Which cookies are used", href: "/cookies" }],
      },
      {
        heading: "When you write or call",
        paragraphs: [
          "There is no enquiry form on this site, so I collect nothing about you until you get in touch. If you email or call, I receive what you choose to tell me: your name, your email address or phone number, and the content of your message.",
          "The legal basis is taking steps towards a contract at your request, or my legitimate interest in answering an enquiry (GDPR Art. 6(1)(b) and (f)). I do not use this for marketing and I do not pass it to anyone.",
          "I keep correspondence for as long as the enquiry or our working relationship needs, then delete it.",
        ],
      },
      {
        heading: "Server logs",
        paragraphs: [
          "The site runs on a server I manage myself. Like any server, it records technical request logs: IP address, time, the address requested and the browser type.",
          "The legal basis is my legitimate interest in keeping the site working and secure (GDPR Art. 6(1)(f)). These logs are not joined to the site statistics and are not used to identify you.",
        ],
      },
      {
        heading: "Who receives data",
        paragraphs: [
          "I do not sell data and I give it to no one except the two providers without which the site would not run:",
        ],
        bullets: [
          "Google Ireland Limited and Google LLC — site statistics, only with your consent.",
          "Hostinger International Ltd — the server the site runs on, and email.",
        ],
        links: [
          {
            label: "Google's privacy policy",
            href: GOOGLE_PRIVACY_URL,
          },
        ],
      },
      {
        heading: "Transfers outside the EEA",
        paragraphs: [
          "Google Analytics data may be processed in the United States. For that transfer Google relies on the EU-US Data Privacy Framework and on the standard contractual clauses approved by the European Commission.",
          "If you decline statistics cookies, the transfer simply does not happen.",
        ],
      },
      {
        heading: "How long data is kept",
        paragraphs: [],
        bullets: [
          "Site statistics — 14 months, which is the longest period Google Analytics 4 allows.",
          "The record of your cookie choice — 6 months, after which I ask again.",
          "Correspondence — as long as the enquiry or the working relationship needs.",
          "Server logs — a short technical window, after which they are overwritten.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: ["Over your personal data you have the right to:"],
        bullets: [
          "see it and get a copy;",
          "have inaccurate data corrected;",
          "ask for it to be erased;",
          "restrict how it is processed;",
          "object to processing based on legitimate interest;",
          "receive it in a portable format;",
          "withdraw consent at any time — which does not make earlier processing unlawful.",
        ],
      },
      {
        heading: "How to use those rights",
        paragraphs: [
          [
            "Write to ",
            { label: controller.email.display, href: controller.email.href },
            ". I reply within one month. If a request is unclear I will ask what exactly you want rather than refuse it.",
          ],
          "You do not need to wait for me to change your cookie choice: Cookie settings is at the bottom of every page. If you decline, the statistics cookies are removed from your browser.",
        ],
      },
      {
        heading: "Complaints",
        paragraphs: [
          "If you think I am handling your data unlawfully, write to me first — it is likely the faster route. You also have the right to complain to the supervisory authority:",
          `${supervisoryAuthority.name} (the Lithuanian State Data Protection Inspectorate), ${supervisoryAuthority.address}.`,
        ],
        links: [
          {
            label: "vdai.lrv.lt",
            href: supervisoryAuthority.website,
          },
        ],
      },
      {
        heading: "Children",
        paragraphs: [
          "This site is aimed at businesses, not at children. I do not knowingly collect children's data.",
        ],
      },
      {
        heading: "Changes to this policy",
        paragraphs: [
          "If something changes — a new tool, for instance — I will update this policy and change the date at the top. If the change affects consent, I will ask you again rather than treat an old consent as covering it.",
        ],
      },
    ],
  },
};
