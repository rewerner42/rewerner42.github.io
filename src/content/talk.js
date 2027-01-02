import { b } from '../i18n.js';
import { LINKS } from '../site.js';

/** Order and parts follow the real slides. The three demonstrations run live. */
export const talk = {
  heading: b('Vortrag über Hackerangriffe', 'A talk about cyber attacks'),
  lead: b(
    'Ich führe einen Hackerangriff live vor und erkläre, was Unternehmen davor schützt. Der Vortrag heißt **„Angriff entdeckt! Was entscheiden Sie jetzt?“** und dauert 45 Minuten.',
    'I carry out a cyber attack live and explain how companies can protect themselves. The talk is called **“Attack detected. What do you decide now?”** and takes 45 minutes.',
  ),
  invitationLink: b('Text für Ihre Einladung', 'Text for your invitation'),
  factsHeading: b('Auf einen Blick', 'At a glance'),
  facts: [
    { title: b('45 Minuten', '45 minutes'), text: b('danach Fragen', 'then questions') },
    { title: b('Ohne IT-Vorwissen', 'No IT knowledge needed'), text: b('für Geschäftsführung, Inhaber und Führungskräfte', 'for managing directors, owners and managers') },
    { title: b('Drei Vorführungen', 'Three demonstrations'), text: b('E-Mail, Hackerangriff und Passwort', 'email, cyber attack and password') },
    { title: b('Deutsch oder Englisch', 'German or English'), text: b('ganz wie Sie es brauchen', 'whichever you need') },
    { title: b('Fester Preis', 'Fixed price'), text: b('auf Anfrage, mit Anfahrt', 'on request, including travel') },
  ],

  program: {
    heading: b('Das passiert auf der Bühne', 'What happens on stage'),
    live: b('Vorführung', 'Demo'),
    seeLabel: b('Das sehen Ihre Gäste', 'What your guests see'),
    aboutLabel: b('Darum geht es', 'What it is about'),
    parts: [
      {
        title: b('Aktuelle Fälle', 'Recent cases'),
        see: b(
          'Hackerangriffe, über die gerade berichtet wird, vom Supermarkt bis zum Softwarehersteller.',
          'Cyber attacks that are in the news right now, from supermarkets to software makers.',
        ),
        about: b('Warum es jedes Unternehmen treffen kann.', 'Why it can hit any company.'),
      },
      {
        live: true,
        title: b('Die gefälschte E-Mail', 'The fake email'),
        see: b(
          'Eine Nachricht, die von jemandem zu kommen scheint, den alle kennen. In Wahrheit habe ich sie geschickt.',
          'A message that seems to come from someone everybody knows. In fact, I sent it.',
        ),
        about: b(
          'Warum das so leicht geht und welche Einträge in Ihrer Domain davor schützen.',
          'Why this is so easy, and which entries in your domain protect against it.',
        ),
      },
      {
        live: true,
        title: b('Der Hackerangriff', 'The cyber attack'),
        see: b(
          'Ich breche in meinen eigenen Computer ein, sehe mich darin um und zeige, wie Hacker daraus Geld machen.',
          'I break into my own computer, look around inside and show how hackers turn that into money.',
        ),
        about: b(
          'Wie Hacker Schritt für Schritt vorgehen und warum alte Geräte so gefährlich sind.',
          'How hackers proceed step by step, and why old devices are so dangerous.',
        ),
      },
      {
        title: b('Ihr Schutz', 'Your protection'),
        see: b(
          'Fünf Schritte, vom Überblick über das Wichtigste bis zur laufenden Überwachung.',
          'Five steps, from an overview of what matters most to ongoing monitoring.',
        ),
        about: b(
          'Womit Sie anfangen, was das Gesetz (NIS-2) verlangt und wofür die Geschäftsführung haftet.',
          'Where to start, what the law (NIS-2) requires and what management is liable for.',
        ),
      },
      {
        live: true,
        title: b('Das Passwort', 'The password'),
        see: b('Zum Schluss teste ich ein Passwort.', 'To finish, I test a password.'),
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
    proof: b('Hier habe ich schon gesprochen:', 'I have spoken here:'),
    list: [
      {
        title: b('Kundentag', 'Customer event'),
        text: b(
          'Banken, Versicherer, IT- und Bürotechnikhäuser laden ihre Kunden ein. Die kommen aus vielen Branchen, und das Thema geht alle an.',
          'Banks, insurers, IT and office equipment companies invite their customers. They come from many industries, and the topic concerns them all.',
        ),
        before: b(`[Paderborn 2025, bei GARANTIUM](${LINKS.paderborn2025})`, `[Paderborn 2025, at GARANTIUM](${LINKS.paderborn2025})`),
      },
      {
        title: b('Verbandstagung', 'Trade conference'),
        text: b(
          'Alle im Saal kennen denselben Alltag. Die Beispiele suche ich passend zu Ihrer Branche aus.',
          'Everyone in the room shares the same daily work. I pick examples that fit your industry.',
        ),
        before: b(
          `[Volkach 2025, beim Bayerischen Müllerbund](${LINKS.volkach2025}) und [Dresden 2024, bei der Backbranche](${LINKS.dresden2024})`,
          `[Volkach 2025, Bavarian millers’ association](${LINKS.volkach2025}) and [Dresden 2024, baking industry](${LINKS.dresden2024})`,
        ),
      },
      {
        title: b('Unternehmerabend', 'Business evening'),
        text: b(
          'Für Kammern, Wirtschaftsförderung und Unternehmerverbände. Der Vortrag passt gut neben andere Redner, in Berlin war es ein Experte des Landeskriminalamts.',
          'For chambers of commerce, development agencies and business associations. The talk works well next to other speakers. In Berlin it was an expert from the state criminal police.',
        ),
        before: b(
          `[Berlin 2026, beim BVMW, zu Gast bei Sharp](${LINKS.berlin2026})`,
          `[Berlin 2026, at the BVMW, hosted by Sharp](${LINKS.berlin2026})`,
        ),
      },
    ],
  },

  faq: {
    heading: b('Was Veranstalter fragen', 'What organisers ask'),
    list: [
      {
        q: b('Kann dabei etwas passieren?', 'Can anything go wrong?'),
        a: b(
          'Ich breche nur in meine eigenen Geräte ein, in einem eigenen Netz. Ihre Technik bleibt außen vor.',
          'I only break into my own devices, on my own network. Your equipment is left alone.',
        ),
      },
      {
        q: b('Wird jemand bloßgestellt?', 'Will anyone be embarrassed?'),
        a: b('Nein. Mitmachen ist freiwillig, und niemand wird vorgeführt.', 'No. Taking part is voluntary, and nobody is made to look foolish.'),
      },
      {
        q: b('Zählt der Vortrag als NIS-2-Schulung?', 'Does the talk count as NIS-2 training?'),
        a: b(
          `Nein, die Schulung der Geschäftsleitung ersetzt er nicht. Laut BSI kann ein live vorgeführter Hackerangriff sie aber wirksam ergänzen. [Hinweise des BSI](${LINKS.bsiNis2})`,
          `No, it does not replace the training management has to complete. According to the BSI, though, a live hacking demonstration can be an effective addition. [BSI guidance (German)](${LINKS.bsiNis2})`,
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
      'Eine gewöhnliche E-Mail, ein Klick, und jemand Fremdes ist im Firmennetz. Werner Francis Reineke zeigt live, wie Hacker in Unternehmen einbrechen, mit einer gefälschten E-Mail und einem Computer, der vor Publikum übernommen wird. Danach geht es darum, was davor schützt. Sie gehen mit einer kurzen Checkliste nach Hause: drei Aufgaben, zwei Fragen an die IT und eine Regel für die Buchhaltung. Vorwissen brauchen Sie nicht.',
      'An ordinary email, one click, and a stranger is in the company network. Werner Francis Reineke shows live how hackers break into companies, with a fake email and a computer that is taken over in front of the audience. Then it is all about what protects against it. You go home with a short checklist: three jobs, two questions for IT and one rule for accounting. No background needed.',
    ),
  },
};
