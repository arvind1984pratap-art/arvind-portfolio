import ThemeToggle from "./components/ThemeToggle";
import ThesisList from "./components/ThesisList";
import { profile, pillars, areas, theses, experience } from "../data/data";

export default function Home() {
  const stats = [
    [`${profile.years}+`, "Years of experience"],
    [theses.length, "Theses guided or examined"],
    [theses.filter((t) => t.level === "PhD").length, "Doctoral theses"],
    [theses.filter((t) => t.role.includes("upervisor")).length, "As supervisor"],
  ];

  return (
    <>
      <header className="nav">
        <div className="wrap">
          <a className="brand" href="#top">A. P. Singh</a>
          <nav>
            <a href="#about">About</a>
            <a href="#thesis">Thesis</a>
            <a href="#research">Research</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main id="top">
        <div className="wrap hero">
          <div className="eyebrow">{profile.title} · {profile.years} years of experience</div>
          <h1>{profile.name}</h1>
          <p className="lead">{profile.lead}</p>
          <div className="btns">
            <a className="btn primary" href="#thesis">View thesis work</a>
            <a className="btn ghost" href="#contact">Get in touch</a>
          </div>
          <div className="stats">
            {stats.map(([n, label]) => (
              <div className="stat" key={label}><b>{n}</b><span>{label}</span></div>
            ))}
          </div>
        </div>

        <section id="about">
          <div className="wrap">
            <h2>About</h2>
            <p className="sub">{profile.about}</p>
            <div className="cols">
              {pillars.map((p) => (
                <div className="card" key={p.t}>
                  <h3>{p.t}</h3>
                  <p style={{ margin: 0, color: "var(--muted)" }}>{p.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="thesis">
          <div className="wrap">
            <h2>Thesis Exposure</h2>
            <p className="sub">Theses supervised, co-supervised and examined. Filter by level or search by topic, student or year.</p>
            <ThesisList theses={theses} />
          </div>
        </section>

        <section id="research">
          <div className="wrap">
            <h2>Research &amp; Teaching</h2>
            <p className="sub">Areas of focus and the subjects I teach.</p>
            <div className="cols">
              {areas.map((a) => (
                <div className="card" key={a.t}>
                  <h3>{a.t}</h3>
                  <div className="tags">
                    {a.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="experience">
          <div className="wrap">
            <h2>Experience</h2>
            <div className="timeline">
              {experience.map((e) => (
                <div className="tl" key={e.role}>
                  <small>{e.when}</small>
                  <h3>{e.role}, {e.org}</h3>
                  <p>{e.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact">
          <div className="wrap contact">
            <h2>Contact</h2>
            <p className="sub">Open to thesis supervision, examination, collaborations and academic enquiries.</p>
            <div className="card" style={{ maxWidth: 480 }}>
              <a className="row" href={`mailto:${profile.email}`}><span className="ic">✉</span><span>{profile.email}</span></a>
              <a className="row" href={`tel:${profile.phoneRaw}`}><span className="ic">☎</span><span>{profile.phone}</span></a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">© {new Date().getFullYear()} {profile.name}</div>
      </footer>
    </>
  );
}
