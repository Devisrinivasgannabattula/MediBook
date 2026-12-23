
import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';

export default function TopNav({
    dark,
    onTheme,
}: {
    dark: boolean;
    onTheme: () => void;
}) {
    const [open, setOpen] = useState(false);

    const navigate = useNavigate();
    const location = useLocation();

    const close = () => setOpen(false);

    // Navigate home or refresh if already on homepage
    const handleBrandClick = () => {
        close();

        if (location.pathname === '/') {
            window.location.reload();
        } else {
            navigate('/');
        }
    };

    return (
        <header className="topnav">
            <div className="container nav-inner">

                {/* HOSPITAL BRAND */}
                <button
                    type="button"
                    className="brand"
                    onClick={handleBrandClick}
                    aria-label="Coastal Care Hospital - Go to homepage"
                >
                    <span className="brand-mark">
                        <i className="bi bi-heart-pulse-fill" />
                    </span>

                    Coastal<span>Care</span>
                </button>

                {/* MAIN NAVIGATION */}
                <nav
                    className={open ? 'nav-open' : ''}
                    aria-label="Main navigation"
                >
                    <NavLink to="/" end onClick={close}>
                        Home
                    </NavLink>

                    <NavLink to="/doctors" onClick={close}>
                        Doctors
                    </NavLink>

                    <NavLink to="/appointments" onClick={close}>
                        Appointments
                    </NavLink>

                    <NavLink to="/track" onClick={close}>
                        Track
                    </NavLink>

                    <NavLink to="/about" onClick={close}>
                        About
                    </NavLink>

                    <NavLink to="/faq" onClick={close}>
                        FAQ
                    </NavLink>

                    <NavLink to="/contact" onClick={close}>
                        Contact
                    </NavLink>
                </nav>

                {/* NAVIGATION ACTIONS */}
                <div className="nav-actions">

                    {/* DARK MODE */}
                    <button
                        className="theme-btn"
                        onClick={onTheme}
                        aria-label="Toggle theme"
                    >
                        <i
                            className={`bi ${
                                dark ? 'bi-sun' : 'bi-moon-stars'
                            }`}
                        />
                    </button>

                    {/* BOOK APPOINTMENT */}
                    <Link
                        to="/doctors"
                        onClick={close}
                        className="btn btn-brand btn-sm nav-book"
                    >
                        Book a visit
                    </Link>

                    {/* MOBILE MENU */}
                    <button
                        className="menu-btn"
                        onClick={() => setOpen(!open)}
                        aria-label="Toggle navigation"
                        aria-expanded={open}
                    >
                        <i
                            className={`bi ${
                                open ? 'bi-x-lg' : 'bi-list'
                            }`}
                        />
                    </button>

                </div>
            </div>
        </header>
    );
}
