import { b } from '../i18n.js';
import { LINKS } from '../site.js';
import { common } from './common.js';

/**
 * Nine Mondays. `time` is when the attack gets noticed; the clock, the axis and the weekend bar are drawn from it.
 * All examples are invented, and the page says so.
 */
export const clocks = [
  {
    time: '7:00',
    name: b('Ihr Unternehmen', 'Your company'),
    at: b('in Ihrem Unternehmen', 'at your company'),
    ...common.stage.example,
    scene: b(
      'Auf einem Rechner steht eine Lösegeldforderung. Niemand kommt an Aufträge, E-Mails und Rechnungen.',
      'One computer shows a ransom note. Nobody can get to orders, emails or invoices.',
    ),
    question: b('Wer führt Ihr Unternehmen durch diesen Tag?', 'Who leads your company through this day?'),
  },
  {
    time: '4:10',
    name: b('Bäckerei', 'Bakery'),
    at: b('in der Bäckerei', 'at the bakery'),
    sender: b('Ihr Mehllieferant', 'Your flour supplier'),
    subject: b('Neue Bankverbindung für die Mehlrechnung', 'New bank details for the flour invoice'),
    scene: b(
      'Auf dem Rechner im Büro hinter der Backstube steht eine Lösegeldforderung. Die Öfen laufen. Die Bestellungen der Filialen sind weg.',
      'The computer in the office behind the bakehouse shows a ransom note. The ovens are running. The orders from the shops are gone.',
    ),
    question: b('Backen Sie nach dem Zettel von letzter Woche?', 'Do you bake from last week’s list?'),
  },
  {
    time: '5:00',
    name: b('Spedition', 'Haulage'),
    at: b('in der Spedition', 'at the haulage company'),
    sender: b('Ihr Stammkunde', 'Your regular customer'),
    subject: b('Ladetermin geändert, Papiere im Anhang', 'Loading slot changed, papers attached'),
    scene: b(
      'Auf dem Rechner in der Disposition steht eine Lösegeldforderung. Die Lkw stehen an der Rampe. Niemand weiß, welche Palette wohin gehört.',
      'The computer in dispatch shows a ransom note. The lorries are at the loading bay. Nobody knows which pallet goes where.',
    ),
    question: b('Welche Ladung fährt zuerst, wenn der Plan fehlt?', 'Which load leaves first if the plan is gone?'),
  },
  {
    time: '6:00',
    name: b('Maschinenbau', 'Engineering'),
    at: b('im Maschinenbau', 'at the engineering firm'),
    sender: b('Ihr größter Kunde', 'Your biggest customer'),
    subject: b('Zeichnung geändert, bitte heute freigeben', 'Drawing changed, please approve today'),
    scene: b(
      'Auf dem Rechner in der Konstruktion steht eine Lösegeldforderung. Die Frühschicht ist da. Zeichnungen und Aufträge lassen sich nicht öffnen.',
      'The computer in the design office shows a ransom note. The early shift is in. Drawings and work orders will not open.',
    ),
    question: b('Schicken Sie die Frühschicht nach Hause?', 'Do you send the early shift home?'),
  },
  {
    time: '6:45',
    name: b('Handwerk', 'Trades'),
    at: b('im Handwerk', 'at the trades business'),
    sender: b('Ihr Baustoffhändler', 'Your building supplier'),
    subject: b('Material verspätet, neuer Termin im Anhang', 'Material delayed, new date attached'),
    scene: b(
      'Auf dem Rechner im Büro neben der Werkstatt steht eine Lösegeldforderung. Die Teams sitzen im Wagen. Auf dem Tablet steht keine Adresse.',
      'The computer in the office next to the workshop shows a ransom note. The crews are in their vans. The tablet shows no address.',
    ),
    question: b('Wer erreicht die Kunden von heute, wenn die Nummern weg sind?', 'Who reaches today’s customers if the numbers are gone?'),
  },
  {
    time: '7:30',
    name: b('Arztpraxis', 'GP practice'),
    at: b('in der Arztpraxis', 'at the GP practice'),
    sender: b('Ihr Labor', 'Your laboratory'),
    subject: b('Laborbefund zur Durchsicht', 'Lab results for review'),
    scene: b(
      'Auf dem Rechner am Empfang steht eine Lösegeldforderung. Das Wartezimmer füllt sich. Termine und Akten bleiben zu.',
      'The computer at reception shows a ransom note. The waiting room is filling up. Appointments and records stay locked.',
    ),
    question: b('Wen behandeln Sie ohne Akte?', 'Who do you treat without a record?'),
  },
  {
    time: '8:00',
    name: b('Steuerkanzlei', 'Tax advisers'),
    at: b('in der Steuerkanzlei', 'at the tax firm'),
    sender: b('Finanzamt', 'Tax office'),
    subject: b('Bescheid im Anhang, bitte Frist beachten', 'Assessment attached, please note the deadline'),
    scene: b(
      'Auf dem Rechner im Sekretariat steht eine Lösegeldforderung. Heute läuft eine Frist ab. Die Daten der Mandanten sind verschlüsselt.',
      'The computer in the front office shows a ransom note. A deadline runs out today. The client files are encrypted.',
    ),
    question: b('Wann erfahren es Ihre Mandanten?', 'When do your clients find out?'),
  },
  {
    time: '8:15',
    name: b('Systemhaus', 'IT provider'),
    at: b('im Systemhaus', 'at the IT provider'),
    sender: b('Ihr Anbieter für Fernwartung', 'Your remote support vendor'),
    subject: b('Ihr Zugang läuft heute ab', 'Your access expires today'),
    scene: b(
      'Auf dem Rechner im Kundendienst steht eine Lösegeldforderung. Das Telefon klingelt. Drei Kunden melden dasselbe Problem.',
      'The computer on the support desk shows a ransom note. The phone rings. Three customers report the same problem.',
    ),
    question: b('Kappen Sie die Verbindung zu allen Kunden?', 'Do you cut the connection to every customer?'),
  },
  {
    time: '9:00',
    name: b('Einzelhandel', 'Retail'),
    at: b('im Einzelhandel', 'at the shop'),
    sender: b('Ihr Kassenanbieter', 'Your till supplier'),
    subject: b('Ihre Kassenlizenz läuft heute ab', 'Your till licence expires today'),
    scene: b(
      'Auf dem Rechner im Büro der Filiale steht eine Lösegeldforderung. Die Tür ist auf. Die Kassen bleiben zu.',
      'The computer in the back office of the shop shows a ransom note. The doors are open. The tills are not.',
    ),
    question: b('Verkaufen Sie mit Stift und Papier weiter?', 'Do you keep selling with pen and paper?'),
  },
];

