import Nav from '../components/Nav';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import CertificateCard from '../components/CertificateCard';
import ContactForm from '../components/ContactForm';
import SnakeGame from '../components/SnakeGame';
import { stack } from '../data/portfolio';
import { socials, email, journey } from '../data/site';

export default function () {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <section id="about"><div className="wrap about">
          <img className="about-photo" src="/ryque-photo.jpg" alt="Ryque Valen Doromal" />
          <div>
            <p>I’m Ryque Valen Doromal, a Bachelor of Science in Information Technology student who goes by RYQ. I’m drawn to software, web and mobile development, and database management, and I like projects where code meets a real system, including hardware.</p>
            <p>I keep growing through academic projects and hands-on experiments, turning ideas into applications that work. This portfolio shows what I’ve explored so far.</p>
          </div>
        </div></section>

        <section id="stack"><div className="wrap">
          <h2>Tech stack</h2>
          <p className="mute">Technologies I’ve explored and used in my projects.</p>
          <div className="stack">
            {stack.map(([t, list, c]) => (
              <div className="grp" key={t}><h3>{t}</h3>
                <div className="chips">{list.map(x => <span className="chip" key={x} style={{ '--c': c }}><i />{x}</span>)}</div>
              </div>
            ))}
            <SnakeGame />
          </div>
        </div></section>

        <section id="projects"><div className="wrap">
          <h2>Featured projects</h2>
          <p className="mute">Selected projects from web, mobile, database and hardware development.</p>
          <Projects />
        </div></section>

        <section id="journey"><div className="wrap">
          <h2>Development journey</h2>
          <ol className="tl">
            {journey.map(([t, d]) => <li key={t}><h3>{t}</h3><p className="mute">{d}</p></li>)}
          </ol>
        </div></section>

        <section id="education"><div className="wrap edu">
          <h2>Education</h2>
          <div className="edu-list">
            <article className="edu-card">
              <img src="/hcdc-logo.png" alt="Holy Cross of Davao College logo" />
              <div>
                <h3>Holy Cross of Davao College</h3>
                <p>Bachelor of Science in Information Technology (BSIT)</p>
                <p className="mute">Currently 3rd Year College</p>
              </div>
            </article>
            <article className="edu-card">
              <img src="/holy-child-logo.jpg" alt="Holy Child College of Davao logo" />
              <div>
                <h3>Holy Child College of Davao</h3>
                <p>Information Communication Technology (ICT) Strand</p>
                <p className="mute">Graduated Senior High School · AY 2023–2024</p>
              </div>
            </article>
            <article className="edu-card">
              <img src="/sto-nino-logo.jpg" alt="Sto. Niño National High School logo" />
              <div>
                <h3>Sto. Niño National High School</h3>
                <p className="mute">Graduated Junior High School · AY 2021–2022</p>
              </div>
            </article>
            <article className="edu-card">
              <img src="/holy-cross-mintal-logo.png" alt="Holy Cross of Mintal logo" />
              <div>
                <h3>Holy Cross of Mintal</h3>
                <p className="mute">Graduated Elementary School · AY 2017–2018</p>
              </div>
            </article>
          </div>
        </div></section>

        <section id="certs"><div className="wrap">
          <h2>Certificates</h2>
          <div className="gal">
            <CertificateCard
              image="/davao-educational-tour-certificate.jpg"
              alt="Educational Tour in Davao certificate"
              title="Educational Tour In Davao"
              organization="World of Adventures Travel and Tours"
              date="24 November 2026"
            />
            <CertificateCard
              image="/networking-basics-certificate.png"
              alt="Networking Basics certificate"
              title="Networking Basics"
              organization="Cisco Networking Academy"
              date="15 May 2026"
            />
          </div>
        </div></section>

        <section id="contact"><div className="wrap">
          <h2>Let’s build something.</h2>
          <p className="mute">Open to learning opportunities, internships and collaborations.</p>
          <a className="big" href={`mailto:${email}`}>{email}</a>
          <ContactForm email={email} />
          <div className="soc" style={{ animation: 'none' }}>{socials.map(s => <a key={s.name} href={s.href}>{s.name}</a>)}</div>
        </div></section>
      </main>
      <footer><div className="wrap"><span>© Ryque Valen Doromal (RYQ)</span><a href="#hero">Back to top</a></div></footer>
    </>
  );
}
