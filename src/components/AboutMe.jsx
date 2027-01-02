import { ArrowLink, H2, Section, T, useSite } from './ui.jsx';

/** Who is speaking, for the home page and the talk page. */
export default function AboutMe() {
  const { c, links, to } = useSite();
  const t = c.aboutMe;
  return (
    <Section id="ueber-mich">
      <div className="about-me">
        <img src="/werner-francis-reineke.jpg" width="860" height="860" alt={c.portraitAlt} loading="lazy" />
        <div>
          <H2>{t.heading}</H2>
          <p className="display statement">
            <T>{t.statement}</T>
          </p>
          <p>
            <T>{t.text}</T>
          </p>
          <div className="actions links-only">
            <ArrowLink href={to('about')}>{t.more}</ArrowLink>
            <ArrowLink href={links.video}>{t.video}</ArrowLink>
          </div>
        </div>
      </div>
    </Section>
  );
}
