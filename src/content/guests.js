import { b } from '../i18n.js';
import { LINKS } from '../site.js';

export const guests = {
  emergency: {
    heading: b('Läuft gerade ein Angriff?', 'Under attack right now?'),
    steps: [b('Netzwerkkabel ziehen, WLAN aus.', 'Pull the network cable, wifi off.'), b('Rechner anlassen.', 'Leave the computer on.')],
    call: b('Anrufen:', 'Call:'),
    bsi: b('Hilfe vom BSI', 'BSI guide (German)'),
    police: b('Polizei einschalten', 'Police (German)'),
  },

  heading: b('Ihre Liste für\u00a0Montag', 'Your list for\u00a0Monday'),
  lead: b(
    'Im Vortrag habe ich live gezeigt, wie Angreifer in Unternehmen hineinkommen. Diese sechs Punkte halten sie auf oder den Schaden klein.',
    'In the talk I showed live how attackers get into companies. These six points stop them or keep the damage small.',
  ),
  todo: b('Haken Sie ab, was bei Ihnen schon steht.', 'Tick off what you already have in place.'),
  missed: b('Nicht dabei gewesen? Das war zu sehen', 'Weren’t there? This is what you missed'),
  why: b('Darum hilft es', 'Why it helps'),
  good: b('Gute Antwort:', 'Good answer:'),
  bad: b('Hier nachhaken:', 'Ask again if you hear:'),
  copyRule: b('Regel kopieren', 'Copy the rule'),
  quote: b('„%“', '“%”'),
  status: [
    b('Punkt 1 schaffen Sie noch heute.', 'You can do point 1 today.'),
    b('Der Anfang ist gemacht.', 'You have made a start.'),
    b('Zwei stehen, vier fehlen noch.', 'Two in place, four to go.'),
    b('Die Hälfte steht.', 'Half of it is in place.'),
    b('Nur noch zwei.', 'Only two left.'),
    b('Einer fehlt noch.', 'One left.'),
    b('Alles erledigt. Wer jetzt kommt, muss sich anstrengen.', 'All done. Anyone who tries now has to work for it.'),
  ],
  notSaved: b(
    'Gespeichert wird nichts. Wenn Sie die Seite schließen, sind die Häkchen weg.',
    'Nothing is saved. Close the page and the ticks are gone.',
  ),

  groups: [
    {
      heading: b('Drei Aufgaben für Sie', 'Three jobs for you'),
      items: [
        {
          title: b('Nummer aufhängen', 'Put up the number'),
          text: b(
            'Wen rufen Ihre Leute im Notfall an, auch nachts und am Wochenende? Schreiben Sie die Nummer auf Papier, denn im Ernstfall bleibt der Bildschirm dunkel.',
            'Who do your people call in an emergency, even at night and at the weekend? Write the number on paper, because in an emergency the screen stays dark.',
          ),
          why: b('Im Ernstfall weiß jeder sofort, wen er anruft.', 'In an emergency, everyone knows straight away who to call.'),
          link: { label: b('Notfallkarte des BSI zum Ausdrucken', 'BSI emergency card to print'), href: LINKS.bsiCard },
        },
        {
          title: b('Krisenleitung bestimmen', 'Name a crisis lead'),
          text: b(
            'Wer führt, wenn es ernst wird, und wer vertritt? Das BSI rät zu jemandem aus der Leitung, nach Möglichkeit nicht zum Kopf des Unternehmens.',
            'Who leads when it gets serious, and who stands in? The BSI, Germany’s cyber security office, advises someone from management, if possible not the head of the company.',
          ),
          why: b('Eine Person entscheidet, statt dass alle durcheinanderreden.', 'One person decides, instead of everyone talking at once.'),
          link: { label: b('Erste Hilfe des BSI, Seite 9', 'BSI first aid guide, page 9 (German)'), href: LINKS.bsiFirstAid },
        },
        {
          title: b('Sicherung testen', 'Test the backup'),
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
          title: b('Welche Geräte bekommen keine Updates mehr?', 'Which devices no longer get updates?'),
          good: b('„Hier ist die Liste. Diese drei trennen wir vom Netz.“', '“Here is the list. We are taking these three off the network.”'),
          bad: b('„Da müsste ich nachsehen.“', '“I would have to check.”'),
          why: b(
            'Über alte Geräte kommt man am leichtesten hinein. Was Sie kennen, können Sie vom Netz nehmen.',
            'Old devices are the easiest way in. Once you know them, you can take them off the network.',
          ),
        },
        {
          title: b('Liegt eine Sicherung getrennt vom Netz?', 'Is one backup kept off the network?'),
          good: b('„Ja. Getestet haben wir sie zuletzt vor vier Wochen.“', '“Yes. We last tested it four weeks ago.”'),
          bad: b('„Die läuft jede Nacht automatisch.“', '“It runs automatically every night.”'),
          why: b(
            'Eine Sicherung am Netz kann beim Angriff mit verschlüsselt werden.',
            'A backup on the network can be encrypted along with everything else.',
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
          why: b('Dann reicht eine gefälschte E-Mail allein nicht mehr.', 'Then a forged email on its own is no longer enough.'),
        },
      ],
    },
  ],

  help: {
    heading: b('Allein zu viel?', 'Too much on your own?'),
    text: b('Mein Team bei Reineke Technik geht die Liste mit Ihnen durch.', 'My team at Reineke Technik will go through the list with you.'),
    sharp: b(
      'Sie waren auf der Sharp Innovation Tour? Dann fragen Sie bitte Ihre Ansprechperson bei Sharp.',
      'Were you at the Sharp Innovation Tour? Then please ask your contact at Sharp.',
    ),
  },
  forward: {
    heading: b('Liste weitergeben', 'Pass the list on'),
    text: b(
      'An Ihre Stellvertretung, Ihre IT und die Buchhaltung. Die E-Mail ist schon geschrieben.',
      'To your deputy, your IT and accounting. The email is already written.',
    ),
    button: b('Liste per E-Mail schicken', 'Send the list by email'),
    subject: b('Unsere Liste für Montag', 'Our list for Monday'),
    body: b(
      [
        'Drei Aufgaben für die Leitung',
        '1. Nummer für den Notfall aufhängen',
        '2. Krisenleitung und Vertretung bestimmen',
        '3. Eine Datei von letzter Woche zurückholen lassen',
        '',
        'Zwei Fragen an die IT',
        '4. Welche Geräte bekommen keine Updates mehr?',
        '5. Liegt eine Sicherung getrennt vom Netz?',
        '',
        'Eine Regel für die Buchhaltung',
        '6. Neue Bankverbindung oder eilige Überweisung? Erst anrufen, unter der Nummer, die wir schon haben.',
        '',
        'Zum Nachlesen: https://wernerfrancisreineke.com/dabei/',
      ].join('\n'),
      [
        'Three jobs for management',
        '1. Put up the emergency number',
        '2. Name a crisis lead and a stand-in',
        '3. Have a file from last week restored',
        '',
        'Two questions for IT',
        '4. Which devices no longer get updates?',
        '5. Is one backup kept off the network?',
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
      'Drei Vorführungen, alle live. So gehen auch echte Angreifer vor: reinkommen, umschauen, Geld machen.',
      'Three demonstrations, all live. Real attackers work the same way: get in, look around, make money.',
    ),
    demos: [
      {
        title: b('Die gefälschte E-Mail', 'The forged email'),
        text: b(
          'Der Absender sah vertraut aus, geschickt habe ich sie. Dagegen helfen Punkt 6 und ein Schutz namens DMARC.',
          'The sender looked familiar. I was the one who sent it. Point 6 helps, and so does a safeguard called DMARC.',
        ),
      },
      {
        title: b('Der Einbruch', 'The break-in'),
        text: b(
          'Ich habe einen Rechner übernommen, dem ein Update fehlte. Dagegen helfen Punkt 3, 4 und 5.',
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
    heading: b('Als Nächstes: 2 Minuten für Ihre Domain', 'Next: 2 minutes for your domain'),
    text: b(
      'Kann jemand E-Mails in Ihrem Namen verschicken? Der Domain-Check meines Teams zeigt es Ihnen, kostenlos und ohne Anmeldung.',
      'Can someone send emails in your name? My team’s domain check tells you, free and without signing up. The page is in German.',
    ),
  },
};
