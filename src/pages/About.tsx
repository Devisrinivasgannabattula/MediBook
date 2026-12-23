/*import {Link} from 'react-router-dom';
export default function About(){return <main>
 <section className="about-hero"><div className="about-hero-image"/><div className="about-hero-shade"/><div className="container about-hero-copy"><span className="eyebrow">ABOUT COASTAL CARE</span><h1>Care built around <em>people.</em></h1><p>A welcoming, patient-first hospital experience in Kakinada — with a simpler way to discover doctors and request appointments.</p><Link to="/doctors" className="btn btn-light btn-lg">Meet our doctors <i className="bi bi-arrow-up-right ms-2"/></Link></div></section>
 <section className="container about-intro"><div><span className="eyebrow">OUR APPROACH</span><h2>Clear information.<br/><em>More confident visits.</em></h2></div><div><p>Coastal Care Hospital is a demonstration hospital identity for this MediBook project. The website concept brings doctor discovery, appointment requests and patient reference lookup into one accessible place.</p><p>Our aim is to make the steps before a visit easier to understand — from choosing a specialist to keeping track of a booking request.</p></div></section>
 <section className="about-values"><div className="container about-value-grid"><article><i className="bi bi-heart-pulse"/><h3>Patient-first</h3><p>Simple, clear information for patients and families.</p></article><article><i className="bi bi-calendar2-check"/><h3>Convenient booking</h3><p>Request a suitable appointment time online.</p></article><article><i className="bi bi-shield-lock"/><h3>Privacy matters</h3><p>Look up an appointment using its private reference ID.</p></article></div></section>
 <section className="container about-cta"><div><span className="eyebrow">START HERE</span><h2>Find the care team for your next visit.</h2></div><Link to="/doctors" className="btn btn-brand">Explore doctors <i className="bi bi-arrow-up-right ms-2"/></Link></section>
 </main>}*/
import { Link } from 'react-router-dom';

const highlights = [
  {
    icon: 'bi-building-check',
    title: 'Modern Facilities',
    description:
      'Clean, well-organized consultation spaces designed to keep patients and families comfortable.',
  },
  {
    icon: 'bi-person-badge',
    title: 'Experienced Specialists',
    description:
      'Access verified doctor profiles with clear specialty, qualification, and availability details.',
  },
  {
    icon: 'bi-clock-history',
    title: 'Streamlined Visits',
    description:
      'Reduce waiting room uncertainty by picking an open slot and tracking your request online.',
  },
];

const reviews = [
  {
    name: 'Ananya K.',
    department: 'General Medicine',
    initials: 'AK',
    rating: 5,
    quote:
      'Booking an appointment took less than two minutes. Having a private reference ID made checking my slot status effortless.',
  },
  {
    name: 'Mohan R.',
    department: 'Cardiology Consultation',
    initials: 'MR',
    rating: 5,
    quote:
      'The doctor profiles were clear and easy to compare before visiting. The entire process felt calm and well-organized.',
  },
  {
    name: 'Priya S.',
    department: 'Pediatrics',
    initials: 'PS',
    rating: 5,
    quote:
      'Clean interface and very helpful staff in Kakinada. I appreciated knowing our exact consultation window in advance.',
  },
];

