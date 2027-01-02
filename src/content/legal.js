import { b } from '../i18n.js';
import { COMPANY, LINKS } from '../site.js';

const phone = `[${COMPANY.phone}](${COMPANY.phoneHref})`;
const mail = `[${COMPANY.mail}](mailto:${COMPANY.mail})`;
const github = b(
  'https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement',
  'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
);

/** Every entry is a heading plus paragraphs. A list of lines inside one paragraph is written with \n. */
export const imprint = {
  heading: b('Impressum', 'Legal notice'),
  lead: b(
    'Angaben nach § 5 des Digitale-Dienste-Gesetzes (DDG)',
    'Information required by section 5 of the German Digital Services Act (DDG)',
  ),
  sections: [
    {
      heading: b('Betreiber dieser Website', 'Operator of this website'),
      text: [b(`${COMPANY.name}\n${COMPANY.street}\n${COMPANY.city}`, `${COMPANY.name}\n${COMPANY.street}\n${COMPANY.city}\nGermany`)],
    },
    {
      heading: b('Vertreten durch', 'Represented by'),
      text: [
        b(
          'die Geschäftsführer Werner Francis Reineke und Karl Pieper',
          'its managing directors Werner Francis Reineke and Karl Pieper',
        ),
      ],
    },
    {
      heading: b('Kontakt', 'Contact'),
      text: [b(`Telefon: ${phone}\nFax: ${COMPANY.fax}\nE-Mail: ${mail}`, `Phone: ${phone}\nFax: ${COMPANY.fax}\nEmail: ${mail}`)],
    },
    {
      heading: b('Handelsregister', 'Commercial register'),
      text: [b('Amtsgericht Paderborn, HRB 15938', 'Local court (Amtsgericht) Paderborn, HRB 15938')],
    },
    {
      heading: b('Umsatzsteuer-Identifikationsnummer', 'VAT identification number'),
      text: ['DE353762579'],
    },
    {
      heading: b('Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV', 'Responsible for the content under section 18 (2) MStV'),
      text: [`Werner Francis Reineke\n${COMPANY.street}\n${COMPANY.city}`],
    },
    {
      heading: b('Streitbeilegung', 'Dispute resolution'),
      text: [
        b(
          'Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.',
          'We are neither willing nor obliged to take part in dispute resolution proceedings before a consumer arbitration board.',
        ),
      ],
    },
    {
      heading: b('Schriften', 'Fonts'),
      text: [
        b(
          'Archivo ([Lizenz](/licenses/archivo-OFL.txt)) und Noto Sans Display ([Lizenz](/licenses/noto-sans-display-OFL.txt)), beide unter der SIL Open Font License.',
          'Archivo ([licence](/licenses/archivo-OFL.txt)) and Noto Sans Display ([licence](/licenses/noto-sans-display-OFL.txt)), both under the SIL Open Font License.',
        ),
      ],
    },
  ],
};

