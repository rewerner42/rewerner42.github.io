import { T, useSite } from './ui.jsx';

/** What the inbox shows and, in red, where the message really came from. */
export default function ForgedMail({ sender, subject }) {
  const { c } = useSite();
  const t = c.stage.mail;
  return (
    <figure className="mail">
      <dl>
        <div>
          <dt><T>{t.from}</T></dt>
          <dd>{sender}</dd>
        </div>
        <div>
          <dt><T>{t.subject}</T></dt>
          <dd>{subject}</dd>
        </div>
        <div className="mail-truth">
          <dt><T>{t.really}</T></dt>
          <dd><T>{t.reallyValue}</T></dd>
        </div>
      </dl>
      <figcaption>{t.note}</figcaption>
    </figure>
  );
}
