import { b } from '../i18n.js';
import { GAMES, LINKS } from '../site.js';
import ballwechsel from '../assets/spiel-ballwechsel.webp';
import fuchsjagd from '../assets/spiel-fuchsjagd.webp';
import invaders from '../assets/spiel-neon-invaders.webp';
import steinschlag from '../assets/spiel-steinschlag.webp';

const tip = (title, text, button, by, href) => ({ title, text, button, by, href });
const item = (title, text, by, note, href) => ({ title, text, by, note, href });

/** Four amounts of time. `minutes` draws the bar to scale, `tip` is the suggestion, `phoneTip` replaces it where the first one needs a computer. */
const times = [
  {
    clock: '0:02',
    minutes: 2,
    name: b('2 Minuten', '2 minutes'),
    summary: b('Domain, Passwort, Datenleck, Betrugs-E-Mails', 'Domain, password, data leaks, scam emails'),
    tip: tip(
      b('Prüfen Sie Ihre Domain', 'Check your domain'),
      b(
        'Eintippen, ein paar Sekunden warten, Ergebnis lesen. Sie sehen, was schon gut ist und was noch fehlt.',
        'Type it in, wait a few seconds, read the result. You see what is already good and what is missing.',
      ),
      b('Domain prüfen', 'Check your domain'),
      b('Von meinem Team bei Reineke Technik', 'By my team at Reineke Technik, in German'),
      LINKS.scan,
    ),
    items: [
      item(
        b('Domain-Check', 'Domain check'),
        b(
          'Zeigt, ob Ihre E-Mails vor Fälschung geschützt sind und wie gut Ihre Website abgesichert ist.',
          'Shows whether your emails are protected against forgery and how well your website is secured.',
        ),
        b('Reineke Technik, mein Team', 'Reineke Technik, my team'),
        b('Deutsch, ohne Anmeldung', 'German, no sign-up'),
        LINKS.scan,
      ),
      item(
        'Passwortcheck',
        b(
          'Zeigt, wie leicht sich ein Passwort erraten lässt. Auch B3tt statt Bett fällt auf.',
          'Shows how easy a password is to guess. Swapping letters for numbers won’t fool it.',
        ),
        b('Datenschutzbeauftragte des Kantons Zürich', 'Data protection office of the canton of Zurich'),
        b('Deutsch und Englisch, bitte nicht das echte Passwort eintippen', 'German and English, please don’t type in your real one'),
        LINKS.passwordCheck,
      ),
      item(
        'Identity Leak Checker',
        b(
          'Steht Ihre E-Mail-Adresse in einem bekannten Datenleck? Die Antwort kommt per E-Mail.',
          'Is your email address in a known data leak? The answer comes by email.',
        ),
        b('Hasso-Plattner-Institut', 'Hasso Plattner Institute'),
        b('Deutsch und Englisch, ohne Konto', 'German and English, no account'),
        LINKS.leakChecker,
      ),
      item(
        'Phishing-Radar',
        b('Welche Betrugs-E-Mails gerade unterwegs sind.', 'Which scam emails are going round right now.'),
        b('Verbraucherzentrale', 'German consumer advice centre'),
        b('Deutsch, ohne Anmeldung', 'German, no sign-up'),
        LINKS.phishingRadar,
      ),
    ],
  },
  {
    clock: '0:20',
    minutes: 20,
    name: b('20 Minuten', '20 minutes'),
    summary: b('Phishing-Test, Firmen-Check, Notfallkarte', 'Phishing test, company check, emergency card'),
    tip: tip(
      b('Erkennen Sie die gefälschte E-Mail?', 'Can you spot the forged email?'),
      b(
        'Der Test zeigt echte und gefälschte Nachrichten. Nach jeder Antwort sehen Sie, woran man den Unterschied merkt.',
        'The test shows real and forged messages. After each answer you see how to tell them apart.',
      ),
      b('Test starten', 'Start the test'),
      b('Von Jigsaw, einem Team von Google', 'By Jigsaw, a team at Google'),
      LINKS.phishingQuiz,
    ),
    items: [
      item(
        b('Phishing-Test', 'Phishing test'),
        b('Echt oder gefälscht? Mit Auflösung nach jeder Nachricht.', 'Real or forged? With the answer after every message.'),
        b('Jigsaw, ein Team von Google', 'Jigsaw, a team at Google'),
        b('Deutsch und Englisch, Google setzt Cookies', 'German and English, Google sets cookies'),
        LINKS.phishingQuiz,
      ),
      item(
        'VdS Quick-Check',
        b(
          'Fragen zu Ihrem Unternehmen. Am Ende sehen Sie in Grün, Gelb und Rot, wo es fehlt.',
          'Questions about your company. At the end, green, yellow and red show you what is missing.',
        ),
        b('VdS Schadenverhütung', 'VdS, a German testing body'),
        b('Deutsch und Englisch, fragt für den Bericht nach Firmendaten', 'German and English, asks for company details for the report'),
        LINKS.vds,
      ),
      item(
        b('IT-Notfallkarte', 'IT emergency card'),
        b('Nummer eintragen, ausdrucken, neben die Telefone hängen.', 'Fill in the number, print it, put it up next to the phones.'),
        b('BSI', 'BSI, Germany’s cyber security office'),
        b('Mehrere Sprachen, ohne Anmeldung', 'Several languages, no sign-up'),
        LINKS.bsiCard,
      ),
    ],
  },
  {
    clock: '1:00',
    minutes: 60,
    name: b('1 Stunde', '1 hour'),
    summary: b('Zwei Spiele und ein Podcast', 'An exercise, a card game, a podcast'),
    tip: tip(
      b('Spielen Sie den Ernstfall durch', 'Rehearse the emergency'),
      b(
        'Ihre Firma wird angegriffen, und Sie entscheiden, was zu tun ist. Ein Spiel im Stil alter Videospiele.',
        'Your team sits around a table while someone reads out what is happening. What do you do?',
      ),
      b('Spiel öffnen', 'Choose an exercise'),
      b('Von der TH Köln, läuft nur am Computer und lädt etwas länger', 'By the UK’s National Cyber Security Centre'),
      LINKS.exercise,
    ),
    phoneTip: tip(
      b('Hören Sie, was ein Angriff anrichtet', 'Listen to a true hacker story'),
      b(
        '2021 legen Hacker die Verwaltung von Anhalt-Bitterfeld lahm. Der Landkreis ruft den Katastrophenfall aus, für 210 Tage.',
        'Darknet Diaries tells true stories about hackers, break-ins and fraud.',
      ),
      b('Podcast anhören', 'Listen to the podcast'),
      b('Vom MDR, sechs Folgen von rund 50 Minuten', 'By Jack Rhysider, about an hour per episode'),
      LINKS.podcast,
    ),
    items: [
      item(
        b('ReACD', 'Exercise in a Box'),
        b('Ein Angriff läuft, und Sie müssen reagieren. Mit Pixelgrafik wie früher.', 'Tabletop exercises, including a ransomware attack.'),
        b('TH Köln', 'NCSC, the UK’s National Cyber Security Centre'),
        b('Deutsch, nur am Computer, wird noch ausgebaut', 'English, materials to download'),
        LINKS.exercise,
      ),
      item(
        b('SecurityCards', 'Backdoors & Breaches'),
        b(
          'Sie leiten eine erfundene Firma. Jede Woche passiert etwas, und Sie entscheiden, wofür Sie Geld ausgeben.',
          'A card game: one person makes up the attack, the others have to work out what happened.',
        ),
        b('Hochschule Aalen', 'Black Hills Information Security'),
        b('Deutsch, ohne Anmeldung, nur am Computer', 'English, no account'),
        LINKS.cards,
      ),
      item(
        b('Deutschlands erste Cyberkatastrophe', 'Darknet Diaries'),
        b(
          'Hacker legen die Verwaltung eines Landkreises lahm. 210 Tage lang gilt der Katastrophenfall.',
          'True stories about hackers, break-ins and fraud, told like a thriller.',
        ),
        b('MDR Sachsen-Anhalt', 'Jack Rhysider'),
        b('Podcast auf Deutsch, sechs Folgen von rund 50 Minuten', 'Podcast in English, about an hour per episode'),
        LINKS.podcast,
      ),
    ],
  },
  {
    clock: '3:00',
    minutes: 180,
    name: b('Ein Abend', 'An evening'),
    summary: b('Krimi, Geheimschriften und ein Kurs', 'A detective game, puzzles, a course'),
    tip: tip(
      b('Überführen Sie einen Hacker', 'Catch a hacker'),
      b(
        'Sie durchsuchen die Akten zum Fall, bis Sie den Täter haben. Die Befehle dafür werden erklärt.',
        'KC7 is a detective game: someone has broken in, and you follow the traces. There is a case for beginners.',
      ),
      b('Fall übernehmen', 'Take the case'),
      b('Vom Schülerlabor des Helmholtz-Zentrums CISPA, für Schulen und privat', 'By the KC7 Foundation'),
      LINKS.detective,
    ),
    phoneTip: tip(
      b('Lernen Sie die Tricks der Betrüger kennen', 'Learn how the scams work'),
      b(
        'Kurze Videos und Quizfragen, von Phishing bis Deepfakes. Der ganze Kurs dauert rund drei Stunden, jede Lektion geht auch einzeln.',
        'Short videos and quiz questions, from phishing to deepfakes. The whole course takes about three hours, or you pick single lessons.',
      ),
      b('Kurs öffnen', 'Open the course'),
      b('SecAware.nrw, von zwei Hochschulen aus Nordrhein-Westfalen', 'SecAware.nrw, by two universities in North Rhine-Westphalia'),
      LINKS.course,
    ),
    items: [
      item(
        b('Finde den Hacker', 'KC7'),
        b(
          'Ein Kriminalfall für die Kommandozeile, mit Polizeibericht, Fahrzeugliste und Befragungen.',
          'A detective game. You solve a break-in by following the traces.',
        ),
        b('Schülerlabor des Helmholtz-Zentrums CISPA', 'KC7 Foundation'),
        b('Deutsch, ohne Anmeldung, nur privat oder in der Schule', 'English, guests cannot save their progress'),
        LINKS.detective,
      ),
      item(
        b('MysteryTwister', 'Bandit'),
        b(
          'Geheimschriften zum Knacken. Für die ersten reichen Stift und Papier.',
          'Puzzles for the command line. The first is easy, then each level gets harder.',
        ),
        b('CrypTool, ein Projekt deutscher Universitäten', 'OverTheWire'),
        b('Deutsch und Englisch, Konto zum Einreichen', 'English, no account'),
        LINKS.puzzles,
      ),
      item(
        'SecAware.nrw',
        b(
          'Ein Kurs mit kurzen Videos und Quizfragen, von Phishing bis Deepfakes.',
          'A course with short videos and quiz questions, from phishing to deepfakes.',
        ),
        b('Westfälische Hochschule und FH Dortmund', 'Westfälische Hochschule and FH Dortmund'),
        b('Deutsch und Englisch, ohne Anmeldung, Beispiele aus der Hochschule', 'German and English, no sign-up, examples from university life'),
        LINKS.course,
      ),
    ],
  },
];