export const privacy = {
  heading: b('Datenschutz', 'Privacy'),
  lead: b(
    'Diese Website setzt selbst keine Cookies, zeigt keine Werbung und nutzt keine Analysewerkzeuge. Welche Daten trotzdem anfallen, steht hier.',
    'This website itself sets no cookies, shows no advertising and uses no analytics tools. This page tells you which data is processed anyway. It is a translation; the German version applies.',
  ),
  sections: [
    {
      heading: b('Verantwortlich', 'Who is responsible'),
      text: [
        `${COMPANY.name}\n${COMPANY.street}\n${COMPANY.city}`,
        b(`Telefon: ${phone}\nE-Mail: ${mail}`, `Phone: ${phone}\nEmail: ${mail}`),
        b(
          'Unseren Datenschutzbeauftragten erreichen Sie unter derselben Anschrift mit dem Zusatz „Datenschutzbeauftragter“ oder per E-Mail mit diesem Wort im Betreff.',
          'You can reach our data protection officer at the same address, marked “Datenschutzbeauftragter”, or by email with this word in the subject line.',
        ),
      ],
    },
    {
      heading: b('Wenn Sie diese Website aufrufen', 'When you open this website'),
      text: [
        b(
          'Ihr Browser überträgt technische Daten: Ihre IP-Adresse, Datum und Uhrzeit, die aufgerufene Seite, die Seite, von der Sie kommen, und Angaben zu Browser und Betriebssystem. Ohne diese Daten lässt sich die Website nicht anzeigen.',
          'Your browser transmits technical data: your IP address, date and time, the page you open, the page you came from, and details of your browser and operating system. The website cannot be shown without this data.',
        ),
        b(
          `Die Seiten liegen bei GitHub Pages, einem Dienst der GitHub B.V., Prins Bernhardplein 200, 1097 JB Amsterdam, Niederlande, und der GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. GitHub protokolliert und speichert die IP-Adressen der Besucher aus Sicherheitsgründen. Wir bekommen diese Protokolle nicht. Mehr dazu steht in der [Datenschutzerklärung von GitHub](${github.de}).`,
          `The pages are hosted on GitHub Pages, a service of GitHub B.V., Prins Bernhardplein 200, 1097 JB Amsterdam, Netherlands, and GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. GitHub logs and stores visitors’ IP addresses for security purposes. We do not receive these logs. See [GitHub’s privacy statement](${github.en}).`,
        ),
        b(
          'Ausgeliefert werden sie über Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, USA. Cloudflare verschlüsselt die Verbindung, beschleunigt die Seiten und wehrt Angriffe ab. Wirkt ein Zugriff verdächtig, kann Cloudflare zur Prüfung ein technisch nötiges Cookie setzen (§ 25 Abs. 2 Nr. 2 TDDDG). Wir sehen dort zusammengefasste Zahlen zu den Abrufen und bei abgewehrten Zugriffen auch die IP-Adresse. Schlägt eine Verbindung fehl, kann Ihr Browser einen technischen Fehlerbericht an Cloudflare schicken. Mehr dazu steht in der [Datenschutzerklärung von Cloudflare](https://www.cloudflare.com/de-de/privacypolicy/).',
          'They are delivered through Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, USA. Cloudflare encrypts the connection, speeds up the pages and blocks attacks. If a request looks suspicious, Cloudflare may set a technically necessary cookie to check it (section 25 (2) no. 2 TDDDG). There we see summarised figures about page views and, for blocked requests, the IP address as well. If a connection fails, your browser may send a technical error report to Cloudflare. See [Cloudflare’s privacy policy](https://www.cloudflare.com/privacypolicy/).',
        ),
        b(
          'Rechtsgrundlage ist unser berechtigtes Interesse, diese Website sicher und zuverlässig anzubieten (Art. 6 Abs. 1 Buchst. f DSGVO).',
          'The legal basis is our legitimate interest in offering this website safely and reliably (Art. 6 (1) (f) GDPR).',
        ),
      ],
    },
    {
      heading: b('Meldungen am unteren Rand', 'Headlines at the bottom of the page'),
      text: [
        b(
          'Unten auf der Seite laufen Meldungen über Cyberangriffe. Ihr Browser lädt sie von unserer Firmenwebsite www.reineke-technik.de, die ebenfalls über Cloudflare ausgeliefert wird. Dabei fallen dieselben technischen Daten an wie beim Aufruf dieser Website. Rechtsgrundlage ist unser berechtigtes Interesse, aktuelle Meldungen zu zeigen (Art. 6 Abs. 1 Buchst. f DSGVO). Wenn Sie eine Meldung anklicken, wechseln Sie zur Website der jeweiligen Redaktion.',
          'Headlines about cyber attacks run along the bottom of the page. Your browser loads them from our company website www.reineke-technik.de, which is also delivered through Cloudflare. This involves the same technical data as opening this website. The legal basis is our legitimate interest in showing current headlines (Art. 6 (1) (f) GDPR). If you click a headline, you leave for the publisher’s website.',
        ),
      ],
    },
    {
      heading: b('Wenn Sie uns schreiben oder anrufen', 'When you write to us or call'),
      text: [
        b(
          'Wir verwenden Ihre Angaben, um Ihr Anliegen zu beantworten. Geht es um einen Auftrag oder einen Vortrag, ist Art. 6 Abs. 1 Buchst. b DSGVO die Rechtsgrundlage, sonst unser berechtigtes Interesse, Anfragen zu beantworten (Buchst. f). Unsere E-Mails laufen über Microsoft 365 der Microsoft Ireland Operations Limited, One Microsoft Place, South County Business Park, Leopardstown, Dublin 18, Irland.',
          'We use your details to answer your request. If it concerns an order or a talk, the legal basis is Art. 6 (1) (b) GDPR, otherwise our legitimate interest in answering enquiries (point (f)). Our email runs on Microsoft 365 by Microsoft Ireland Operations Limited, One Microsoft Place, South County Business Park, Leopardstown, Dublin 18, Ireland.',
        ),
        b(
          'Wir löschen Ihre Angaben, sobald wir sie nicht mehr brauchen. Geschäftliche Briefe und E-Mails müssen wir sechs Jahre aufbewahren.',
          'We delete your details as soon as we no longer need them. German law requires us to keep business letters and emails for six years.',
        ),
      ],
    },
    {
      heading: b('Wenn Sie einen Termin buchen', 'When you book an appointment'),
      text: [
        b(
          'Der Link „Gespräch vereinbaren (15 Minuten)“ öffnet eine Buchungsseite von Microsoft. Erst dann bekommt Microsoft Daten von Ihnen. Was Sie dort eintragen, verwenden wir nur für den Termin (Art. 6 Abs. 1 Buchst. b oder f DSGVO). Mehr dazu steht in der [Datenschutzerklärung von Microsoft](https://privacy.microsoft.com/de-de/privacystatement).',
          'The link “Book a 15-minute call” opens a booking page by Microsoft. Only then does Microsoft receive data from you. We use what you enter there for the appointment only (Art. 6 (1) (b) or (f) GDPR). See [Microsoft’s privacy statement](https://privacy.microsoft.com/en-us/privacystatement).',
        ),
      ],
    },
    {
      heading: b('Wenn Sie ein Spiel spielen', 'When you play a game'),
      text: [
        b(
          'Die Spiele merken sich Ihren Rekord und ob der Ton aus ist. Das steht nur im Speicher Ihres Browsers und wird nicht übertragen. Sie können es dort jederzeit löschen. Eine Einwilligung ist dafür nicht nötig (§ 25 Abs. 2 Nr. 2 TDDDG).',
          'The games remember your high score and whether the sound is off. This is kept in your browser only and is not transmitted. You can delete it there at any time. No consent is needed for this (section 25 (2) no. 2 TDDDG).',
        ),
        b(
          'Die Häkchen auf der Seite für Vortragsgäste werden gar nicht gespeichert.',
          'The ticks on the page for talk guests are not saved at all.',
        ),
      ],
    },
    {
      heading: b('Links zu anderen Websites', 'Links to other websites'),
      text: [
        b(
          'Viele Links führen zu anderen Anbietern, zum Beispiel zum BSI oder zu LinkedIn. Diese bekommen erst Daten, wenn Sie den Link anklicken. Dann gelten deren Datenschutzregeln.',
          'Many links lead to other providers, such as the BSI or LinkedIn. They only receive data once you click the link. From then on, their privacy rules apply.',
        ),
      ],
    },
    {
      heading: b('Daten in den USA', 'Data in the USA'),
      text: [
        b(
          'GitHub, Cloudflare und Microsoft verarbeiten Daten auch in den USA. Alle drei nehmen am EU-US Data Privacy Framework teil, für das die EU-Kommission ein angemessenes Schutzniveau festgestellt hat (Art. 45 DSGVO). Zusätzlich verwenden sie die Standardvertragsklauseln der EU-Kommission (Art. 46 DSGVO).',
          'GitHub, Cloudflare and Microsoft also process data in the USA. All three take part in the EU-US Data Privacy Framework, for which the European Commission has found an adequate level of protection (Art. 45 GDPR). In addition, they use the European Commission’s standard contractual clauses (Art. 46 GDPR).',
        ),
      ],
    },
    {
      heading: b('Ihre Rechte', 'Your rights'),
      text: [
        b(
          `Sie können Auskunft über Ihre Daten verlangen (Art. 15 DSGVO). Sie können sie berichtigen (Art. 16) oder löschen lassen (Art. 17) und ihre Verarbeitung einschränken lassen (Art. 18). Daten, die Sie uns gegeben haben, bekommen Sie auf Wunsch in einem gängigen Format (Art. 20). Eine Nachricht an ${mail} genügt.`,
          `You can ask for access to your data (Art. 15 GDPR). You can have it corrected (Art. 16) or deleted (Art. 17) and have its processing restricted (Art. 18). On request you receive the data you gave us in a common format (Art. 20). A message to ${mail} is enough.`,
        ),
      ],
    },
    {
      heading: b('Ihr Recht auf Widerspruch', 'Your right to object'),
      strong: true,
      text: [
        b(
          'Soweit wir Ihre Daten aufgrund eines berechtigten Interesses verarbeiten, können Sie dem jederzeit widersprechen, wenn dafür Gründe in Ihrer besonderen Situation vorliegen (Art. 21 DSGVO).',
          'Where we process your data on the basis of a legitimate interest, you can object at any time on grounds relating to your particular situation (Art. 21 GDPR).',
        ),
      ],
    },
    {
      heading: b('Beschwerde', 'Complaints'),
      text: [
        b(
          'Sie können sich bei einer Datenschutzbehörde beschweren. Für uns ist diese zuständig:',
          'You can complain to a data protection authority. The one responsible for us is:',
        ),
        b(
          'Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen\nPostfach 20 04 44\n40102 Düsseldorf\nTelefon: [+49 211 38424-0](tel:+49211384240)\nE-Mail: [poststelle@ldi.nrw.de](mailto:poststelle@ldi.nrw.de)\n[www.ldi.nrw.de](https://www.ldi.nrw.de/)',
          'Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen\nPostfach 20 04 44\n40102 Düsseldorf, Germany\nPhone: [+49 211 38424-0](tel:+49211384240)\nEmail: [poststelle@ldi.nrw.de](mailto:poststelle@ldi.nrw.de)\n[www.ldi.nrw.de](https://www.ldi.nrw.de/)',
        ),
      ],
    },
    {
      heading: b('Sonst noch', 'Also good to know'),
      text: [
        b(
          `Entscheidungen, die allein ein Computer trifft, gibt es auf dieser Website nicht. Für unsere Firmenwebsite gilt eine [eigene Datenschutzerklärung](${LINKS.companyPrivacy}).`,
          `No decisions are made by a computer alone on this website. Our company website has [its own privacy notice (German)](${LINKS.companyPrivacy}).`,
        ),
        b('Stand: Januar 2027', 'As of January 2027'),
      ],
    },
  ],
};
