import { b } from './i18n.js';

export const ORIGIN = 'https://wernerfrancisreineke.com';

/** Address of every page. The German one is the default, the English one lives under /en/. */
export const PATHS = {
  home: b('/', '/en/'),
  talk: b('/vortrag/', '/en/talk/'),
  resources: b('/ressourcen/', '/en/resources/'),
  guests: b('/dabei/', '/en/guests/'),
  about: b('/ueber-mich/', '/en/about/'),
  tour: b('/sharp-innovation-tour-2027/', '/en/sharp-innovation-tour-2027/'),
  imprint: b('/impressum/', '/en/legal-notice/'),
  privacy: b('/datenschutz/', '/en/privacy/'),
};

export function pageFromPath(pathname) {
  const path = pathname.toLowerCase().replace(/(index\.html)?\/*$/, '') + '/';
  for (const [page, both] of Object.entries(PATHS)) {
    for (const lang of ['de', 'en']) if (both[lang] === path) return { page, lang };
  }
  return { page: 'notFound', lang: 'de' };
}

export const COMPANY = {
  name: 'Reineke Technik GmbH',
  street: 'Geseker Straße 26',
  city: '33154 Salzkotten',
  mail: 'info@reineke-technik.de',
  phone: '+49 5258 987-282',
  phoneHref: 'tel:+495258987282',
  fax: '+49 5258 987-295',
};

export const LINKS = {
  company: 'https://www.reineke-technik.de/',
  companyPrivacy: 'https://www.reineke-technik.de/datenschutz/',
  scan: 'https://scan.reineke-technik.de/',
  book: 'https://outlook.office.com/bookwithme/user/99dfe8391d044c208563dd3afbc7439f@reineke-technik.de?anonymous&ismsaljsauthenabled&ep=plink',
  linkedin: 'https://www.linkedin.com/in/wernerfrancisreineke/',
  companyLinkedin: 'https://www.linkedin.com/company/reineke-technik/',
  companyInstagram: 'https://www.instagram.com/reineketechnik/',
  companyX: 'https://x.com/ReinekeTechnik',
  video: 'https://www.baeckerwelt.de/news/video-die-hackersichere-baeckerei-interview-mit-werner-francis-reineke/',

  // first aid and sources
  bsiReport: 'https://www.bsi.bund.de/DE/Service-Navi/Publikationen/Lagebericht/lagebericht_node.html',
  bsiFirstAid: 'https://www.bsi.bund.de/SharedDocs/Downloads/DE/BSI/Cyber-Sicherheit/Themen/Ransomware_Erste-Hilfe-IT-Sicherheitsvorfall.html',
  bsiIncident: 'https://www.bsi.bund.de/DE/IT-Sicherheitsvorfall/Unternehmen/Ich-habe-einen-IT-Sicherheitsvorfall-Was-soll-ich-tun/ich-habe-einen-it-sicherheitsvorfall-was-soll-ich-tun_node.html',
  bsiCard: 'https://www.bsi.bund.de/DE/Themen/Unternehmen-und-Organisationen/Informationen-und-Empfehlungen/Empfehlungen-nach-Angriffszielen/Unternehmen-allgemein/IT-Notfallkarte/IT-Notfallkarte/it-notfallkarte_node.html',
  bsiNis2: 'https://www.bsi.bund.de/DE/Themen/Regulierte-Wirtschaft/NIS-2-regulierte-Unternehmen/NIS-2-Infopakete/NIS-2-Geschaeftsleitungsschulung/NIS-2-Geschaeftsleitungsschulung_node.html',
  police: 'https://www.polizei.de/Polizei/DE/Einrichtungen/ZAC/zac_node.html',
  specialists: 'https://notfallhilfe.transferstelle-cybersicherheit.de/',
  noMoreRansom: b('https://www.nomoreransom.org/de/index.html', 'https://www.nomoreransom.org/en/index.html'),

  // checks, exercises, listening
  passwordCheck: b('https://www.passwortcheck.ch/', 'https://www.passwortcheck.ch/en'),
  leakChecker: 'https://ilc.hpi.de/',
  phishingRadar: 'https://www.verbraucherzentrale.de/wissen/digitale-welt/phishingradar/phishingradar-aktuelle-warnungen-6059',
  phishingQuiz: b('https://phishingquiz.withgoogle.com/?hl=de', 'https://phishingquiz.withgoogle.com/?hl=en'),
  vds: b('https://vds.de/kompetenzen/cyber-security/vds-quick-check', 'https://vds.de/en/expertise/cyber-security/vds-quick-check'),
  exercise: b('https://reacd.th-koeln.de/serious-game/', 'https://www.ncsc.gov.uk/section/exercise-in-a-box/overview'),
  cards: b('https://play.bakgame.de/SecurityCards/', 'https://play.backdoorsandbreaches.com/'),
  podcast: b(
    'https://www.ardsounds.de/sendung/you-are-fucked-deutschlands-erste-cyberkatastrophe/urn:ard:show:470d3a2a0afe10a4/',
    'https://darknetdiaries.com/',
  ),
  detective: b('https://terminal.challenge.saarland/', 'https://kc7cyber.com/'),
  puzzles: b('https://mysterytwister.org/', 'https://overthewire.org/wargames/bandit/'),
  course: b('https://secaware.nrw/selbstlernakademie/', 'https://secaware.nrw/selbstlernakademie-englisch/'),

  // attacks, live
  telekomMap: b('https://sicherheitstacho.eu/#/de/tacho', 'https://sicherheitstacho.eu/#/en/tacho'),
  konbriefing: b('https://konbriefing.com/de-topics/hackerangriff-deutschland.html', 'https://konbriefing.com/en-topics/hacker-attacks-germany.html'),
  ransomwareLive: 'https://ransomware.live/',

  // reports about past talks
  berlin2026: 'https://www.bvmw.de/de/berlin/internet-und-digitalisierung/news/cybersecurity-zum-anfassen-und-mit-echtem-aha-effekt',
  volkach2025: 'https://www.muehle-mischfutter.de/artikel/50-mullerei-fachtagung-des-bayerischen-mullerbundes',
  paderborn2025: 'https://garantium.de/cybersecurity-zum-anfassen-regional-praxisnah-und-mit-echten-aha-momenten/',
  dresden2024: 'https://baeko-magazin.de/verbaende/netzwerken-in-elbflorenz/',
};

/** The games are plain HTML files in public/. */
export const GAMES = {
  fuchsjagd: '/foxman/',
  invaders: '/invade/',
  steinschlag: '/steinschlag/',
  ballwechsel: '/ballwechsel/',
};
