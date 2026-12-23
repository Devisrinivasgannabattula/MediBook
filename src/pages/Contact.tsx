//import {Link} from 'react-router-dom';export default function Contact(){return <main><section className="page-hero"><div className="container"><span className="eyebrow">PATIENT SUPPORT</span><h1>We're here to <em>help.</em></h1><p>Contact the appointment desk for booking questions, corrections and schedule details.</p></div></section><section className="container content-section contact-grid"><article className="contact-card"><i className="bi bi-hospital"/><h2>Coastal Care Hospital</h2><p>Kakinada, Andhra Pradesh, India</p><div className="contact-line"><b>Appointment office</b><span>0884-XXXXXXX</span><small>Demo placeholder only. Replace with the hospital's verified office number before deployment.</small></div><div className="contact-line"><b>Office hours</b><span>Confirm current desk hours by phone.</span></div><div className="contact-line"><b>For appointment corrections</b><span>Keep your patient reference ID ready. Staff should verify patient identity before changing any booking.</span></div><Link to="/faq" className="btn btn-outline-brand mt-3">Read appointment support FAQs</Link></article><article className="contact-card contact-secondary"><i className="bi bi-calendar2-check"/><h2>Manage your visit</h2><p>Already requested an appointment?</p><Link to="/track" className="btn btn-outline-brand">Track with reference ID</Link><Link to="/faq" className="text-link mt-3">Read appointment FAQs <i className="bi bi-arrow-up-right"/></Link><p className="small-muted mt-4">This is a demonstration hospital identity for a portfolio project. Replace all sample contact information with verified details and obtain authorization before presenting it as a real hospital service.</p></article></section></main>}

import { Link } from 'react-router-dom';

export default function Contact() {
    return (
        <main className="w-100">

            {/* PAGE HERO */}
            <section className="page-hero text-center">
                <div className="container">
                    <span className="eyebrow">PATIENT SUPPORT</span>

                    <h1>
                        We're here to <em>help.</em>
                    </h1>

                    <p className="mx-auto">
                        Contact the appointment desk for booking questions,
                        corrections and schedule details.
                    </p>
                </div>
            </section>

            {/* CENTERED CONTACT SECTION */}
            <section className="container content-section">
                <div className="row justify-content-center align-items-center g-4">

                    <div className="col-12 col-sm-11 col-md-9 col-lg-7 col-xl-6">

                        <article className="contact-card text-center w-100 p-3 p-md-4">

                            <div className="mb-3">
                                <i className="bi bi-hospital fs-1" />
                            </div>

                            <h2>Coastal Care Hospital</h2>

                            <p className="mb-4">
                                <i className="bi bi-geo-alt-fill me-2" />
                                Kakinada, Andhra Pradesh, India
                            </p>

                            <div className="contact-line text-center">
                                <b>
                                    <i className="bi bi-telephone-fill me-2" />
                                    Appointment Office
                                </b>

                                <span>
                                    <a href="tel:+917702670199">
                                        +91 7702670199
                                    </a>
                                </span>

                                <small>
                                    For appointment-related queries only
                                </small>
                            </div>

                            <div className="contact-line text-center">
                                <b>
                                    <i className="bi bi-clock-fill me-2" />
                                    Office Hours
                                </b>

                                <span>9:30 AM – 8:00 PM</span>
                            </div>

                            <div className="contact-line text-center">
                                <b>
                                    <i className="bi bi-shield-check me-2" />
                                    Appointment Corrections
                                </b>

                                <span>
                                    Keep your patient reference ID ready.
                                    Staff should verify patient identity
                                    before changing any booking.
                                </span>
                            </div>

                            <div className="d-flex justify-content-center mt-4">
                                <Link
                                    to="/faq"
                                    className="btn btn-outline-brand"
                                >
                                    Read Appointment FAQs
                                    <i className="bi bi-arrow-right ms-2" />
                                </Link>
                            </div>

                        </article>

                    </div>
                </div>
            </section>

        </main>
    );
}
