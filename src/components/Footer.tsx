import {Link} from 'react-router-dom';
export default function Footer(){return <footer className="footer">
 <div className="footer-visual"><div className="footer-photo" role="img" aria-label="Coastal Care Hospital building in Kakinada"/><div className="footer-visual-shade"/><div className="container footer-visual-content"><span className="eyebrow">COASTAL CARE · KAKINADA</span><h2>Here for your health.<br/><em>Every step of the way.</em></h2><Link to="/doctors" className="btn btn-light">Find a specialist </Link></div></div>
 <div className="container footer-inner"><div><div className="brand footer-brand"><span className="brand-mark"><i className="bi bi-heart-pulse-fill"/></span>Coastal<span>Care</span></div><p>Accessible and Affordable Healthcare services for all!.</p></div>
 <div className="footer-links"><b>Explore</b><Link to="/doctors">Find a doctor</Link><Link to="/track">Track appointment</Link><Link to="/about">About the hospital</Link><Link to="/faq">Booking FAQs</Link><Link to="/contact">Contact support</Link></div>
 <div className="footer-social"><b>Connect with us</b><div className="social-icons">
 <a href="https://www.instagram.com/devisrinivasgannabattula" target="_blank" rel="noreferrer" aria-label="Instagram"><i className="bi bi-instagram"/></a>
 <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook"><i className="bi bi-facebook"/></a>
 <a href="https://www.linkedin.com/in/devisrinivasgannabattula" target="_blank" rel="noreferrer" aria-label="LinkedIn"><i className="bi bi-linkedin"/></a>
 <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube"><i className="bi bi-youtube"/></a>
</div></div>
 <div className="footer-meta"><b>Patient appointment support</b><span><i className="bi bi-geo-alt me-2"/>Kakinada, Andhra Pradesh, India</span><span><i className="bi bi-telephone me-2"/>+91 7702670199</span><span>© {new Date().getFullYear()} Coastal Care Hospital · Coastal Care</span></div></div>
 </footer>} 
