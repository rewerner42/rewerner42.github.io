import { H2, Section, T, useSite } from './ui.jsx';

/** First aid in red: the same three steps on every page that has them, `children` adds more help below. */
export default function Emergency({ children }) {
  const { c } = useSite();
  const t = c.emergency;
  return (
    <Section tone="red" id="hilfe">
      <H2>{t.heading}</H2>
      <ol className="thirds steps">
        {t.steps.map((step) => (
          <li key={step.title}>
            <h3 className="display">
              <T>{step.title}</T>
            </h3>
            <p>
              <T>{step.text}</T>
            </p>
          </li>
        ))}
      </ol>
      {children}
      <p className="source">
        <T>{t.source}</T>
      </p>
    </Section>
  );
}
