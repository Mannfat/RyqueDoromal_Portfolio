import Nav from '../../components/Nav';
import JournalPhoto from '../../components/JournalPhoto';

export default function Journal() {
  return (
    <>
      <Nav />
      <main className="journal-page">
        <section className="journal-intro">
          <div className="wrap journal-cover">
            <div className="journal-heading">
              <p className="journal-kicker">Learning journal · 24 November 2026</p>
              <h1>Learning beyond the <span className="journal-heading-final-word">classroom.</span></h1>
              <p className="mute">Notes and reflections from visits to organizations in Davao City, and the ideas I took away from each one.</p>
            </div>
            <img
              className="journal-cover-image"
              src="/journal/05_Journal_Cover.jpg"
              alt="Cover of Ryque Valen Doromal's HCDC Learning Journal"
            />
          </div>
        </section>

        <section className="journal-entries">
          <div className="wrap">
            <div className="journal-section-heading">
              <h2>Field visit notes</h2>
              <p className="mute">Four visits, four perspectives on technology and service.</p>
            </div>
            <div className="journal-grid">
              <article className="journal-entry">
                <JournalPhoto photos={[
                  { src: '/journal/04_Active_System.jpg', alt: 'Handwritten journal reflection about Active System Software Inc.' },
                  { src: '/journal/active-system-01.jpg', alt: 'Active System Software Inc. office display showing company offices' },
                  { src: '/journal/active-system-02.jpg', alt: 'Active System Software Inc. display featuring client companies' },
                  { src: '/journal/active-system-03.jpg', alt: 'Students attending a presentation at Active System Software Inc.' },
                ]} />
                <div className="journal-entry-copy">
                  <p className="journal-kicker">01 · Business technology</p>
                  <h3>Active System Software Inc.</h3>
                  <p className="mute">A reflection on how software solutions support businesses and contribute to their day-to-day operations and growth.</p>
                </div>
              </article>
              <article className="journal-entry">
                <JournalPhoto photos={[
                  { src: '/journal/03_Jairosoft.jpg', alt: 'Handwritten journal reflection about Jairosoft' },
                  { src: '/journal/jairosoft-01.jpg', alt: 'Computer lab with networking equipment at Jairosoft' },
                  { src: '/journal/jairosoft-02.jpg', alt: 'Students posing together during their Jairosoft visit' },
                ]} />
                <div className="journal-entry-copy">
                  <p className="journal-kicker">02 · Software and AI</p>
                  <h3>Jairosoft</h3>
                  <p className="mute">An introduction to tools used in the IT industry, responsible AI use, and Bubble.io as a platform for application development.</p>
                </div>
              </article>
              <article className="journal-entry">
                <JournalPhoto photos={[
                  { src: '/journal/02_Central_Communication.jpg', alt: 'Handwritten journal reflection about Davao City Central Communication and Emergency Response' },
                  { src: '/journal/davao-central-01.jpg', alt: 'Students visiting a fire auxiliary service station and its fire trucks' },
                  { src: '/journal/davao-central-02.jpg', alt: 'Urban search and rescue office at Davao City Central Communication' },
                  { src: '/journal/davao-central-03.jpg', alt: 'Emergency responder demonstrating equipment inside an ambulance' },
                ]} />
                <div className="journal-entry-copy">
                  <p className="journal-kicker">03 · Emergency response</p>
                  <h3>Davao City Central Communication</h3>
                  <p className="mute">Learning how emergency reports are handled and how responders coordinate assistance for people in need.</p>
                </div>
              </article>
              <article className="journal-entry">
                <JournalPhoto photos={[
                  { src: '/journal/01_Public_Safety.jpg', alt: 'Handwritten journal reflection about Public Safety and Security Office' },
                  { src: '/journal/public-safety-01.jpg', alt: 'Students visiting the Public Safety and Security Office in Davao City' },
                ]} />
                <div className="journal-entry-copy">
                  <p className="journal-kicker">04 · Public service</p>
                  <h3>Public Safety and Security Office</h3>
                  <p className="mute">A look at how security cameras and monitoring help keep public spaces safe, alongside the importance of authorization when operating drones.</p>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