export const resources = {
  heading: b('Wie viel Zeit haben Sie?', 'How much time do you have?'),
  lead: b(
    'Hier finden Sie Prüfungen, Übungen und Spiele rund um Cybersicherheit. Alles ist kostenlos und danach sortiert, wie lange es dauert.',
    'Checks, exercises and games about cyber security. Everything is free and sorted by how long it takes.',
  ),
  emergencyLink: b('Angriff läuft gerade? Zur ersten Hilfe', 'Under attack right now? Go to first aid'),
  times,

  domain: {
    heading: b('Kann jemand E-Mails in Ihrem Namen verschicken?', 'Can someone send emails in your name?'),
    text: b(
      'Fehlt Ihrer Domain ein Schutz namens DMARC, kann jeder sie als Absender eintragen. Der Domain-Check zeigt, wie es bei Ihnen aussieht.',
      'If your domain lacks a safeguard called DMARC, anyone can use it as the sender. The domain check shows where you stand.',
    ),
    by: b(
      'Ein Werkzeug meines Teams bei Reineke Technik. Kostenlos und ohne Anmeldung.',
      'A tool by my team at Reineke Technik. Free, no sign-up. The page is in German.',
    ),
    checks: [
      {
        title: b('Ihre E-Mails', 'Your emails'),
        text: b('Wer darf in Ihrem Namen schreiben, und was passiert mit Fälschungen?', 'Who may write in your name, and what happens to forgeries?'),
      },
      {
        title: b('Ihre Website', 'Your website'),
        text: b('Welche Schutzregeln gibt sie dem Browser mit? Dafür gibt es eine Note:', 'Which safety rules does it give the browser? You get a grade:'),
        grades: b('Notenskala von A plus bis F', 'Grades from A plus to F'),
      },
      {
        title: b('Ihr Eintrag im Netz', 'Your address record'),
        text: b('Sind die Angaben zu Ihrer Domain gegen Fälschung gesichert?', 'Are the records behind your domain protected against forgery?'),
      },
    ],
    note: b(
      'Prüfen Sie nur Ihre eigene Domain. Das Ergebnis für die Website ist bei Mozilla öffentlich einsehbar.',
      'Only check your own domain. The website result is publicly visible at Mozilla.',
    ),
  },

  list: {
    heading: b('Die ganze Liste', 'The full list'),
    columns: [b('Was Sie bekommen', 'What you get'), b('Von wem', 'Who runs it'), b('Gut zu wissen', 'Good to know')],
  },

  live: {
    heading: b('Angriffe, live', 'Attacks, live'),
    text: b('Für alle, die sagen: „Uns greift doch keiner an.“', 'For everyone who says: “Nobody would attack us.”'),
    clock: '24/7',
    name: b('rund um die Uhr', 'around the clock'),
    items: [
      item(
        'Sicherheitstacho',
        b(
          'Die Telekom stellt Attrappen ins Netz. Hier sehen Sie live, wie sie angegriffen werden.',
          'Deutsche Telekom puts decoys on the internet. Here you can watch them being attacked, live.',
        ),
        'Deutsche Telekom Security',
        b('Deutsch und Englisch, ohne Anmeldung', 'German and English, no sign-up'),
        LINKS.telekomMap,
      ),
      item(
        b('Cyberangriffe in Deutschland', 'Cyber attacks in Germany'),
        b(
          'Welche Unternehmen und Behörden es zuletzt getroffen hat, mit Datum, Branche und Ort.',
          'Which companies and public bodies were hit most recently, with date, industry and place.',
        ),
        'KonBriefing Research',
        b('Deutsch und Englisch, ohne Anmeldung', 'German and English, no sign-up'),
        LINKS.konbriefing,
      ),
      item(
        'ransomware.live',
        b(
          'Wen Erpresserbanden weltweit als ihre Opfer nennen, laufend ergänzt.',
          'Who ransomware gangs around the world name as their victims, updated all the time.',
        ),
        b('Julien Mousqueton, privates Projekt', 'Julien Mousqueton, a personal project'),
        b('Englisch, Angaben der Erpresser, nicht geprüft', 'English, claims by the gangs, not verified'),
        LINKS.ransomwareLive,
      ),
    ],
    note: b(
      'Zuletzt geprüft am 28. Dezember 2026. Die Zeiten sind grob geschätzt. Bis auf den Domain-Check sind es fremde Angebote. Dass ich sie empfehle, heißt nicht, dass die Anbieter mich empfehlen.',
      'Last checked on 28 December 2026. Times are rough estimates. Apart from the domain check, these are other people’s offers. That I recommend them does not mean they recommend me.',
    ),
  },

  emergency: {
    heading: b('Schon passiert?', 'Already happened?'),
    text: b(
      'Netzwerkkabel ziehen, WLAN aus, Rechner anlassen. Dann holen Sie Hilfe.',
      'Pull the network cable, turn off wifi, leave the computer on. Then get help.',
    ),
    team: b('Mein Team erreichen Sie unter', 'You can reach my team on'),
    items: [
      {
        title: b('Was jetzt zu tun ist', 'What to do now'),
        text: b('Schritt für Schritt, vom BSI.', 'Step by step, from the BSI (in German).'),
        href: LINKS.bsiIncident,
      },
      {
        title: b('Polizei einschalten', 'Call in the police'),
        text: b(
          'Jedes Bundesland hat eine eigene Ansprechstelle für Unternehmen.',
          'Every German state has its own contact point for companies (in German).',
        ),
        href: LINKS.police,
      },
      {
        title: b('Fachleute finden', 'Find specialists'),
        text: b(
          'Notfallhilfe von CYBERsicher. Die Suche ist kostenlos, der Einsatz oft nicht.',
          'Emergency help by CYBERsicher (in German). Searching is free, the work often is not.',
        ),
        href: LINKS.specialists,
      },
      {
        title: b('Dateien entschlüsseln', 'Decrypt files'),
        text: b(
          'Gegen manche Erpressungssoftware gibt es kostenlose Werkzeuge, gesammelt von Europol und Partnern.',
          'For some ransomware there are free tools, collected by Europol and partners.',
        ),
        href: LINKS.noMoreRansom,
      },
    ],
  },

  games: {
    heading: b('Vier Spiele für die Pause', 'Four games for your break'),
    text: b('Direkt im Browser, am Rechner und am Handy.', 'Right in the browser, on a computer or a phone.'),
    list: [
      {
        name: 'Fuchsjagd',
        text: b('Der Fuchs frisst Datenbits und flieht vor Viren.', 'The fox eats data bits and runs from viruses.'),
        alt: b('Spielszene aus Fuchsjagd: ein Fuchs im Labyrinth', 'Scene from Fuchsjagd: a fox in a maze'),
        image: fuchsjagd,
        href: GAMES.fuchsjagd,
      },
      {
        name: 'Neon Invaders',
        text: b('Unser Logo gegen eine ganze Flotte.', 'Our logo against a whole fleet.'),
        alt: b(
          'Spielszene aus Neon Invaders: das Reineke-Logo unter Reihen von Angreifern',
          'Scene from Neon Invaders: the Reineke logo below rows of invaders',
        ),
        image: invaders,
        href: GAMES.invaders,
      },
      {
        name: 'Steinschlag',
        text: b('Brocken zerschießen und nicht getroffen werden.', 'Shoot the rocks and don’t get hit.'),
        alt: b(
          'Spielszene aus Steinschlag: das Reineke-Logo zwischen Gesteinsbrocken',
          'Scene from Steinschlag: the Reineke logo between rocks',
        ),
        image: steinschlag,
        href: GAMES.steinschlag,
      },
      {
        name: 'Ballwechsel',
        text: b('Bis elf, allein oder zu zweit.', 'First to eleven, alone or against a friend.'),
        alt: b('Spielszene aus Ballwechsel: zwei Schläger und ein Ball', 'Scene from Ballwechsel: two paddles and a ball'),
        image: ballwechsel,
        href: GAMES.ballwechsel,
      },
    ],
  },

  booking: {
    heading: b('Ergebnis gelesen, Fragen offen?', 'Questions about your result?'),
    text: b(
      'Suchen Sie sich einen Termin aus. In 15 Minuten klären wir, was als Nächstes sinnvoll ist.',
      'Pick a time. In 15 minutes we work out what makes sense next.',
    ),
    call: b('Lieber anrufen?', 'Prefer to call?'),
  },
};
