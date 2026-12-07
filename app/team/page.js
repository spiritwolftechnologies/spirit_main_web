
import Link from "next/link";
import { EMAIL, PHONES, LINKEDIN } from "../site";
import CurrentYear from "../current-year";
import MobileMenu from "../mobile-menu";
import "./team.css";

export const metadata = {
  title: "Meet our team | SpiritWolf Technologies",
  description: "The people behind SpiritWolf Technologies.",
};

const team = [
  {
    name: "Sagnik Dutta",
    role: "Founder & Chief Executive Officer (CEO)",
    photo: "/team/sagnik-dutta.jpg",
    bio: [
      "Leads corporate strategy, business development and execution. A business strategist focused on building scalable ventures and turning complex market challenges into sustainable opportunities.",
    ],
  },
  {
    name: "Meet Shah",
    role: "Technical Co-Founder and Product Engineer",
    photo: "/team/meet-shah.jpg",
    bio: [
      "Leads product engineering, architecture and technical strategy. Focused on building scalable products that turn market challenges into technology-led opportunities.",
    ],
  },
  {
    name: "Sai Prasad",
    role: "Technical Co-Founder & Chief Technology Officer (CTO)",
    photo: "/team/sai-prasad.jpg",
    bio: [
      "Leads technical vision, product engineering and technology strategy as CTO. Works across full-stack development, AI solutions and system architecture to build products that are scalable and reliable.",
    ],
  },
  {
    name: "M. Niranjan Reddy",
    role: "Chief Operating Officer (COO) & Co-Founder",
    photo: "/team/niranjan-reddy.jpg",
    bio: [
      "Drives day-to-day operations, execution and customer success. A problem solver across software engineering, data analytics and operations.",
    ],
  },
  {
    name: "Ruth",
    role: "Strategy and Business Analysis Associate",
    photo: "/team/ruth.jpg",
    bio: [
      "Supports strategic decisions through competitor research, market analysis and industry trends, and turns findings into clear recommendations and reports.",
    ],
  },
  {
    name: "Harshit Sai S",
    role: "AI/ML Engineer",
    photo: "/team/harshit-sai-s.jpg",
    bio: [
      "Building innovative, AI-powered applications through applied Machine Learning and Artificial Intelligence.",
    ],
  },
  // Add more people here:
  // { name: "Full Name", role: "Role title", photo: "/team/name.jpg", bio: ["Short bio."] },
];

const nav = [
  ["About", "/#about"],
  ["Atlas", "/atlas"],
  ["Team", "/team"],
  ["Contact", "/#contact"],
];

function getInitials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
}

function Avatar({ member, large = false }) {
  return (
    <div className={large ? "avatar lg" : "avatar"}>
      {member.photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={member.photo}
          alt={`Portrait of ${member.name}`}
          loading="lazy"
        />
      ) : (
        <span aria-hidden="true">
          {getInitials(member.name)}
        </span>
      )}
    </div>
  );
}

export default function Team() {
  const [lead, ...others] = team;

  return (
    <>
      <header className="hero">
        <div className="wrap">
          <nav className="site-nav" aria-label="Main">
            <Link className="brand" href="/">
              <img
                className="brand-mark"
                src="/team/mark-light.png"
                alt=""
              />
              SpiritWolf Technologies
            </Link>

            <ul>
              {nav.map(([label, href]) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
            <MobileMenu items={nav} />
          </nav>

          <div className="team-hero">
            <h1>Meet our team.</h1>
            <p>
              The people behind SpiritWolf Technologies, building
              intelligent solutions with practical intelligence
              and purposeful execution.
            </p>
          </div>
        </div>
      </header>

      <main>
        <section>
          <div className="wrap">

            {lead && (
              <article className="founder">
                <Avatar member={lead} large />

                <div>
                  <h2>{lead.name}</h2>
                  <p className="role">{lead.role}</p>

                  {lead.bio.map((paragraph, index) => (
                    <p className="bio" key={index}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </article>
            )}

            {others.length > 0 && (
              <ul className="team">
                {others.map((member) => (
                  <li key={member.name}>
                    <Avatar member={member} />

                    <h3>{member.name}</h3>

                    <p className="role">
                      {member.role}
                    </p>

                    {member.bio.map((paragraph, index) => (
                      <p className="bio" key={index}>
                        {paragraph}
                      </p>
                    ))}
                  </li>
                ))}
              </ul>
            )}

          </div>
        </section>

        <section className="contact" id="contact">
          <div className="wrap">
            <h2>Want to work with the pack?</h2>

            <p>
              Whether you have a project, an idea or want to join us,
              we would like to hear from you.
            </p>

            <div className="contact-lines">
              <a className="mail" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>

              {PHONES.map(([label, tel]) => (
                <a className="mail" key={tel} href={`tel:${tel}`}>
                  {label}
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <span>© <CurrentYear /> SpiritWolf Technologies. All rights reserved.</span>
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