export const home = {
  clocks,
  thereLink: b('Sie waren dabei? Weiter', 'Were you there? Continue'),

  picker: {
    heading: b('Wann fällt es bei Ihnen auf?', 'When would you notice?'),
    text: b(
      `Laut BSI trifft es nicht bestimmte Branchen oder Größen. Angegriffen wird, wo es am einfachsten geht. [BSI-Lagebericht 2026, Seite 76](${LINKS.bsiReport})`,
      `According to the BSI, Germany’s cyber security office, attacks do not target particular industries or sizes. They hit wherever it is easiest. [BSI report 2026, page 76 (German)](${LINKS.bsiReport})`,
    ),
    hint: b(
      'Wählen Sie Ihre Branche, dann stellt sich die Uhr um. Die Beispiele sind erfunden.',
      'Pick your industry and the clock changes. The examples are invented.',
    ),
  },

  firstMinute: {
    heading: b('Was in der ersten Minute hilft', 'What helps in the first minute'),
    steps: [
      {
        title: b('Netzwerkkabel ziehen, WLAN aus', 'Pull the network cable, wifi off'),
        text: b('Damit sich der Angriff nicht auf weitere Rechner ausbreitet.', 'So the attack cannot spread to other computers.'),
      },
      {
        title: b('Rechner anlassen', 'Leave the computer on'),
        text: b(
          'Beim Ausschalten können Spuren verloren gehen, die man für die Aufklärung braucht.',
          'Switching it off can destroy traces the investigation needs.',
        ),
      },
      {
        title: b('Hilfe rufen', 'Call for help'),
        text: b(
          'Die Nummer muss vorher feststehen, auch für nachts und das Wochenende.',
          'The number has to be settled beforehand, for nights and weekends too.',
        ),
      },
    ],
    source: b(`[Erste Hilfe des BSI, Seite 5](${LINKS.bsiFirstAid})`, `[BSI first aid guide, page 5 (German)](${LINKS.bsiFirstAid})`),
    then: b('Und dann müssen Sie entscheiden:', 'And then you have to decide:'),
  },

  weekend: {
    heading: b('Angefangen hat es am Freitag', 'It started on Friday'),
    click: b('14:40 Uhr', '2:40 pm'),
    clickText: b('ein Klick', 'one click'),
    seenText: b('Sie merken es', 'you notice'),
    hours: b('Stunden', 'hours'),
    alone: b('allein in Ihrem Netz', 'alone in your network'),
    days: [b('Freitag', 'Friday'), b('Samstag', 'Saturday'), b('Sonntag', 'Sunday'), b('Montag', 'Monday')],
    daysShort: [b('Fr', 'Fri'), b('Samstag', 'Saturday'), b('Sonntag', 'Sunday'), b('Mo', 'Mon')],
  },

  stage: {
    steps: [
      {
        title: b('Die E-Mail', 'The email'),
        text: b('Der Absender sieht vertraut aus. Er ist gefälscht.', 'The sender looks familiar. It is forged.'),
      },
      {
        title: b('Der Einbruch', 'The break-in'),
        text: b(
          'Ein veralteter Windows-Rechner genügt. Ich übernehme ihn vor Publikum, in meinem eigenen Testnetz.',
          'One outdated Windows computer is enough. I take it over in front of the audience, in my own test network.',
        ),
      },
      {
        title: b('Das Netz', 'The network'),
        text: b(
          'Drucker, Scanner, Telefonanlage: Was am Netz hängt, kann zum Einstieg werden.',
          'Printers, scanners, the phone system: anything connected can become a way in.',
        ),
      },
      {
        title: b('Ihr Schutz', 'Your protection'),
        text: b(
          'Danach zeige ich, was Angreifer aufhält. Ihre Gäste können fragen und mitmachen.',
          'Then I show what stops attackers. Your guests can ask questions and join in.',
        ),
      },
    ],
  },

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

  tryIt: {
    heading: b('Testen Sie sich selbst', 'Try it yourself'),
    text: b(
      'Prüfungen, Übungen und Spiele, alles kostenlos. Für den Anfang reichen zwei Minuten.',
      'Checks, exercises and games, all free. Two minutes are enough to start.',
    ),
    domain: b('Kann jemand E-Mails in Ihrem Namen verschicken?', 'Can someone send emails in your name?'),
    quiz: b('Erkennen Sie die gefälschte E-Mail?', 'Can you spot the forged email?'),
    quizLink: b('Phishing-Test starten', 'Start the phishing test'),
    breakLabel: b('Pause', 'Break'),
    game: b('Der Fuchs frisst Datenbits und flieht vor Viren.', 'The fox eats data bits and runs from viruses.'),
    gameLink: b('Fuchsjagd spielen', 'Play Fuchsjagd'),
  },
};
