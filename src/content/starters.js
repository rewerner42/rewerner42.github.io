import { b } from '../i18n.js';
import { LINKS } from '../site.js';

/** Three good tests to begin with. They stand on the home page and at the top of the list. */
export const starters = [
  {
    question: b('Kann jemand E-Mails in Ihrem Namen verschicken?', 'Can someone send emails in your name?'),
    button: b('Jetzt prüfen', 'Check now'),
    by: b(
      'Sie geben nur Ihre Internetadresse ein, zum Beispiel ihre-firma.de. Von meinem Team bei Reineke Technik.',
      'You only type in your domain, for example your-company.com. By my team at Reineke Technik, in German.',
    ),
    href: LINKS.scan,
  },
  {
    question: b('Erkennen Sie die gefälschte E-Mail?', 'Can you spot the fake email?'),
    button: b('Test starten', 'Start the test'),
    by: b(
      'Echte und gefälschte Nachrichten, mit Auflösung. Von Jigsaw, einem Team von Google.',
      'Real and fake messages, with the answers. By Jigsaw, a team at Google.',
    ),
    href: LINKS.phishingQuiz,
  },
  {
    question: b('Wie leicht ist ein Passwort zu erraten?', 'How easy is a password to guess?'),
    button: b('Passwort testen', 'Test a password'),
    by: b(
      'Von der Datenschutzbeauftragten des Kantons Zürich. Bitte nicht Ihr echtes Passwort eintippen.',
      'By the data protection office of the canton of Zurich. Please don’t type in your real password.',
    ),
    href: LINKS.passwordCheck,
  },
];
