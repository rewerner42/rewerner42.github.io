import { b } from '../i18n.js';
import { LINKS } from '../site.js';

/**
 * Two days in every city, the first for customers, the second for sales partners. `day` counts from 19 January.
 * The wording of this post stays as it was first published, so it says things like "Rechner" that the other pages no longer do.
 */
export const tour = {
  name: 'Sharp Innovation Tour 2027',
  published: '2027-01-01',
  over: '2027-03-12', // from this day on the invitation and the block on the home page disappear
  length: 52, // days from the first stop to the last
  stops: [
    { day: 0, city: 'Paderborn', both: b('19./20. Januar', '19–20 January'), customers: b('19. Januar', '19 January'), partners: b('20. Januar', '20 January') },
    { day: 8, city: 'Berlin', both: b('27./28. Januar', '27–28 January'), customers: b('27. Januar', '27 January'), partners: b('28. Januar', '28 January') },
    { day: 29, city: 'Neu-Isenburg', both: b('17./18. Februar', '17–18 February'), customers: b('17. Februar', '17 February'), partners: b('18. Februar', '18 February') },
    { day: 36, city: b('Köln', 'Cologne'), both: b('24./25. Februar', '24–25 February'), customers: b('24. Februar', '24 February'), partners: b('25. Februar', '25 February') },
    { day: 50, city: b('München', 'Munich'), both: b('10./11. März', '10–11 March'), customers: b('10. März', '10 March'), partners: b('11. März', '11 March') },
  ],

  publishedText: b('1. Januar 2027', '1 January 2027'),
  title: b('Ab 19. Januar breche ich in fünf Städten ein', 'From 19 January I am breaking into five cities'),
  lead: b(
    'Auf der Sharp Innovation Tour 2027 zeige ich live, wie aus einer gewöhnlichen E-Mail ein Angriff wird. Danach zeige ich, was davor schützt.',
    'On the Sharp Innovation Tour 2027 I show live how an ordinary email turns into an attack. Then I show what protects against it.',
  ),

  dates: {
    heading: b('Fünf Städte, zehn Tage', 'Five cities, ten days'),
    city: b('Stadt', 'City'),
    customers: b('Für Kunden', 'For customers'),
    partners: b('Für Vertriebspartner', 'For sales partners'),
  },
  seat: {
    heading: b('Einen Platz bekommen', 'Get a seat'),
    text: b(
      'Sharp lädt Kunden und Vertriebspartner ein. Fragen Sie Ihre Ansprechperson bei Sharp nach einem Platz.',
      'Sharp invites customers and sales partners. Ask your contact at Sharp for a seat.',
    ),
  },

  stage: {
    heading: b('Auf der Bühne läuft der Angriff live', 'On stage, the attack runs live'),
    mail: {
      from: b('Von', 'From'),
      sender: b('Geschäftsführung', 'Management'),
      subject: b('Betreff', 'Subject'),
      subjectLine: b('Rechnung bitte heute noch überweisen', 'Please pay this invoice today'),
      really: b('Wirklich gesendet von', 'Actually sent from'),
      reallyValue: b('einem fremden Server', 'an unknown server'),
      note: b('Beispiel. Im Postfach sehen Sie nur die ersten beiden Zeilen.', 'Example. In your inbox you only see the first two lines.'),
    },
    parts: [
      {
        title: b('Die gefälschte E-Mail', 'The forged email'),
        text: b('Eine Nachricht von jemandem, den alle kennen. Abgeschickt habe ich sie.', 'A message from someone everybody knows. I was the one who sent it.'),
      },
      {
        title: b('Der Einbruch', 'The break-in'),
        text: b('Ich übernehme vor Publikum einen Rechner. Reinkommen, umschauen, Geld machen.', 'I take over a computer in front of the audience. Get in, look around, make money.'),
      },
      {
        title: b('Das Passwort', 'The password'),
        text: b('Zum Schluss kommt ein Passwort auf den Prüfstand.', 'To finish, a password is put to the test.'),
      },
    ],
  },

  audience: {
    heading: b('Neben Ihnen sitzt eine Steuerkanzlei, vor Ihnen ein Maschinenbauer', 'Next to you a tax adviser, in front of you an engineering firm'),
    text: b(
      'Zur Tour kommen Unternehmen aus vielen Branchen. Der Angriff läuft überall gleich ab: reinkommen, umschauen, Geld machen.',
      'Companies from many industries come to the tour. The attack works the same way everywhere: get in, look around, make money.',
    ),
    source: b(
      `Laut BSI trifft es nicht bestimmte Branchen oder Größen. Angegriffen wird, wo es am einfachsten geht. [BSI-Lagebericht 2026, Seite 76](${LINKS.bsiReport})`,
      `According to the BSI, Germany’s cyber security office, attacks do not target particular industries or sizes. They hit wherever it is easiest. [BSI report 2026, page 76 (German)](${LINKS.bsiReport})`,
    ),
  },

  guests: {
    heading: b('Sie waren dabei?', 'Were you there?'),
    text: b(
      'Drei Aufgaben, zwei Fragen und eine Regel: Hier steht alles zum Nachlesen und Weiterleiten.',
      'Three jobs, two questions and one rule: it is all here to read again and pass on.',
    ),
  },

  own: {
    heading: b('Ihre eigene Veranstaltung?', 'Your own event?'),
    text: b(
      'Den Vortrag gibt es auch bei Ihnen, mit Beispielen, in denen sich Ihre Gäste wiedererkennen.',
      'The talk also comes to you, with examples your guests recognise themselves in.',
    ),
  },
};
