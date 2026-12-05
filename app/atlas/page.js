import Link from "next/link";
import { EMAIL, PHONES, LINKEDIN } from "../site";
import "./atlas.css";

export const metadata = {
  title: "Atlas | Your idea deserves clarity | SpiritWolf Technologies",
  description:
    "Atlas is a business intelligence and strategic decision-support platform that helps early-stage founders understand their market, competition, risks and next move.",
};

const problems = [
  ["Understanding whether an idea can become a business", "Founders need to know whether their idea meets a genuine market need, who their potential customers are and what opportunities exist."],
  ["Knowing where the market stands", "Industry dynamics, customer behaviour, demand and emerging trends are hard to understand without dedicated research resources."],
  ["Understanding the competition", "Founders need to know who they compete against, how existing businesses operate and where there is room to differentiate."],
  ["Making decisions without a clear direction", "Pricing, positioning, customer acquisition, business models and expansion all need careful evaluation. Poorly informed decisions cost early-stage businesses time and money."],
  ["Identifying risks before they grow", "Spotting weaknesses, challenges and alternative scenarios early helps founders prepare."],
];

const trail = [
  ["Understand your business", "Share your idea, objectives, business model and relevant information. Atlas establishes the context of your business."],
  ["Explore your market", "Understand your industry, potential customers, market conditions and the opportunities that matter to you."],
  ["Understand your competition", "Examine competitors, their positioning, strengths and weaknesses, and the gaps in the market."],
  ["Identify opportunities and risks", "Explore growth opportunities, business challenges, vulnerabilities and areas that need attention."],
  ["Evaluate decisions and alternatives", "Compare possible decisions and approaches, and explore the consequences of each direction through Counter-Decision Intelligence."],
  ["Determine your next move", "Receive structured insights and strategic recommendations to help you weigh your options and decide how to move forward."],
];

// Customer success stories. Add ONLY real, approved stories here; the section shows
// them automatically and hides the "coming soon" card once the list is not empty.
// { name: "Founder or company", role: "Their role", challenge: "One line", outcome: "One line", quote: "Optional quote they approved" }
const stories = [];

export default function Atlas() {
  return (
    <>
      <header className="hero">
        <div className="wrap">
          <nav aria-label="Main">
            <Link className="brand" href="/">
              <img className="brand-mark" src="/team/mark-light.png" alt="" />
              SpiritWolf Technologies
            </Link>
            <ul>
              <li><a href="#about">About</a></li>
              <li><Link href="/team">Team</Link></li>
              <li><a href="#problem">The problem</a></li>
              <li><a href="#how">How it works</a></li>
              <li><a href="#stories">Success stories</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
          <div className="hero-grid">
            <div>
              <h1>Atlas. Your idea deserves clarity.</h1>
              <p>
                A business intelligence and strategic decision-support platform that helps
                early-stage founders understand their market, weigh their options and choose
                their next move.
              </p>
              <a className="btn" href="#contact">Talk to us about Atlas</a>
              <a className="btn ghost" href="#how">See how it works</a>
            </div>
            <svg className="trail-art" viewBox="0 0 400 300" role="img" aria-label="A path of six steps climbing from a first idea to a clear next move">
              <path className="trail-line" pathLength="1" d="M40 250 L110 190 L170 215 L230 140 L300 160 L360 50" />
              {[[40,250],[110,190],[170,215],[230,140],[300,160]].map(([x, y]) => (
                <circle key={x} cx={x} cy={y} r="8" className="node" />
              ))}
              <circle cx="360" cy="50" r="22" className="node-glow" />
              <circle cx="360" cy="50" r="11" className="node-last" />
            </svg>
          </div>
        </div>
      </header>

      <main>
        <section id="about">
          <div className="wrap narrow">
            <h2 className="lead">Every business begins with an idea.</h2>
            <p className="body-lg">
              Turning that idea into a sustainable business takes research, strategic thinking
              and hundreds of important decisions.
            </p>
            <p className="body-lg">
              Atlas brings essential business intelligence and structured decision-making into
              one environment. It helps entrepreneurs understand their business landscape,
              explore market opportunities, evaluate competition, identify risks and decide
              their next strategic move.
            </p>
            <p className="body-lg">
              Whether you are exploring an idea, preparing to launch or working to grow your
              startup, Atlas helps you make more informed business decisions.
            </p>
          </div>
        </section>

        <section className="band" id="problem">
          <div className="wrap">
            <h2 className="lead">What problem does Atlas solve?</h2>
            <p className="sub">
              Early-stage founders have the ambition to build something meaningful, but often
              lack the information, resources and strategic clarity to make the right moves.
              Atlas closes that gap.
            </p>
            <div className="services">
              {problems.map(([title, text]) => (
                <div className="svc" key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
            <p className="sub">
              Atlas brings these disconnected challenges into one structured business
              intelligence environment.
            </p>
          </div>
        </section>

        <section id="how">
          <div className="wrap">
            <h2 className="lead">How does Atlas work?</h2>
            <p className="sub">
              Atlas follows a structured six-stage decision trail, from understanding your
              business to evaluating your next move.
            </p>
            <ol className="trail">
              {trail.map(([title, text]) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="stories">
          <div className="wrap">
            <h2 className="lead">Customer success stories</h2>
            <p className="sub">How founders use Atlas to move from a question to a confident decision.</p>
            {stories.length > 0 ? (
              <ul className="stories">
                {stories.map((st) => (
                  <li key={st.name}>
                    <h3>{st.name}</h3>
                    <p className="role">{st.role}</p>
                    <p><b>Challenge.</b> {st.challenge}</p>
                    <p><b>Outcome.</b> {st.outcome}</p>
                    {st.quote && <blockquote>“{st.quote}”</blockquote>}
                  </li>
                ))}
              </ul>
            ) : (
              <div className="story-empty">
                <h3>Our first founder stories are on the way.</h3>
                <p>We are working with early founders now. Want Atlas to look at your idea and be featured?</p>
                <a className="btn dark" href={`mailto:${EMAIL}?subject=Atlas%20success%20story`}>Share your story</a>
              </div>
            )}
          </div>
        </section>

        <section className="band">
          <div className="wrap narrow">
            <h2 className="lead">The bigger picture</h2>
            <p className="body-lg">
              Atlas aims to give the next generation of founders the intelligence to think
              critically, evaluate opportunities and make better business decisions.
            </p>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="wrap">
            <h2>Ready to see where your idea stands?</h2>
            <p>Tell us about your business and we will show you how Atlas can help. We reply within two working days.</p>
            <div className="contact-lines">
              <a className="mail" href={`mailto:${EMAIL}?subject=Atlas`}>{EMAIL}</a>
              {PHONES.map(([label, tel]) => (
                <a className="mail" key={tel} href={`tel:${tel}`}>{label}</a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <span>© {new Date().getFullYear()} SpiritWolf Technologies. All rights reserved.</span>
          <div className="footer-links">
            <Link href="/">Back to main site</Link>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="SpiritWolf Technologies on LinkedIn">LinkedIn</a>
          </div>
        </div>
      </footer>
    </>
  );
}
