import { Booking } from "./Booking";
import { Segmentation } from "./Segmentation";
import { projects, stack } from "../lib/projects";
import { Links } from "./Links";
import { Contact } from "./Controls";
function Orbit() {
  return (
    <svg aria-hidden="true" viewBox="0 0 460 450" className="orbit">
      <defs>
        <pattern id="dots" patternUnits="userSpaceOnUse" width="16" height="16">
          <circle cx="2" cy="2" r="1" fill="currentColor" opacity=".27" />
        </pattern>
      </defs>
      <rect x="10" y="10" width="440" height="430" fill="url(#dots)" />
      <circle cx="230" cy="224" r="155" fill="#ff602c" />
      <g
        transform="rotate(-35 230 220)"
        stroke="currentColor"
        fill="none"
        strokeWidth="1.6"
      >
        {Array.from({ length: 23 }, (_, i) => (
          <ellipse key={i} cx={230} cy={125 + i * 9} rx={164} ry={79} />
        ))}
      </g>
      <circle cx="365" cy="86" r="23" fill="currentColor" />
      <circle cx="79" cy="326" r="11" fill="currentColor" />
    </svg>
  );
}
export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <small>
            <i />
            Full-stack developer · Seeking internships · Class of 2028
          </small>
          <h1>
            Harsh
            <br />
            Netawat<span>.</span>
          </h1>
          <p>
            I’m a third-year B.Tech student building full-stack web apps and
            exploring data with Python. I’m looking for an internship or junior
            developer role.
          </p>
          <div className="actions heroLinks">
            <a className="btn" href="#projects">
              View Projects ↓
            </a>
            <a className="resume" href="/Harsh-Netawat.pdf" download>
              Résumé ↓
            </a>
            <a className="line" href="#contact">
              Contact Me ↗
            </a>
          </div>
        </div>
        <Orbit />
      </section>
      <section id="projects">
        <small>01 / Selected work</small>
        <h2>Projects</h2>
        <article className="work bookingWork" id="booknow">
          <Booking />
          <div>
            <small>Ticket booking</small>
            <h3>BookNow</h3>
            <p>
              What happens when two people choose the same seat? I used MySQL
              transactions to protect seat reservations during checkout and JWT
              authentication to secure the Express API.
            </p>
            <p className="tools">
              React · TypeScript · Node.js · Express · MySQL
            </p>
            <p className="tools">
              Try the browser simulation to explore a booking conflict. It runs
              locally and never creates a real reservation.
            </p>
            <a
              className="line"
              href="https://github.com/harshnetawat/portfolio/blob/main/app/Booking.tsx"
            >
              Simulation code on GitHub ↗
            </a>
          </div>
        </article>
        {projects.map((p) => (
          <article className="work" key={p.slug}>
            <a href={"/projects/" + p.slug}>
              <img
                loading="lazy"
                width="1440"
                height="900"
                src={"/" + p.slug + ".png"}
                alt={p.name + " workspace screenshot"}
              />
            </a>
            <div>
              <small>{p.type}</small>
              <h3>{p.name}</h3>
              <p>
                {p.problem} {p.features}
              </p>
              <p className="tools">{stack}</p>
              <Links p={p} />
              <a
                aria-label={"Read case study for " + p.name}
                className="case"
                href={"/projects/" + p.slug}
              >
                Read case study →
              </a>
            </div>
          </article>
        ))}
        <Segmentation />
      </section>
      <section className="split" id="about">
        <div>
          <small>02 / Background</small>
          <h2>About me</h2>
          <a className="btn" download href="/Harsh-Netawat.pdf">
            Download résumé ↓
          </a>
        </div>
        <div>
          <p>
            I like working out who should see what in an app, from a private
            task to a public blog post. I also use Python to explore patterns in
            data.
          </p>
          <h3>Education</h3>
          <p>
            B.Tech in Information Technology · Third year
            <br />
            Shri Vaishnav Vidyapeeth Vishwavidyalaya, Indore
            <br />
            Expected June 2028 · CGPA 7.36
          </p>
          <h3>Project experience</h3>
          <p>
            I built web interfaces and server APIs for ticket booking, personal
            tasks, shopping and publishing. My Python work includes analyzing
            retail purchases with K-means.
          </p>
          <h3>Hackathons</h3>
          <p>
            Hack Arena finalist at CodeX 3.0 with Team Syntax Error, PIET
            Haryana, October 2026. We competed in the Open Innovation track
            (PS10).
          </p>
          <p>
            At Void Hacks 8.0, I led a four-person team that submitted a
            proposal to use AI to analyze cyber fraud.
          </p>
          <p>I also took part in Global Game Jam 2026 in Indore.</p>
          <h3>Skills</h3>
          <dl className="skills">
            <dt>Languages</dt>
            <dd>TypeScript, JavaScript, Python, C++, SQL</dd>
            <dt>Web</dt>
            <dd>React, Next.js, Express, Tailwind CSS</dd>
            <dt>Data and tools</dt>
            <dd>PostgreSQL, MySQL, Prisma, pandas, scikit-learn, Git</dd>
          </dl>
        </div>
      </section>
      <section id="contact" className="split">
        <div>
          <small>03 / Contact</small>
          <h2>Get in touch</h2>
          <a href="mailto:harshnetawat@gmail.com" className="line">
            harshnetawat@gmail.com ↗
          </a>
          <p>Messages are stored privately for me to review.</p>
        </div>
        <Contact />
      </section>
    </>
  );
}
