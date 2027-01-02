import { b } from '../i18n.js';
import { LINKS } from '../site.js';

/** The checklist. `title` is the line to tick off, `heading` replaces it where the group already says who is asked. */
export const guests = {
  heading: b('Checkliste zum Vortrag', 'Checklist from the talk'),
  lead: b(
    'Diese sechs Punkte halten Hacker auf oder begrenzen den Schaden. Sie helfen auch, wenn Sie nicht im Vortrag waren.',
    'These six points stop hackers or limit the damage. They help even if you have not seen the talk.',
  ),
  forwardButton: b('Checkliste weiterleiten', 'Forward the checklist'),
  recapLink: b('Was im Vortrag zu sehen war', 'What the talk showed'),
  todo: b('Haken Sie ab, was bei Ihnen schon erledigt ist', 'Tick off what you have already done'),
  status: [
    b('Noch ist nichts abgehakt. Punkt 1 schaffen Sie noch heute.', 'Nothing ticked yet. You can do point 1 today.'),
    b('Einer von sechs ist erledigt. Der Anfang ist gemacht.', 'One of six is done. You have made a start.'),
    b('Zwei von sechs sind erledigt.', 'Two of six are done.'),
    b('Die Hälfte ist erledigt.', 'Half of them are done.'),
    b('Vier von sechs sind erledigt. Nur noch zwei.', 'Four of six are done. Only two left.'),
    b('Fünf von sechs sind erledigt. Einer fehlt noch.', 'Five of six are done. One left.'),
    b('Alles erledigt. So haben es Hacker schwer.', 'All done. That makes it hard for hackers.'),
  ],
  notSaved: b(
    'Gespeichert wird nichts. Wenn Sie die Seite schließen, sind die Häkchen weg.',
    'Nothing is saved. Close the page and the ticks are gone.',
  ),

  bsi: b('Hilfe vom BSI', 'BSI guide (German)'),
  police: b('Polizei einschalten', 'Police (German)'),

  details: b('Die sechs Punkte erklärt', 'The six points explained'),
  why: b('Darum hilft es', 'Why it helps'),
  good: b('Gute Antwort:', 'Good answer:'),
  bad: b('Hier nachhaken:', 'Ask again if you hear:'),
  copyRule: b('Regel kopieren', 'Copy the rule'),
  quote: b('„%“', '“%”'),

  groups: [
    {
      heading: b('Drei Aufgaben für Sie', 'Three jobs for you'),
      items: [
        {
          title: b('Notfallnummer aushängen', 'Put up an emergency number'),
          text: b(
            'Wen rufen Ihre Leute im Notfall an, auch nachts und am Wochenende? Schreiben Sie die Nummer auf Papier, denn nach einem Angriff bleibt der Bildschirm vielleicht dunkel.',
            'Who do your people call in an emergency, even at night and at the weekend? Write the number on paper, because after an attack the screen may stay dark.',
          ),
          why: b('Im Notfall weiß jeder sofort, wen er anruft.', 'In an emergency, everyone knows straight away who to call.'),
          link: { label: b('Notfallkarte des BSI zum Ausdrucken', 'BSI emergency card to print'), href: LINKS.bsiCard },
        },
        {
          title: b('Festlegen, wer im Notfall entscheidet', 'Decide who is in charge in an emergency'),
          text: b(
            'Wer entscheidet, wenn es ernst wird, und wer vertritt? Das Bundesamt für Sicherheit in der Informationstechnik (BSI) rät zu jemandem aus der Leitung, nach Möglichkeit nicht zum Kopf des Unternehmens.',
            'Who decides when it gets serious, and who stands in? The BSI, Germany’s cyber security office, advises someone from management, if possible not the head of the company.',
          ),
          why: b('Eine Person entscheidet, statt dass alle durcheinanderreden.', 'One person decides, instead of everyone talking at once.'),
          link: { label: b('Erste Hilfe des BSI, Seite 9', 'BSI first aid guide, page 9 (German)'), href: LINKS.bsiFirstAid },
        },
        {
          title: b('Prüfen, ob die Datensicherung funktioniert', 'Check that the data backup works'),
          text: b(
            'Lassen Sie sich eine Datei von letzter Woche zurückholen und schauen Sie dabei zu. Fragen Sie, wie lange das für das ganze Unternehmen dauert.',
            'Have someone restore a file from last week while you watch. Ask how long it would take for the whole company.',
          ),
          why: b(
            'Sie wissen, dass Sie Ihre Daten zurückbekommen. Dann haben Erpresser weniger in der Hand.',
            'You know you can get your data back. That gives blackmailers less to threaten you with.',
          ),
        },
      ],
    },
    {
      heading: b('Zwei Fragen an Ihre IT', 'Two questions for your IT'),
      items: [
        {
          title: b('Die IT fragen: Welche Geräte bekommen keine Updates mehr?', 'Ask your IT: which devices no longer get updates?'),
          heading: b('Welche Geräte bekommen keine Updates mehr?', 'Which devices no longer get updates?'),
          good: b('„Hier ist die Liste. Diese drei trennen wir vom Netz.“', '“Here is the list. We are taking these three off the network.”'),
          bad: b('„Da müsste ich nachsehen.“', '“I would have to check.”'),
          why: b(
            'Über alte Geräte kommen Hacker am leichtesten hinein. Was Sie kennen, können Sie vom Netz nehmen.',
            'Old devices are the easiest way in for hackers. Once you know them, you can take them off the network.',
          ),
        },
        {
          title: b(
            'Die IT fragen: Liegt eine Kopie der Daten getrennt vom Firmennetz?',
            'Ask your IT: is one copy of the data kept off the company network?',
          ),
          heading: b('Liegt eine Kopie der Daten getrennt vom Firmennetz?', 'Is one copy of the data kept off the company network?'),
          good: b('„Ja. Getestet haben wir sie zuletzt vor vier Wochen.“', '“Yes. We last tested it four weeks ago.”'),
          bad: b('„Die Sicherung läuft jede Nacht automatisch.“', '“The backup runs automatically every night.”'),
          why: b(
            'Eine Kopie im Firmennetz können Hacker beim Angriff mit sperren.',
            'Hackers can lock a copy on the company network along with everything else.',
          ),
        },
      ],
    },
    {
      heading: b('Eine Regel für die Buchhaltung', 'One rule for accounting'),
      items: [
        {
          title: b('Erst anrufen, dann überweisen', 'Call first, then pay'),
          rule: b(
            'Neue Bankverbindung oder eilige Überweisung? Erst anrufen, unter der Nummer, die wir schon haben. Das gilt auch, wenn die E-Mail von mir kommt.',
            'New bank details or an urgent transfer? Call first, on the number we already have. That applies even if the email comes from me.',
          ),
          why: b('Dann reicht eine gefälschte E-Mail allein nicht mehr.', 'Then a fake email on its own is no longer enough.'),
        },
      ],
    },
  ],

  help: {
    heading: b('Brauchen Sie Hilfe dabei?', 'Would you like help with it?'),
    text: b('Mein Team bei Reineke Technik geht die Checkliste mit Ihnen durch.', 'My team at Reineke Technik will go through the checklist with you.'),
    sharp: b(
      'Sie waren auf der Sharp Innovation Tour? Dann fragen Sie bitte Ihre Ansprechperson bei Sharp.',
      'Were you at the Sharp Innovation Tour? Then please ask your contact at Sharp.',
    ),
  },
  forward: {
    heading: b('Checkliste weitergeben', 'Pass the checklist on'),
    text: b(
      'An Ihre Stellvertretung, Ihre IT und die Buchhaltung. Die E-Mail ist schon geschrieben.',
      'To your deputy, your IT and accounting. The email is already written.',
    ),
    button: b('Checkliste per E-Mail schicken', 'Send the checklist by email'),
    subject: b('Unsere Checkliste gegen Hackerangriffe', 'Our checklist against cyber attacks'),
    body: b(
      [
        'Drei Aufgaben für die Leitung',
        '1. Notfallnummer aushängen',
        '2. Festlegen, wer im Notfall entscheidet und wer vertritt',
        '3. Prüfen, ob die Datensicherung funktioniert: eine Datei von letzter Woche zurückholen lassen',
        '',
        'Zwei Fragen an die IT',
        '4. Welche Geräte bekommen keine Updates mehr?',
        '5. Liegt eine Kopie der Daten getrennt vom Firmennetz?',
        '',
        'Eine Regel für die Buchhaltung',
        '6. Neue Bankverbindung oder eilige Überweisung? Erst anrufen, unter der Nummer, die wir schon haben.',
        '',
        'Zum Nachlesen: https://wernerfrancisreineke.com/dabei/',
      ].join('\n'),
      [
        'Three jobs for management',
        '1. Put up an emergency number',
        '2. Decide who is in charge in an emergency and who stands in',
        '3. Check that the data backup works: have a file from last week restored',
        '',
        'Two questions for IT',
        '4. Which devices no longer get updates?',
        '5. Is one copy of the data kept off the company network?',
        '',
        'One rule for accounting',
        '6. New bank details or an urgent transfer? Call first, on the number we already have.',
        '',
        'Read it again: https://wernerfrancisreineke.com/en/guests/',
      ].join('\n'),
    ),
  },

  recap: {
    heading: b('Was im Vortrag zu sehen war', 'What the talk showed'),
    text: b(
      'Drei Vorführungen, alle live. So gehen auch echte Hacker vor: Sie brechen ein, sehen sich um und machen daraus Geld.',
      'Three demonstrations, all live. Real hackers work the same way: they break in, look around and turn it into money.',
    ),
    demos: [
      {
        title: b('Die gefälschte E-Mail', 'The fake email'),
        text: b(
          'Der Absender sah vertraut aus, in Wahrheit habe ich sie geschickt. Dagegen helfen Punkt 6 und ein Schutz namens DMARC.',
          'The sender looked familiar. In fact, I sent it. Point 6 helps, and so does a safeguard called DMARC.',
        ),
      },
      {
        title: b('Der Hackerangriff', 'The cyber attack'),
        text: b(
          'Ich habe einen Computer übernommen, dem ein Update fehlte. Dagegen helfen Punkt 3, 4 und 5.',
          'I took over a computer that was missing an update. Points 3, 4 and 5 help.',
        ),
      },
      {
        title: b('Das Passwort', 'The password'),
        text: b(
          'Kurze und häufige Passwörter sind schnell erraten. Lange halten besser, am besten mit einer zweiten Bestätigung am Handy.',
          'Short and common passwords are quickly guessed. Long ones hold up better, ideally with a second confirmation on your phone.',
        ),
      },
    ],
  },

  next: {
    heading: b('Kann jemand E-Mails in Ihrem Namen verschicken?', 'Can someone send emails in your name?'),
    text: b(
      'Ein Test meines Teams zeigt es Ihnen in zwei Minuten, kostenlos und ohne Anmeldung.',
      'A test by my team shows you in two minutes, free and without signing up. The page is in German.',
    ),
  },
};
