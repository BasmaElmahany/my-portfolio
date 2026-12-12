import { Reveal } from "./Reveal";

const email = "basmakhalaf974@gmail.com";

export function Contact() {
  return (
    <section className="section contact" id="contact">
      <Reveal className="wrap contact-grid">
        <div>
          <h2>Let’s build smart digital systems</h2>
          <p>
            Available for software development, government digital transformation, dashboards,
            workflow automation and AI service integration.
          </p>
        </div>
        <address>
          <a className="contact-email" href={`mailto:${email}`}>
            {email}
          </a>
          <span>Minya, Egypt</span>
          <span>Head of Development &amp; Programming Department</span>
        </address>
      </Reveal>
    </section>
  );
}
