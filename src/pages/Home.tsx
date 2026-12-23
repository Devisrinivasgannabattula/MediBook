
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import type { Doctor } from '../types';
import DoctorCard from '../components/DoctorCard';
import HospitalGallery from '../components/HospitalGallery';
import HospitalMap from '../components/HospitalMap';

export default function Home() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [retry, setRetry] = useState(0);

  // Load featured doctors safely
  useEffect(() => {
    const controller = new AbortController();

    const loadDoctors = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await api.get<Doctor[]>('/doctors', {
          signal: controller.signal,
        });

        if (!controller.signal.aborted) {
          setDoctors(
            Array.isArray(response.data)
              ? response.data.slice(0, 3)
              : []
          );
        }
      } catch (err: unknown) {
        if (controller.signal.aborted) return;

        setError(
          err instanceof Error
            ? err.message
            : 'Unable to load doctor profiles.'
        );

        setDoctors([]);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadDoctors();

    return () => {
      controller.abort();
    };
  }, [retry]);

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-orb orb-one" />

        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="hero-kicker">
              
              COASTAL CARE HOSPITAL · KAKINADA
            </span>

            <h1>
              Care that feels personal.
              <em> Appointments made simple.</em>
            </h1>

            <p>
              Welcome to Coastal Care Hospital, Kakinada.
              Explore our care team, request an appointment
              and track your booking with a private patient reference.
            </p>


           
          </div>

          <div className="hero-visual">
            <div className="hero-image">
              <img
                src="/coastal-care-hospital.webp"
                alt="Coastal Care Hospital building"
                fetchPriority="high"
              />
            </div>

            
          </div>
        </div>

        <div className="hero-wave" />
      </section>

      {/* TRUST SECTION */}
      <section className="container trust-strip reveal-on-scroll">
        <div>
          <i className="bi bi-person-badge" />
          <span>Most Experienced Doctors</span>
        </div>

        <div>
          <i className="bi bi-calendar2-week" />
          <span>Convenient scheduling</span>
        </div>

        <div>
          <i className="bi bi-heart-pulse" />
          <span>Trusted Care</span>
        </div>
      </section>

      {/* HOSPITAL IMAGE CAROUSEL */}
      <HospitalGallery />

           {/* STICKY STACKING SECTION */}
      <section className="hospital-story">
        <div className="hospital-story-backdrop" aria-hidden="true" />

        <div className="container hospital-story-inner">
          <div className="story-intro reveal-on-scroll">
            <span className="eyebrow">
              A CALMER WAY TO PLAN CARE
            </span>

            <h2>
              Thoughtful care.
              <br />
              <em>Clear next steps.</em>
            </h2>

            <p>
              From finding the right specialist to checking your
              appointment status, keep the important details together.
            </p>
          </div>

          <div className="story-stack">
            <article className="story-card reveal-on-scroll">
              <span>01 / DISCOVER</span>

              <i className="bi bi-person-heart" />

              <h3>Meet the right specialist</h3>

              <p>
                Browse doctor profiles and specialties before
                choosing who to visit.
              </p>

              <Link to="/doctors">
                Explore doctors
                <i className="bi bi-arrow-up-right ms-1" />
              </Link>
            </article>

            <article className="story-card reveal-on-scroll">
              <span>02 / SCHEDULE</span>

              <i className="bi bi-calendar2-check" />

              <h3>Request your appointment</h3>

              <p>
                Choose a preferred date and available time,
                then keep your patient reference safe.
              </p>

              <Link to="/doctors">
                Book an appointment
                <i className="bi bi-arrow-up-right ms-1" />
              </Link>
            </article>

            <article className="story-card reveal-on-scroll">
              <span>03 / STAY INFORMED</span>

              <i className="bi bi-shield-check" />

              <h3>Track with your unique ID</h3>

              <p>
                Look up only your own booking using the
                reference provided after submission.
              </p>

              <Link to="/track">
                Track my appointment
                <i className="bi bi-arrow-up-right ms-1" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* HOSPITAL FACTS */}
      <section className="container hospital-facts">
        <div>
          <i className="bi bi-geo-alt" />

          <span>
            <b>Visit us</b>
            Kakinada, Andhra Pradesh
          </span>
        </div>

        <div>
          <i className="bi bi-clock" />

          <span>
            <b>Appointment support</b>
            Call the hospital desk for schedule corrections
          </span>
        </div>

        <div>
          <i className="bi bi-shield-check" />

          <span>
            <b>Private tracking</b>
            Use your booking reference to check status
          </span>
        </div>
      </section>
      {/* HOSPITAL MAP */}
      <HospitalMap />
    </>
  );
}
