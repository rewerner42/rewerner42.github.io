import { b } from '../i18n.js';
import { LINKS } from '../site.js';

const locked = (de, en) =>
  b(`Hacker haben die Daten gesperrt und verlangen Geld. ${de}`, `Hackers have locked the data and are demanding money. ${en}`);

/** What a Monday morning after an attack looks like in nine kinds of companies. All examples are invented, and the page says so. */
const industries = [
  {
    name: b('Ihr Unternehmen', 'Your company'),
    at: b('in Ihrem Unternehmen', 'at your company'),
    scene: locked('Niemand kommt an Aufträge, E-Mails und Rechnungen.', 'Nobody can get to orders, emails or invoices.'),
    question: b('Wer entscheidet bei Ihnen, wenn das passiert?', 'Who decides at your company when this happens?'),
  },
  {
    name: b('Bäckerei', 'Bakery'),
    at: b('in der Bäckerei', 'at the bakery'),
    scene: locked('Die Öfen laufen, aber die Bestellungen der Filialen sind weg.', 'The ovens are running, but the orders from the shops are gone.'),
    question: b('Backen Sie nach dem Zettel von letzter Woche?', 'Do you bake from last week’s list?'),
  },
  {
    name: b('Spedition', 'Haulage'),
    at: b('in der Spedition', 'at the haulage company'),
    scene: locked(
      'Die Lkw stehen an der Rampe, aber niemand weiß, welche Palette wohin gehört.',
      'The lorries are at the loading bay, but nobody knows which pallet goes where.',
    ),
    question: b('Welche Ladung fährt zuerst, wenn der Plan fehlt?', 'Which load leaves first if the plan is gone?'),
  },
  {
    name: b('Maschinenbau', 'Engineering'),
    at: b('im Maschinenbau', 'at the engineering firm'),
    scene: locked(
      'Die Frühschicht ist da, aber Zeichnungen und Aufträge lassen sich nicht öffnen.',
      'The early shift is in, but drawings and work orders will not open.',
    ),
    question: b('Schicken Sie die Frühschicht nach Hause?', 'Do you send the early shift home?'),
  },
  {
    name: b('Handwerk', 'Trades'),
    at: b('im Handwerk', 'at the trades business'),
    scene: locked('Die Teams sitzen im Wagen, aber auf dem Tablet steht keine Adresse.', 'The crews are in their vans, but the tablet shows no address.'),
    question: b('Wer erreicht die Kunden von heute, wenn die Nummern weg sind?', 'Who reaches today’s customers if the numbers are gone?'),
  },
  {
    name: b('Arztpraxis', 'GP practice'),
    at: b('in der Arztpraxis', 'at the GP practice'),
    scene: locked(
      'Das Wartezimmer füllt sich, aber Termine und Akten lassen sich nicht öffnen.',
      'The waiting room is filling up, but appointments and records will not open.',
    ),
    question: b('Wen behandeln Sie ohne Akte?', 'Who do you treat without a record?'),
  },
  {
    name: b('Steuerkanzlei', 'Tax advisers'),
    at: b('in der Steuerkanzlei', 'at the tax firm'),
    scene: locked(
      'Heute läuft eine Frist ab, aber niemand kommt an die Daten der Mandanten.',
      'A deadline runs out today, but nobody can get to the client files.',
    ),
    question: b('Wann erfahren es Ihre Mandanten?', 'When do your clients find out?'),
  },
  {
    name: b('IT-Firma', 'IT provider'),
    at: b('in der IT-Firma', 'at the IT provider'),
    scene: locked('Das Telefon klingelt, und drei Kunden melden dasselbe Problem.', 'The phone rings, and three customers report the same problem.'),
    question: b('Trennen Sie die Verbindung zu allen Kunden?', 'Do you cut the connection to every customer?'),
  },
  {
    name: b('Einzelhandel', 'Retail'),
    at: b('im Einzelhandel', 'at the shop'),
    scene: locked('Die Ladentür ist auf, aber die Kassen gehen nicht.', 'The doors are open, but the tills do not work.'),
    question: b('Verkaufen Sie mit Stift und Papier weiter?', 'Do you keep selling with pen and paper?'),
  },
];

