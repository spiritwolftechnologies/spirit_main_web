
import Link from "next/link";
import { EMAIL, PHONES, LINKEDIN } from "../site";
import "./atlas.css";

export const metadata = {
  title: "Atlas | Your idea deserves clarity | SpiritWolf Technologies",
  description:
    "Atlas is a business intelligence and strategic decision-support platform that helps early-stage founders understand their market, competition, risks and next move.",
};

const problems = [
  {
    title: "Understanding whether an idea can become a business",
    description:
      "Founders need to know whether their idea meets a genuine market need, who their potential customers are and what opportunities exist.",
  },
  {
    title: "Knowing where the market stands",
    description:
      "Industry dynamics, customer behaviour, demand and emerging trends are hard to understand without dedicated research resources.",
  },
  {
    title: "Understanding the competition",
    description:
      "Founders need to know who they compete against, how existing businesses operate and where there is room to differentiate.",
  },
  {
    title: "Making decisions without a clear direction",
    description:
      "Pricing, positioning, customer acquisition, business models and expansion all need careful evaluation. Poorly informed decisions cost early-stage businesses time and money.",
  },
  {
    title: "Identifying risks before they grow",
    description:
      "Spotting weaknesses, challenges and alternative scenarios early helps founders prepare.",
  },
];

const trail = [
  {
    title: "Understand your business",
    description:
      "Share your idea, objectives, business model and relevant information. Atlas establishes the context of your business.",
  },
  {
    title: "Explore your market",
    description:
      "Understand your industry, potential customers, market conditions and the opportunities that matter to you.",
  },
  {
    title: "Understand your competition",
    description:
      "Examine competitors, their positioning, strengths and weaknesses, and the gaps in the market.",
  },
  {
    title: "Identify opportunities and risks",
    description:
      "Explore growth opportunities, business challenges, vulnerabilities and areas that need attention.",
  },
  {
    title: "Evaluate decisions and alternatives",
    description:
      "Compare possible decisions and approaches, and explore the consequences of each direction through Counter-Decision Intelligence.",
  },
  {
    title: "Determine your next move",
    description:
      "Receive structured insights and strategic recommendations to help you weigh your options and decide how to move forward.",
  },
];

// Add only real, approved customer stories.
const stories = [];

export default function Atlas() {
  return (
    <>
      <header className="hero">
        <div className="wrap">
          <nav aria-label="Main navigation">
            <Link className="brand" href="/">
              <span className="brand-text">SpiritWolf Technologies</span>
            </Link>

            <ul>
              <li><Link href="/#about">About</Link></li>
              <li><Link href="/team">Team</Link></li>
              <li><Link href="#problem">The problem</Link></li>
              <li><Link href="#how">How it works</Link></li>
              <li><Link href="#stories">Success stories</Link></li>
              <li><Link href="#contact">Contact</Link></li>
            </ul>
          </nav>

          <div className="hero-grid">
            <div>
              <h1>Atlas. Your idea deserves clarity.</h1>

              <p>
                A business intelligence and strategic decision-support
                platform that helps early-stage founders understand
                their market, weigh their options and choose their
                next move.
              </p>

              <div className="hero-actions">
                <a className="btn" href="#contact">
                  Talk to us about Atlas
                </a>

                <a className="btn ghost" href="#how">
                  See how it works
                </a>
              </div>
            </div>

            <svg
              className="trail-art"
              viewBox="0 0 400 300"
              role="img"
              aria-label="A path showing six stages of business development"
            >
              <path
                className="trail-line"
                pathLength="1"
                d="M40 250 L110 190 L170 215 L230 140 L300 160 L360 50"
              />

              {[
                [40, 250],
                [110, 190],
                [170, 215],
                [230, 140],
                [300, 160],
              ].map(([x, y]) => (
                <circle
                  key={`${x}-${y}`}
                  cx={x}
                  cy={y}
                  r="8"
                  className="node"
                />
              ))}

              <circle
                cx="360"
                cy="50"
                r="22"
                className="node-glow"
              />

              <circle
                cx="360"
                cy="50"
                r="11"
                className="node-last"
              />
            </svg>
          </div>
        </div>
      </header>

      <main>
        <section id="about">
          <div className="wrap narrow">
            <h2 className="lead">
              Every business begins with an idea.
            </h2>

            <p className="body-lg">
              Turning that idea into a sustainable business takes
              research, strategic thinking and hundreds of important
              decisions.
            </p>

            <p className="body-lg">
              Atlas brings essential business intelligence and
              structured decision-making into one environment. It
              helps entrepreneurs understand their business landscape,
              explore market opportunities, evaluate competition,
              identify risks and decide their next strategic move.
            </p>

            <p className="body-lg">
              Whether you are exploring an idea, preparing to launch
              or working to grow your startup, Atlas helps you make
              more informed business decisions.
            </p>
          </div>
        </section>

        <section className="band" id="problem">
          <div className="wrap">
            <h2 className="lead">
              What problem does Atlas solve?
            </h2>

            <p className="sub">
              Early-stage founders have the ambition to build
              something meaningful, but often lack the information,
              resources and strategic clarity to make the right moves.
              Atlas closes that gap.
            </p>

            <div className="services">
              {problems.map((problem) => (
                <article className="svc" key={problem.title}>
                  <h3>{problem.title}</h3>
                  <p>{problem.description}</p>
                </article>
              ))}
            </div>

            <p className="sub">
              Atlas brings these disconnected challenges into one
              structured business intelligence environment.
            </p>
          </div>
        </section>

        <section id="how">
          <div className="wrap">
            <h2 className="lead">How does Atlas work?</h2>

            <p className="sub">
              Atlas follows a structured six-stage decision trail,
              from understanding your business to evaluating your
              next move.
            </p>

            <ol className="trail">
              {trail.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="stories">
          <div className="wrap">
            <h2 className="lead">Customer success stories</h2>

            <p className="sub">
              How founders use Atlas to move from a question to a
              confident decision.
            </p>

            {stories.length > 0 ? (
              <ul className="stories">
                {stories.map((story) => (
                  <li key={story.name}>
                    <h3>{story.name}</h3>
                    <p className="role">{story.role}</p>
                    <p><strong>Challenge.</strong> {story.challenge}</p>
                    <p><strong>Outcome.</strong> {story.outcome}</p>

                    {story.quote && (
                      <blockquote>{story.quote}</blockquote>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <div className="story-empty">
                <h3>Our first founder stories are on the way.</h3>

                <p>
                  We are working with early founders now. Want Atlas
                  to look at your idea and be featured?
                </p>

                <a
                  className="btn dark"
                  href={`mailto:${EMAIL}?subject=Atlas%20success%20story`}
                >
                  Share your story
                </a>
              </div>
            )}
          </div>
        </section>

        <section className="band">
          <div className="wrap narrow">
            <h2 className="lead">The bigger picture</h2>

            <p className="body-lg">
              Atlas aims to give the next generation of founders
              the intelligence to think critically, evaluate
              opportunities and make better business decisions.
            </p>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="wrap">
            <h2>Ready to see where your idea stands?</h2>

            <p>
              Tell us about your business and we will show you how
              Atlas can help. We reply within two working days.
            </p>

            <div className="contact-lines">
              <a
                className="mail"
                href={`mailto:${EMAIL}?subject=Atlas`}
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

      <footer>
        <div className="wrap">
          <span>
            © {new Date().getFullYear()} SpiritWolf Technologies.
            All rights reserved.
          </span>

          <div className="footer-links">
            <Link href="/">Back to main site</Link>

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
