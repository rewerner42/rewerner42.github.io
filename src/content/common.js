import { b } from '../i18n.js';
import { COMPANY, LINKS } from '../site.js';

const call = `[${COMPANY.phone}](${COMPANY.phoneHref})`;

/** Words that appear on more than one page. */
export const common = {
  name: 'Werner Francis Reineke',
  descriptor: b('Vorträge über Hackerangriffe', 'Talks about cyber attacks'),
  menu: b('Menü', 'Menu'),
  menuLabel: b('Hauptmenü', 'Main menu'),
  skip: b('Zum Inhalt springen', 'Skip to content'),
  otherLanguage: b('English', 'Deutsch'),
  nav: {
    talk: b('Vortrag', 'The talk'),
    stages: b('Auftritte', 'Events'),
    resources: b('Tests und Übungen', 'Tests and exercises'),
    about: b('Über mich', 'About me'),
    guests: b('Nach dem Vortrag', 'After the talk'),
    tour: b('Sharp Innovation Tour 2027', 'Sharp Innovation Tour 2027'),
    imprint: b('Impressum', 'Legal notice'),
    privacy: b('Datenschutz', 'Privacy'),
  },
  tickerLabel: b('Cyberangriffe in den Nachrichten', 'Cyber attacks in the news (German)'),
  portraitAlt: b(
    'Werner Francis Reineke im dunkelblauen Hemd, lächelnd',
    'Werner Francis Reineke in a dark blue shirt, smiling',
  ),

  // the talk
  title: b('Angriff entdeckt! Was entscheiden Sie jetzt?', 'Attack detected. What do you decide now?'),
  ask: b('Vortrag anfragen', 'Request the talk'),
  moreTalk: b('Mehr zum Vortrag', 'More about the talk'),

  // buttons and links used in several places
  book: b('Gespräch vereinbaren (15 Minuten)', 'Book a 15-minute call'),
  bookNote: b('Ein Microsoft-Konto brauchen Sie dafür nicht.', 'You don’t need a Microsoft account.'),
  orCall: b('oder anrufen:', 'or call:'),
  checkNow: b('Jetzt prüfen', 'Check now'),
  allTests: b('Alle Tests und Übungen', 'All tests and exercises'),
  toChecklist: b('Zur Checkliste', 'Go to the checklist'),
  firstAid: b('Läuft gerade ein Hackerangriff? Zur ersten Hilfe', 'Under attack right now? Go to first aid'),
  company: b('Zu reineke-technik.de', 'Go to reineke-technik.de'),
  copied: b('Kopiert', 'Copied'),
  copyFailed: b('Bitte markieren und kopieren', 'Please select and copy'),

  aboutMe: {
    heading: b('Über mich', 'About me'),
    statement: b(
      'Auf der Bühne hacke ich.\nIm Alltag macht es mein Team Hackern so schwer wie möglich.',
      'On stage I hack.\nDay to day, my team makes it as hard as possible for hackers.',
    ),
    text: b(
      `Ich bin Werner Francis Reineke und leite die [Reineke Technik GmbH](${LINKS.company}) in Salzkotten bei Paderborn. Cybersecurity habe ich in Chicago studiert, mit Master an der DePaul University. Viele sagen einfach Werner Reineke zu mir.`,
      `I am Werner Francis Reineke and I run [Reineke Technik GmbH](${LINKS.company}) in Salzkotten near Paderborn, Germany. I studied cybersecurity in Chicago, with a master’s degree from DePaul University. Many people simply call me Werner Reineke.`,
    ),
    more: b('Mehr über mich', 'More about me'),
    video: b('Video-Interview mit mir ansehen', 'Watch a video interview with me (German)'),
  },

  emergency: {
    heading: b('Läuft bei Ihnen gerade ein Hackerangriff?', 'Is your company under attack right now?'),
    steps: [
      {
        title: b('Netzwerkkabel ziehen, WLAN aus', 'Pull the network cable, wifi off'),
        text: b('Dann breitet sich der Angriff nicht weiter aus.', 'Then the attack cannot spread.'),
      },
      {
        title: b('Computer anlassen', 'Leave the computer on'),
        text: b('Beim Ausschalten können Spuren verloren gehen.', 'Switching it off can destroy traces.'),
      },
      {
        title: b(`Anrufen: ${call}`, `Call ${call}`),
        text: b('Mein Team hilft Ihnen, auch nachts.', 'My team helps you, at night too.'),
      },
    ],
    source: b(
      `[Quelle: Erste Hilfe des BSI, Seite 5](${LINKS.bsiFirstAid})`,
      `[Source: BSI first aid guide, page 5 (German)](${LINKS.bsiFirstAid})`,
    ),
  },

  contact: {
    heading: b('Sie planen eine Veranstaltung?', 'Planning an event?'),
    text: b(
      'Schreiben Sie mir Anlass, Ort und Termin. Sie bekommen einen Vorschlag, der zu Ihren Gästen passt, und einen festen Preis mit Anfahrt. Im Saal brauche ich nur eine Leinwand oder einen großen Bildschirm, Strom am Pult und ein Mikrofon.',
      'Tell me the occasion, place and date. You get a suggestion that suits your guests and a fixed price including travel. In the room I only need a projector screen or a large display, power at the lectern and a microphone.',
    ),
    button: b('Anfrage per E-Mail', 'Send a request'),
    mailSubject: b('Vortragsanfrage', 'Speaking request'),
    mailBody: b('Anlass:\nOrt:\nTermin:\nWer im Saal sitzt:\n', 'Occasion:\nPlace:\nDate:\nWho will be in the room:\n'),
  },
};