export default function About() {
  return (
    <main>
      <section className="about-hero">
        <div className="about-hero-image" />
        <div className="about-hero-shade" />
        <div className="container about-hero-copy">
          <span className="eyebrow">ABOUT COASTAL CARE</span>
          <h1>
            Care built around <em>people.</em>
          </h1>
          <p>
            A welcoming, patient-first hospital experience in Kakinada — with a
            simpler way to discover doctors and request appointments.
          </p>
        </div>
      </section>

      <section className="container about-intro">
        <div>
          <span className="eyebrow">OUR APPROACH</span>
          <h2>
            Clear information.
            <br />
            <em>More confident visits.</em>
          </h2>
          <img
            src="/hospitalinside.png"
            alt="Coastal Care Hospital building"
            fetchPriority="high"
          />
        </div>
        <div>
          <p>
            Initially the baseline study was undertaken to understand the health-seeking behaviour among the people of Kakinada. The study highlighted the lack of healthcare facilities as one of the prime challenges and concerns for communities thus resulting in setting up of Community Medical Centre (CMC). The centre was equipped with an in-house pharmacy and few Diagnostic services to the public. Two medical officers were manning the centre which offered general and OG consultation, Nebulization and ECG services, etc.

In order to address the increasing demand, AMM Foundation collaborated with Coromandel International, to build a 6000 sq.ft Coastal Care Hospital (CCH). This hospital was inaugurated on 8th February 2021 by Mr. M A Alagappan, Managing Trustee, AMMF.The website concept brings doctor discovery,
            appointment requests and patient reference lookup into one
            accessible place.
          </p>
          <p>
            At CCH, apart from general OPD services, OG, Cardiology, Ophthalmology, Dental, and Physiotherapy are offered at a very nominal cost. Digital X-Ray, CT scan, Ultrasound, Fully automised Biochemistry analyser, etc are some of the highlights of the hospital. Regular outreach awareness programs and services help in reaching out to the rural masses.
          </p>
        </div>
      </section>

      <section className="about-values">
        <div className="container about-value-grid">
          <article>
            <i className="bi bi-heart-pulse" />
            <h3>Patient-first</h3>
            <p>Simple, clear information for patients and families.</p>
          </article>
          <article>
            <i className="bi bi-calendar2-check" />
            <h3>Convenient booking</h3>
            <p>Request a suitable appointment time online.</p>
          </article>
          <article>
            <i className="bi bi-shield-lock" />
            <h3>Privacy matters</h3>
            <p>Look up an appointment using its private reference ID.</p>
          </article>
        </div>
      </section>

      {/* Expanded Hospital Highlights Section */}
      <section className="section container">
        <div className="section-heading reveal-on-scroll">
          <div>
            <span className="eyebrow">WHY COASTAL CARE</span>
            <h2>
              Thoughtful care at every <em>step.</em>
            </h2>
            <p>
              Built to remove guesswork from scheduling and give patients clarity
              before they walk through the door.
            </p>
          </div>
        </div>

        <div className="about-value-grid reveal-on-scroll">
          {highlights.map((item) => (
            <article key={item.title} className="story-card">
              <i className={`bi ${item.icon}`} />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Patient Reviews Cards Section */}
      <section className="section container">
        <div className="section-heading reveal-on-scroll">
          <div>
            <span className="eyebrow">PATIENT STORIES</span>
            <h2>
              Trusted by families in <em>Kakinada.</em>
            </h2>
            <p>
              Real feedback from patients who used Coastal Care to book and
              manage their visits.
            </p>
          </div>
        </div>

        <div className="about-value-grid reveal-on-scroll">
          {reviews.map((review) => (
            <article key={review.name} className="story-card">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <div className="d-flex align-items-center gap-2">
                  <span
                    className="badge rounded-pill text-bg-light border"
                    style={{ padding: '0.55rem 0.7rem', fontWeight: 600 }}
                  >
                    {review.initials}
                  </span>
                  <div>
                    <strong className="d-block">{review.name}</strong>
                    <small className="text-muted">{review.department}</small>
                  </div>
                </div>
                <div aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <i
                      key={idx}
                      className="bi bi-star-fill text-warning me-1"
                    />
                  ))}
                </div>
              </div>
              <p className="mb-0">“{review.quote}”</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container about-cta">
        <div>
          <span className="eyebrow">START HERE</span>
          <h2>Find the care team for your next visit.</h2>
        </div>
        <Link to="/doctors" className="btn btn-brand">
          Explore doctors 
        </Link>
      </section>
    </main>
  );
}
