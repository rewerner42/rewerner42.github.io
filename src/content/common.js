import { b } from '../i18n.js';

/** Words that appear on more than one page. */
export const common = {
  name: 'Werner Francis Reineke',
  menu: b('Menü', 'Menu'),
  menuLabel: b('Hauptmenü', 'Main menu'),
  skip: b('Zum Inhalt springen', 'Skip to content'),
  otherLanguage: b('English', 'Deutsch'),
  nav: {
    talk: b('Vortrag', 'Talk'),
    stages: b('Auftritte', 'Appearances'),
    resources: b('Ressourcen', 'Resources'),
    about: b('Über mich', 'About me'),
    guests: b('Sie waren dabei?', 'Were you there?'),
    tour: b('Sharp Innovation Tour 2027', 'Sharp Innovation Tour 2027'),
    imprint: b('Impressum', 'Legal notice'),
    privacy: b('Datenschutz', 'Privacy'),
  },
  tickerLabel: b('Cyberangriffe in den Nachrichten', 'Cyber attacks in the news (German)'),

  // the talk
  title: [b('Angriff entdeckt!', 'Attack detected.'), b('Was entscheiden Sie jetzt?', 'What do you decide now?')],
  subtitle: b('Ein Live-Hack für alle, die ein Unternehmen führen', 'A live hack for everyone who runs a company'),
  ask: b('Vortrag anfragen', 'Request this talk'),
  moreTalk: b('Mehr zum Vortrag', 'More about the talk'),
  portraitAlt: b(
    'Werner Francis Reineke im dunkelblauen Hemd, lächelnd',
    'Werner Francis Reineke in a dark blue shirt, smiling',
  ),

  stage: {
    heading: b('Auf der Bühne läuft der Angriff live', 'On stage, the attack runs live'),
    mail: {
      from: b('Von', 'From'),
      subject: b('Betreff', 'Subject'),
      really: b('Wirklich gesendet von', 'Actually sent from'),
      reallyValue: b('einem fremden Server', 'an unknown server'),
      note: b('Beispiel. Im Postfach sehen Sie nur die ersten beiden Zeilen.', 'Example. In your inbox you only see the first two lines.'),
    },
    example: {
      sender: b('Geschäftsführung', 'Management'),
      subject: b('Rechnung bitte heute noch überweisen', 'Please pay this invoice today'),
    },
  },

  // buttons and links used in several places
  book: b('15 Minuten buchen', 'Book 15 minutes'),
  bookNote: b('Ein Microsoft-Konto brauchen Sie dafür nicht.', 'You don’t need a Microsoft account.'),
  checkDomain: b('Domain prüfen', 'Check your domain'),
  allResources: b('Alle Ressourcen', 'All resources'),
  company: b('Zu reineke-technik.de', 'Go to reineke-technik.de'),
  copied: b('Kopiert', 'Copied'),
  copyFailed: b('Bitte markieren und kopieren', 'Please select and copy'),
  atNight: b('auch nachts', 'also at night'),

  contact: {
    heading: b('Sie planen eine Veranstaltung?', 'Planning an event?'),
    text: b(
      'Schreiben Sie mir Anlass, Ort und Termin. Ich melde mich mit einem Vorschlag, der zu Ihren Gästen passt.',
      'Tell me the occasion, place and date. I will come back with a suggestion that suits your guests.',
    ),
    button: b('Anfrage per E-Mail', 'Send a request'),
    note: b('Die vier Fragen stehen schon in der E-Mail.', 'The four questions are already in the email.'),
    mailSubject: b('Vortragsanfrage', 'Speaking request'),
    mailBody: b('Anlass:\nOrt:\nTermin:\nWer im Saal sitzt:\n', 'Occasion:\nPlace:\nDate:\nWho will be in the room:\n'),
    talkFirst: b('Lieber erst sprechen?', 'Prefer to talk first?'),
    orCall: b('oder anrufen:', 'or call:'),
    aboutHeading: b('Wer da einbricht', 'The one breaking in'),
    about: b(
      'Ich bin Werner Francis Reineke und leite die Reineke Technik GmbH in Salzkotten. Cybersecurity habe ich in Chicago studiert, mit Master an der DePaul University. Auf der Bühne breche ich ein. Im Alltag macht es mein Team den Angreifern so schwer wie möglich.',
      'I am Werner Francis Reineke and I run Reineke Technik GmbH in Salzkotten, Germany. I studied cybersecurity in Chicago, with a master’s degree from DePaul University. On stage I break in. Day to day, my team makes it as hard as possible for attackers.',
    ),
    aboutLink: b('Mehr über mich', 'More about me'),
    guests: b(
      'Drei Aufgaben, zwei Fragen und eine Regel: Hier steht alles zum Nachlesen und Weiterleiten.',
      'Three jobs, two questions and one rule: it is all here to read again and pass on.',
    ),
    guestsLink: b('Zu Ihrer Liste für Montag', 'Go to your list for Monday'),
    helpHeading: b('Sie suchen Hilfe für Ihr Unternehmen?', 'Need help for your own company?'),
    help: b('Das übernimmt mein Team bei Reineke Technik.', 'My team at Reineke Technik takes care of that.'),
  },
};
