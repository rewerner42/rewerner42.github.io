import { b } from '../i18n.js';
import { LINKS } from '../site.js';

/** Career, education and articles come from the previous version of this site. */
export const about = {
  role: b(
    'Geschäftsführer der Reineke Technik GmbH und Cybersecurity Speaker',
    'Managing Director of Reineke Technik GmbH and cybersecurity speaker',
  ),
  text: [
    b(
      'Auf der Bühne breche ich ein. Im Alltag macht es mein Team den Angreifern so schwer wie möglich.',
      'On stage I break in. Day to day, my team makes it as hard as possible for attackers.',
    ),
    b(
      'Angefangen habe ich mit Maschinenbau an der ETH Zürich. Danach habe ich in Chicago Cybersecurity studiert und Software entwickelt. Seit 2022 leite ich die Reineke Technik GmbH in Salzkotten. Viele sagen einfach Werner Reineke zu mir.',
      'I started out in mechanical engineering at ETH Zurich. After that I studied cybersecurity in Chicago and worked as a software developer. I have run Reineke Technik GmbH in Salzkotten, Germany, since 2022. Many people simply call me Werner Reineke.',
    ),
    b(
      'Im Alltag geht es um Fragen wie diese: Kann jemand E-Mails in unserem Namen verschicken? Bekommen wir unsere Daten zurück, wenn nachts alles verschlüsselt wird? Was verlangt NIS-2 von uns? Darum geht es auch in meinen Vorträgen.',
      'Day to day, it is about questions like these: can someone send emails in our name? Do we get our data back if everything is encrypted overnight? What does NIS-2 require of us? My talks deal with the same questions.',
    ),
  ],

  cv: {
    heading: b('Lebenslauf', 'Career'),
    columns: [
      {
        heading: b('Beruf', 'Work'),
        entries: [
          {
            when: b('seit 2022', 'since 2022'),
            title: b('Geschäftsführer', 'Managing Director'),
            place: 'Reineke Technik GmbH, Salzkotten',
            text: b(
              'Unternehmensführung, Cybersecurity und die Weiterentwicklung unserer technischen Leistungen.',
              'Running the company, cybersecurity and developing our technical services.',
            ),
          },
          {
            when: '2021',
            title: b('Softwareentwickler', 'Software developer'),
            place: 'NetVis, Chicago',
            text: b('Software mit engem Bezug zu IT und Sicherheit.', 'Software closely tied to IT and security.'),
          },
          {
            when: '2020',
            title: b('Softwareentwickler für Hochleistungsrechner', 'Software developer for high-performance computing'),
            place: 'Eisbach Bio GmbH',
            text: b('Rechencluster und Software für die Forschung.', 'Computing clusters and software for research.'),
          },
          {
            when: '2020',
            title: b('Teaching Assistant für Informatik', 'Computer science teaching assistant'),
            place: 'Jones College Prep, Chicago',
            text: b('Grundlagen in Informatik und Cybersecurity.', 'Fundamentals of computer science and cybersecurity.'),
          },
        ],
      },
      {
        heading: b('Studium', 'Education'),
        entries: [
          {
            when: '2021',
            title: 'Master of Science in Cybersecurity',
            place: 'DePaul University, Chicago',
            text: b(
              'In der Abschlussarbeit habe ich untersucht, wie WhatsApp das Signal-Protokoll anpasst und was das für die Sicherheit bedeutet. Geprüft habe ich es mit formalen Modellen in Tamarin.',
              'My thesis looked at how WhatsApp adapts the Signal protocol and what that means for security, using formal models in Tamarin.',
            ),
          },
          {
            when: b('2017 bis 2020', '2017 to 2020'),
            title: b('Cybersecurity-Studium', 'Cybersecurity studies'),
            place: 'DePaul University, Chicago',
            text: b(
              'Informationssicherheit, Kryptographie und angewandte Sicherheitsanalyse.',
              'Information security, cryptography and applied security analysis.',
            ),
          },
          {
            when: b('2012 bis 2016', '2012 to 2016'),
            title: b('Maschinenbaustudium', 'Mechanical engineering studies'),
            place: b('ETH Zürich', 'ETH Zurich'),
            text: b(
              'Regelungstechnik, technische Systeme und ihre Verbindung zur IT.',
              'Control engineering, technical systems and how they connect to IT.',
            ),
          },
        ],
      },
    ],
  },

  media: {
    heading: b('Interviews und Artikel', 'Interviews and articles'),
    text: b('Zum Ansehen und Nachlesen.', 'To watch and read. All of them are in German.'),
    list: [
      {
        kind: b('Video-Interview', 'Video interview'),
        title: 'Die hackersichere Bäckerei',
        by: 'Bäckerwelt',
        href: 'https://www.baeckerwelt.de/news/video-die-hackersichere-baeckerei-interview-mit-werner-francis-reineke/',
      },
      {
        kind: b('Porträt', 'Profile'),
        title: 'Spezialist für Cybersecurity mit Praxiserfahrung',
        by: 'Mentor Consulting',
        href: 'https://www.mentor-consulting.de/news/2025/06/25/werner-francis-reineke-spezialist-fuer-cybersecurity/',
      },
      {
        kind: b('Artikel', 'Article'),
        title: 'Digitale Sicherheit als Teil moderner Fertigung',
        by: 'MK Lasertechnik',
        href: 'https://www.mk-lasertechnik.de/digitale-sicherheit-als-teil-moderner-fertigung/',
      },
      {
        kind: b('Rückblick', 'Recap'),
        title: 'Live Hacking in Berlin',
        by: 'Reineke Technik',
        href: 'https://www.reineke-technik.de/live-hacking-berlin-cybersecurity/',
      },
      {
        kind: b('Artikel', 'Article'),
        title: 'NIS-2: Was Unternehmen jetzt beachten müssen',
        by: 'Reineke Technik',
        href: 'https://www.reineke-technik.de/nis-2-compliance-im-unternehmen/',
      },
      {
        kind: b('Artikel', 'Article'),
        title: 'Warum eine Backup-Strategie heute unverzichtbar ist',
        by: 'Reineke Technik',
        href: 'https://www.reineke-technik.de/warum-eine-backup-strategie-heute-unverzichtbar-ist/',
      },
    ],
  },

  profiles: {
    heading: b('Folgen und schreiben', 'Follow and write'),
    personal: b('Mein Profil', 'My profile'),
    company: 'Reineke Technik',
    linkedin: 'LinkedIn',
    companyLinks: [
      { label: 'LinkedIn', href: LINKS.companyLinkedin },
      { label: 'Instagram', href: LINKS.companyInstagram },
      { label: 'X', href: LINKS.companyX },
    ],
    book: b('Direkt sprechen', 'Talk to me'),
  },
};
