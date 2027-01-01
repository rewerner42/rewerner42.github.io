import { b } from '../i18n.js';
import { LINKS } from '../site.js';

/** Order and parts follow the real slides. The three demonstrations run live. */
export const talk = {
  lead: b(
    'Ihre Gäste sehen live, wie Angreifer vorgehen: von der gefälschten E-Mail bis zum übernommenen Rechner. Danach zeige ich, was davor schützt.',
    'Your guests see live how attackers work, from the forged email to the computer they take over. Then I show what protects against it.',
  ),
  invitationLink: b('Text für Ihre Einladung', 'Text for your invitation'),
  facts: [
    { title: b('45 Minuten', '45 minutes'), text: b('danach Fragen', 'then questions') },
    { title: b('Ohne Vorwissen', 'No background needed'), text: b('für Geschäftsführung, Inhaber und Führungskräfte', 'for managing directors, owners and managers') },
    { title: b('Drei Vorführungen', 'Three demonstrations'), text: b('alles live: E-Mail, Einbruch, Passwort', 'all live: email, break-in, password') },
    { title: b('Deutsch oder Englisch', 'German or English'), text: b('ganz wie Sie es brauchen', 'whichever you need') },
  ],

  program: {
    heading: b('Das passiert auf der Bühne', 'What happens on stage'),
    legend: b('Rot: läuft live', 'Red: runs live'),
    live: 'live',
    seeLabel: b('Das sehen Ihre Gäste', 'What your guests see'),
    aboutLabel: b('Darum geht es', 'What it is about'),
    parts: [
      {
        title: b('Aktuelle Fälle', 'Recent cases'),
        see: b('Angriffe, über die gerade berichtet wird, vom Supermarkt bis zum Softwarehersteller.', 'Attacks that are in the news right now, from supermarkets to software makers.'),
        about: b('Warum es jedes Unternehmen treffen kann.', 'Why it can hit any company.'),
      },
      {
        live: true,
        title: b('Die gefälschte E-Mail', 'The forged email'),
        see: b('Eine Nachricht von jemandem, den alle kennen. Abgeschickt habe ich sie.', 'A message from someone everybody knows. I was the one who sent it.'),
        about: b('Warum das so leicht geht und welche Einträge in Ihrer Domain davor schützen.', 'Why this is so easy, and which entries in your domain protect against it.'),
      },
      {
        live: true,
        title: b('Der Einbruch', 'The break-in'),
        see: b('Ich übernehme vor Publikum einen Rechner. Reinkommen, umschauen, Geld machen.', 'I take over a computer in front of the audience. Get in, look around, make money.'),
        about: b('Wie Angreifer Schritt für Schritt vorgehen und warum alte Geräte so gefährlich sind.', 'How attackers proceed step by step, and why old devices are so dangerous.'),
      },
      {
        title: b('Ihr Schutz', 'Your protection'),
        see: b('Fünf Schritte, vom Überblick über das Wichtigste bis zur laufenden Überwachung.', 'Five steps, from an overview of what matters most to ongoing monitoring.'),
        about: b('Womit Sie anfangen, was NIS-2 verlangt und wofür die Geschäftsführung haftet.', 'Where to start, what NIS-2 requires and what management is liable for.'),
      },
      {
        live: true,
        title: b('Das Passwort', 'The password'),
        see: b('Zum Schluss kommt ein Passwort auf den Prüfstand.', 'To finish, a password is put to the test.'),
        about: b('Was ein gutes Passwort ausmacht. Danach ist Zeit für Fragen.', 'What makes a good password. Then there is time for questions.'),
      },
    ],
  },

  joinIn: {
    heading: b('Ihre Gäste können mitmachen', 'Your guests can join in'),
    text: b(
      'Fragen sind jederzeit willkommen, und bei den Vorführungen kann der Saal mitmachen. Wie viel davon zu Ihrer Veranstaltung passt, klären wir vorher:',
      'Questions are welcome at any time, and the audience can take part in the demonstrations. How much of that suits your event is something we settle beforehand:',
    ),
    questions: [
      {
        title: b('Wer sitzt im Saal?', 'Who is in the room?'),
        text: b('Geschäftsführung, Technik oder gemischt. Danach richtet sich, wie tief ich einsteige.', 'Management, technical staff or both. That decides how deep I go.'),
      },
      {
        title: b('Welche Fälle passen?', 'Which cases fit?'),
        text: b('Am besten wirken Angriffe, in denen sich Ihre Gäste wiedererkennen.', 'Attacks work best when your guests recognise themselves in them.'),
      },
      {
        title: b('Zuschauen oder mitmachen?', 'Watch or take part?'),
        text: b('Beides geht. Niemand muss auf die Bühne.', 'Both are fine. Nobody has to come on stage.'),
      },
    ],
    call: b('Dafür reicht ein Telefonat von einer halben Stunde.', 'One half-hour phone call is enough.'),
  },

  occasions: {
    heading: b('Für welchen Anlass?', 'For which occasion?'),
    proof: b('War schon so:', 'Done before:'),
    list: [
      {
        title: b('Kundentag', 'Customer event'),
        text: b(
          'Banken, Versicherer, IT- und Bürotechnikhäuser laden ihre Kunden ein. Die kommen aus vielen Branchen, und der Angriff geht alle an.',
          'Banks, insurers, IT and office equipment companies invite their customers. They come from many industries, and the attack concerns them all.',
        ),
        before: b('Paderborn 2025 bei GARANTIUM', 'Paderborn 2025 at GARANTIUM'),
      },
      {
        title: b('Verbandstagung', 'Trade conference'),
        text: b(
          'Alle im Saal kennen denselben Alltag. Die Beispiele suche ich passend zu Ihrer Branche aus.',
          'Everyone in the room shares the same daily work. I pick examples that fit your industry.',
        ),
        before: b('Volkach 2025 bei den Müllern, Dresden 2024 bei der Backbranche', 'Volkach 2025 with the millers, Dresden 2024 with the baking industry'),
      },
      {
        title: b('Unternehmerabend', 'Business evening'),
        text: b(
          'Kammern, Wirtschaftsförderung, Unternehmerverbände. Der Live-Hack passt gut neben andere Redner, in Berlin war es ein Experte des Landeskriminalamts.',
          'Chambers of commerce, development agencies, business associations. The live hack works well next to other speakers. In Berlin it was an expert from the state criminal police.',
        ),
        before: b('Berlin 2026 mit dem BVMW, zu Gast bei Sharp', 'Berlin 2026 with the BVMW, hosted by Sharp'),
      },
    ],
  },

  faq: {
    heading: b('Was Veranstalter fragen', 'What organisers ask'),
    list: [
      {
        q: b('Kann dabei etwas passieren?', 'Can anything go wrong?'),
        a: b(
          'Beim Einbruch greife ich nur meine eigenen Geräte an, in einem eigenen Netz. Ihre Technik bleibt außen vor.',
          'For the break-in I only attack my own devices, on my own network. Your equipment is left alone.',
        ),
      },
      {
        q: b('Wird jemand bloßgestellt?', 'Will anyone be embarrassed?'),
        a: b('Nein. Mitmachen ist freiwillig, und niemand wird vorgeführt.', 'No. Taking part is voluntary, and nobody is made to look foolish.'),
      },
      {
        q: b('Zählt der Vortrag als NIS-2-Schulung?', 'Does the talk count as NIS-2 training?'),
        a: b(
          `Nein, die Schulung der Geschäftsleitung ersetzt er nicht. Laut BSI kann ein Live-Hack sie aber wirksam ergänzen. [Hinweise des BSI](${LINKS.bsiNis2})`,
          `No, it does not replace the training management has to complete. According to the BSI, though, a live hack can be an effective addition. [BSI guidance (German)](${LINKS.bsiNis2})`,
        ),
      },
      {
        q: b('Was brauche ich im Saal?', 'What do I need in the room?'),
        a: b('Eine Leinwand oder einen großen Bildschirm, Strom am Pult und ein Mikrofon.', 'A projector screen or a large display, power at the lectern and a microphone.'),
      },
      {
        q: b('Dürfen wir filmen?', 'May we film?'),
        a: b('Fotos gern. Bei einem Mitschnitt klären wir vorher, wo er laufen darf.', 'Photos, gladly. For a recording, we agree beforehand where it may be shown.'),
      },
      {
        q: b('Was kostet der Vortrag?', 'What does the talk cost?'),
        a: b('Sie nennen mir Anlass, Ort und Termin und bekommen einen festen Preis mit Anfahrt.', 'Tell me the occasion, place and date, and you get a fixed price including travel.'),
      },
    ],
  },

  invitation: {
    text: b('Zum Kopieren und Kürzen. Ein Foto schicke ich mit.', 'Copy it, shorten it. I will send a photo along.'),
    button: b('Text kopieren', 'Copy text'),
    body: b(
      'Eine gewöhnliche E-Mail, ein Klick, und jemand Fremdes ist im Netz. Werner Francis Reineke zeigt live, wie Angreifer in Unternehmen einbrechen. Er fälscht eine E-Mail, übernimmt vor Publikum einen Rechner und erklärt, was davor schützt. Sie gehen mit einer kurzen Liste nach Hause: drei Aufgaben, zwei Fragen an die IT und eine Regel für die Buchhaltung. Vorwissen brauchen Sie nicht.',
      'An ordinary email, one click, and a stranger is in the network. Werner Francis Reineke shows live how attackers break into companies. He forges an email, takes over a computer in front of the audience and explains what protects against it. You go home with a short list: three jobs, two questions for IT and one rule for accounting. No background needed.',
    ),
  },
};