export const home = {
  hero: {
    first: [b('Ich', 'I'), b('hacke.', 'hack.')],
    second: b('Sie schauen zu.', 'You watch.'),
    role: b(
      'Redner und Geschäftsführer der IT-Sicherheitsfirma Reineke Technik',
      'Speaker and Managing Director of the IT security company Reineke Technik',
    ),
    roleShort: b('Geschäftsführer einer IT-Sicherheitsfirma', 'Managing Director of an IT security company'),
    heading: b('Ein Vortrag für Ihre Veranstaltung', 'A talk for your event'),
    text: b(
      'Ich breche live in einen Computer ein, immer nur in meinen eigenen. Danach zeige ich, was Unternehmen davor schützt.',
      'I break into a computer, live, and only ever my own. Then I show what protects companies from it.',
    ),
    talkLink: b('Was im Vortrag passiert', 'What happens in the talk'),
    guestsLink: b('Vortrag gesehen? Zur Checkliste', 'Seen the talk? Get the checklist'),
    facts: b(
      '45 Minuten, ohne IT-Vorwissen, auf Deutsch oder Englisch. Fester Preis auf Anfrage, mit Anfahrt.',
      '45 minutes, no IT knowledge needed, in German or English. Fixed price on request, including travel.',
    ),
  },

  proof: b(
    'Zuletzt beim Unternehmerverband BVMW in Berlin, bei GARANTIUM in Paderborn und beim Bayerischen Müllerbund in Volkach. [Berichte lesen](#berichte)',
    'Recently at the business association BVMW in Berlin, at GARANTIUM in Paderborn and at the Bavarian millers’ association in Volkach. [Read the reports](#berichte)',
  ),

  occasions: {
    heading: b('Für Ihre Veranstaltung', 'For your event'),
    list: [
      {
        title: b('Kundentag', 'Customer event'),
        text: b(
          'Banken, Versicherer und Technikhäuser laden ihre Kunden ein. Das Thema geht alle an, egal aus welcher Branche.',
          'Banks, insurers and technology companies invite their customers. The topic concerns everyone, whatever their industry.',
        ),
      },
      {
        title: b('Verbandstagung', 'Trade conference'),
        text: b(
          'Alle im Saal kennen denselben Alltag. Die Beispiele suche ich passend zu Ihrer Branche aus.',
          'Everyone in the room shares the same daily work. I pick examples that fit your industry.',
        ),
      },
      {
        title: b('Unternehmerabend', 'Business evening'),
        text: b(
          'Für Kammern, Wirtschaftsförderung und Unternehmerverbände. Der Vortrag passt gut neben andere Redner.',
          'For chambers of commerce, development agencies and business associations. The talk works well next to other speakers.',
        ),
      },
    ],
  },

  // The tour block keeps the wording it had from the start.
  next: {
    heading: b('Als Nächstes auf Tour', 'Next on tour'),
    text: b(
      'Fünf Städte, Gäste aus vielen Branchen. Für Kunden und Vertriebspartner von Sharp.',
      'Five cities, guests from many industries. For customers and sales partners of Sharp.',
    ),
    link: b('Beitrag zur Tour lesen', 'Read about the tour'),
  },

  past: {
    heading: b('Zuletzt auf der Bühne', 'Recently on stage'),
    text: b('Die Links führen zu Berichten von Veranstaltern und Fachpresse.', 'The links lead to reports by organisers and the trade press (in German).'),
    events: [
      {
        date: b('Mai 2026', 'May 2026'),
        city: 'Berlin',
        event: b('Cybersecurity-Abend des BVMW, zu Gast bei Sharp', 'BVMW cybersecurity evening, hosted by Sharp'),
        href: LINKS.berlin2026,
      },
      {
        date: b('Oktober 2025', 'October 2025'),
        city: 'Volkach',
        event: b('50. Müllerei-Fachtagung des Bayerischen Müllerbundes', '50th milling conference of the Bavarian millers’ association'),
        href: LINKS.volkach2025,
      },
      {
        date: b('März 2025', 'March 2025'),
        city: 'Paderborn',
        event: b('Security-Abend bei GARANTIUM', 'Security evening at GARANTIUM'),
        href: LINKS.paderborn2025,
      },
      {
        date: b('Sommer 2024', 'Summer 2024'),
        city: 'Dresden',
        event: b('Jahrestagung der Vereinigung der Backbranche', 'Annual meeting of the German baking industry association VDB'),
        href: LINKS.dresden2024,
      },
    ],
  },

  quote: {
    text: b('„Besonders eindrucksvoll: die LIVE Simulation eines Hackerangriffs …“', '“Particularly impressive: the live simulation of a hacker attack …”'),
    by: b(
      `Götz Bittner, BVMW Berlin, im [Bericht über den Abend im Mai 2026](${LINKS.berlin2026})`,
      `Götz Bittner, BVMW Berlin, in the [report on the evening in May 2026](${LINKS.berlin2026}) (translated)`,
    ),
  },

  industries: {
    heading: b('Was ein Hackerangriff bei Ihnen bedeutet', 'What a cyber attack would mean for you'),
    text: b('Wählen Sie Ihre Branche, dann sehen Sie ein erfundenes Beispiel.', 'Pick your industry to see an invented example.'),
    label: b('Branche wählen', 'Pick an industry'),
    monday: b('Montagmorgen', 'Monday morning'),
    list: industries,
    source: b(
      `Hacker suchen sich keine bestimmte Branche oder Größe aus. Sie greifen an, wo es am einfachsten geht, sagt das Bundesamt für Sicherheit in der Informationstechnik (BSI). [BSI-Lagebericht 2026, Seite 76](${LINKS.bsiReport})`,
      `Hackers do not pick a particular industry or size. They attack wherever it is easiest, says the BSI, Germany’s cyber security office. [BSI report 2026, page 76 (German)](${LINKS.bsiReport})`,
    ),
  },

  tests: {
    heading: b('Wie gut sind Sie vor Hackern geschützt?', 'How well are you protected against hackers?'),
    text: b('Drei kostenlose Tests. Der erste dauert nur zwei Minuten.', 'Three free tests. The first one takes only two minutes.'),
  },

  guests: b('Sie haben meinen Vortrag gesehen?', 'Have you seen my talk?'),
};
