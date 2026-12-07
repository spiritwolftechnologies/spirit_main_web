
import Link from "next/link";
import { EMAIL, PHONES, LINKEDIN } from "./site";

export const metadata = {
  title: "SpiritWolf Technologies | AI, Business Intelligence & Technology",
  description:
    "SpiritWolf Technologies builds intelligent solutions that help businesses navigate complexity, make better decisions and unlock new opportunities.",
};

const nav = [
  ["About", "#about"],
  ["Our work", "#focus"],
  ["Atlas", "/atlas"],
  ["Team", "/team"],
  ["Contact", "#contact"],
];

const focus = [
  [
    "Artificial Intelligence",
    "Intelligent systems that help businesses understand their data, see patterns and act on them.",
  ],
  [
    "Business Intelligence",
    "Clear, decision-ready insight that helps organizations understand where they stand.",
  ],
  [
    "Strategic Innovation",
    "Rethinking how businesses operate, compete, innovate and grow.",
  ],
  [
    "Technology",
    "Practical platforms and solutions built around real-world challenges and measurable value.",
  ],
];

const offer = [
  [
    "Intelligent platforms",
    "Products like Atlas that bring business intelligence and structured decision-making into one environment.",
  ],
  [
    "Technology solutions",
    "Solutions that address real-world challenges and create measurable value.",
  ],
  [
    "Strategic business services",
    "Business-minded guidance that turns technology into clarity, capability and direction.",
  ],
];

const commitments = [
  [
    "Continuous innovation",
    "We keep questioning how things are done and how they could be done better.",
  ],
  [
    "Practical intelligence",
    "Intelligence that is useful on a Monday morning, not just impressive in a demo.",
  ],
  [
    "Purposeful execution",
    "Every build has a reason, an owner and a result we can point to.",
  ],
];

export default function Home() {
  return (
    <>
      {/* HEADER */}
      <header className="hero">
        <div className="wrap">

          {/* NAVIGATION */}
          <nav aria-label="Main navigation">

            <Link className="brand" href="/">
              <img
                className="brand-mark"
                src="/team/mark-light.png"
                alt="SpiritWolf Technologies logo"
              />

              <span>SpiritWolf Technologies</span>
            </Link>

            <ul>
              {nav.map(([label, href]) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>

          </nav>

          {/* HERO CONTENT */}
          <div className="hero-grid" id="top">
            <div>

              <h1>
                We reimagine what’s possible with technology.
              </h1>

              <p>
                SpiritWolf Technologies is an AI-based technology
                company building intelligent solutions that help
                businesses navigate complexity, make better
                decisions and unlock new opportunities.
              </p>

              <div className="hero-actions">

                <Link className="btn" href="/atlas">
                  Meet Atlas
                </Link>

                <Link className="btn ghost" href="#about">
                  About us
                </Link>

              </div>

            </div>
          </div>

        </div>
      </header>

      {/* MAIN CONTENT */}
      <main>

        {/* ABOUT */}
        <section id="about">
          <div className="wrap narrow">

            <h2 className="lead">
              Intelligence for businesses that need to move forward
              with confidence.
            </h2>

            <p className="body-lg">
              We work where Artificial Intelligence, Business
              Intelligence, Strategic Innovation and Technology
              meet. Our approach pairs advanced technology with
              business-oriented thinking, so what we build addresses
              real-world challenges and creates measurable value.
            </p>

            <p className="body-lg">
              Our vision goes beyond building technology. We believe
              in rethinking how businesses operate, compete, innovate
              and grow, and we are building solutions for a more
              informed, connected and intelligent business landscape.
            </p>

          </div>
        </section>

        {/* OUR FOCUS */}
        <section className="band" id="focus">
          <div className="wrap">

            <h2 className="lead">Where we work</h2>

            <p className="sub">
              Four disciplines, combined in everything we build.
            </p>

            <div className="services">

              {focus.map(([title, text]) => (
                <article className="svc" key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}

            </div>

          </div>
        </section>

        {/* WHAT WE DELIVER */}
        <section id="offer">
          <div className="wrap">

            <h2 className="lead">What we deliver</h2>

            <p className="sub">
              For entrepreneurs, startups and established
              organizations who need the clarity, capabilities
              and intelligence to move forward.
            </p>

            <div className="pack">

              {offer.map(([title, text]) => (
                <article key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}

            </div>

          </div>
        </section>

        {/* ATLAS */}
        <section className="band" id="atlas">
          <div className="wrap">

            <h2 className="lead">
              Meet Atlas: your idea deserves clarity.
            </h2>

            <p className="sub">
              Our business intelligence and decision-support
              platform for early-stage founders. Atlas guides you
              through your market, competition, risks and next move
              in six structured stages.
            </p>

            <p style={{ marginTop: 28 }}>
              <Link className="btn dark" href="/atlas">
                Explore Atlas
              </Link>
            </p>

          </div>
        </section>

        {/* HOW WE WORK */}
        <section id="commitments">
          <div className="wrap">

            <h2 className="lead">How we work</h2>

            <div className="pack">

              {commitments.map(([title, text]) => (
                <article key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}

            </div>

          </div>
        </section>

        {/* CONTACT */}
        <section className="contact" id="contact">
          <div className="wrap">

            <h2>
              We don’t just build technology. We reimagine what’s
              possible with it.
            </h2>

            <p>
              Tell us what your business is facing and we will tell
              you how we can help. We reply within two working days.
            </p>

            <div className="contact-lines">

              <a
                className="mail"
                href={`mailto:${EMAIL}`}
              >
                {EMAIL}
              </a>

              {PHONES.map(([label, tel]) => (
                <a
                  className="mail"
                  key={tel}
                  href={`tel:${tel}`}
                >
                  {label}
                </a>
              ))}

            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer>
        <div className="wrap">

          <span>
            © {new Date().getFullYear()} SpiritWolf Technologies.
            All rights reserved.
          </span>

          <div className="footer-links">

            <span>
              Practical intelligence, purposeful execution.
            </span>

            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SpiritWolf Technologies on LinkedIn"
            >
              LinkedIn
            </a>

          </div>

        </div>
      </footer>
    </>
  );
}

