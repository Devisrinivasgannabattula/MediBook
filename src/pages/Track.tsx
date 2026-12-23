import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api/client';

type TrackResult = {
    referenceCode: string;
    patientName: string;
    doctorName: string;
    doctorSpecialty: string;
    doctorPhone?: string;
    doctorEmail?: string;
    appointmentDate: string;
    appointmentTime: string;
    status: string;
    reason: string;
};

export default function Track() {
    const [params] = useSearchParams();

    const [code, setCode] = useState(params.get('reference') || '');
    const [result, setResult] = useState<TrackResult | null>(null);
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);

    async function lookup(e: React.FormEvent) {
        e.preventDefault();

        setBusy(true);
        setError('');
        setResult(null);

        try {
            const r = await api.get<TrackResult>(
                `/appointments/track/${encodeURIComponent(code.trim())}`
            );

            setResult(r.data);
        } catch (e) {
            setError((e as Error).message);
        } finally {
            setBusy(false);
        }
    }

    return (
        <main>
            {/* Page Hero */}
            <section className="page-hero">
                <div className="container">
                    <span className="eyebrow">PRIVATE APPOINTMENT LOOKUP</span>

                    <h1>
                        Track your <em>booking.</em>
                    </h1>

                    <p>
                        Enter the patient reference ID provided after submitting
                        your appointment request.
                    </p>
                </div>
            </section>

            {/* Appointment Lookup */}
            <section className="container content-section">
                <div className="lookup-card">
                    <div className="text-center mb-4">
                        <i className="bi bi-calendar2-check fs-1 text-success"></i>

                        <h2 className="mt-2">Appointment Reference</h2>

                        <p className="small-muted">
                            Example format: CCK-A1B2C3D4E5F6
                        </p>
                    </div>

                    <form onSubmit={lookup}>
                        <div className="field">
                            <label htmlFor="patient-reference">
                                Patient Reference ID
                            </label>

                            <input
                                id="patient-reference"
                                type="text"
                                required
                                value={code}
                                onChange={(e) => setCode(e.target.value)}
                                placeholder="Enter your CCK reference"
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-brand mt-3 w-100"
                            disabled={busy}
                        >
                            {busy ? 'Checking...' : 'Find My Appointment'}

                            <i className="bi bi-search ms-2"></i>
                        </button>
                    </form>

                    {/* Error Message */}
                    {error && (
                        <div className="alert alert-warning mt-3" role="alert">
                            <i className="bi bi-exclamation-circle me-2"></i>
                            {error}
                        </div>
                    )}

                    {/* Appointment Result */}
                    {result && (
                        <div className="tracking-result mt-4">
                            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
                                <span className="eyebrow">
                                    APPOINTMENT DETAILS
                                </span>

                                <span
                                    className={`status-pill ${(result.status || 'pending').toLowerCase()}`}
                                >
                                    {result.status}
                                </span>
                            </div>

                            <h3>{result.patientName}</h3>

                            <p className="mb-3">
                                <b>{result.referenceCode}</b>
                            </p>

                            <div className="patient-appointment-details">
                                <span>
                                    <i className="bi bi-person-badge me-2"></i>
                                    Dr. {result.doctorName}
                                </span>

                                <span>
                                    <i className="bi bi-heart-pulse me-2"></i>
                                    {result.doctorSpecialty}
                                </span>

                                <span>
                                    <i className="bi bi-calendar-event me-2"></i>
                                    {result.appointmentDate}
                                </span>

                                <span>
                                    <i className="bi bi-clock me-2"></i>
                                    {result.appointmentTime}
                                </span>
                            </div>

                            <div className="mt-3">
                                <p className="mb-1">
                                    <b>Reason for appointment</b>
                                </p>

                                <p>{result.reason || 'Not provided'}</p>
                            </div>

                            <div className="alert alert-info mt-3 mb-0">
                                <i className="bi bi-info-circle me-2"></i>
                                Your appointment status is updated by the
                                hospital appointment team. Please contact the
                                hospital for changes or confirmation.
                            </div>

                            {/* Doctor Contact Details */}
                            {(result.doctorPhone || result.doctorEmail) && (
                                <div className="doctor-contact mt-4">
                                    <h5>
                                        <i className="bi bi-person-lines-fill me-2"></i>
                                        Doctor's Contact Details
                                    </h5>

                                    {result.doctorPhone && (
                                        <p className="mb-2">
                                            <i className="bi bi-telephone me-2"></i>
                                            <a href={`tel:${result.doctorPhone}`}>
                                                {result.doctorPhone}
                                            </a>
                                        </p>
                                    )}

                                    {result.doctorEmail && (
                                        <p className="mb-2">
                                            <i className="bi bi-envelope me-2"></i>
                                            <a href={`mailto:${result.doctorEmail}`}>
                                                {result.doctorEmail}
                                            </a>
                                        </p>
                                    )}

                                    <small className="small-muted">
                                        Contact details are shown only if
                                        provided by the hospital.
                                    </small>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
}