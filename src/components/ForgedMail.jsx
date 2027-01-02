import { T } from './ui.jsx';

/** What the inbox shows and, in red, where the message really came from. */
export default function ForgedMail({ t }) {
  return (
    <figure className="mail">
      <dl>
        <div>
          <dt>
            <T>{t.from}</T>
          </dt>
          <dd>{t.sender}</dd>
        </div>
        <div>
          <dt>
            <T>{t.subject}</T>
          </dt>
          <dd>{t.subjectLine}</dd>
        </div>
        <div className="mail-truth">
          <dt>
            <T>{t.really}</T>
          </dt>
          <dd>
            <T>{t.reallyValue}</T>
          </dd>
        </div>
      </dl>
      <figcaption>{t.note}</figcaption>
    </figure>
  );
}
