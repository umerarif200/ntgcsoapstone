import { Link } from "react-router-dom";
import { FaWhatsapp, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import logo from "./logo.png";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Logo & Brand */}
          <div className="footer-section">
            <Link to="/" className="brand" aria-label="NTGC Powders Inc.">
              <div className="logo">
                <img className="logoh" src={logo} alt="Company Logo" />
              </div>
              <strong>New Tanawal Grinding Company</strong>
            </Link>
            <p className="muted">
              Leading provider of high-quality mineral powders for industrial and personal care applications.
            </p>
          </div>

          {/* Products */}
          <div className="footer-section">
            <h4>Products</h4>
            <ul>
              <li><Link to="/products">Soapstone-Talc Powder</Link></li>
              <li><Link to="/products">Phosphate</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div className="footer-section">
            <h4>Industeries We Serve</h4>
            <ul>
              <li><Link to="/Industries">Paint Industery</Link></li>
              <li><Link to="/Industries">Cosmetic Industery</Link></li>
              <li><Link to="/Industries">Soap Industery</Link></li>
              <li><Link to="/Industries">Paper Industery</Link></li>
              <li><Link to="/Industries">Food Industery</Link></li>
            </ul>
          </div>

          {/* Resources
          <div className="footer-section">
            <h4>Resources</h4>
            <ul>
              <li><Link to="/technical-data">Technical Data</Link></li>
              <li><Link to="/safety-sheets">Safety Sheets</Link></li>
              <li><Link to="/quality">Certifications</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
            </ul>
          </div> */}

          {/* Locations */}
          <div className="footer-section">
            <h4>Locations</h4>
            <ul>
              <li>
                <FaMapMarkerAlt className="icon" />
                Baldher G.T Road, District Haripur, Pakistan
              </li>
              <li>
                <FaMapMarkerAlt className="icon" />
                Plot 7/1, Phase I & II, Industrial Estate Hattar, District Haripur, Pakistan
              </li>
            </ul>
          </div>

          {/* Contact & Social Media */}
          <div className="footer-section">
            <h4>Contact</h4>
            <ul>
              <li>
                <a href="https://wa.me/923235019856" target="_blank" rel="noopener noreferrer">
                  <FaWhatsapp className="icon" /> WhatsApp
                </a>
              </li>
              <li>
                <a href="mailto:tmining93@gmail.com">
                  <FaEnvelope className="icon" /> Email Us
                </a>
              </li>
              
              {/* <li>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                  <FaFacebookF className="icon" /> Facebook
                </a>
              </li>
              <li>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                  <FaInstagram className="icon" /> Instagram
                </a>
              </li>
              <li>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                  <FaLinkedinIn className="icon" /> LinkedIn
                </a>
              </li> */}
            </ul>
          </div>
        </div>
        <div className="footer-bottom" >
          <p style={{marginLeft:"32%"}}>©NTGC New Tanawal Grinding Company Ltd. All rights reserved.</p>
          <a href="https://www.psw.gov.pk/" target="_blank" rel="noopener noreferrer" className="inline-block">
            <img
              src="https://www.psw.gov.pk/psw/logo.png"
              alt="Pakistan Single Window Logo"
              className="max-w-[150px] md:max-w-[180px] h-auto mt-4 theme-img"
              style={{backgroundColor:"black"}}
            />
          </a>
        </div>

        {/* Bottom Bar */}
        
      </div>

      <style>{`
        .footer {
          background: #1f2937;
          color: #d1d5db;
          padding: 2rem 0;
        }
        [data-theme="light"] .footer {
          background: #f5f5f5;
          color: #374151;
        }
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1rem;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 2rem;
        }
        .footer-section {
          display: flex;
          flex-direction: column;
        }
        .footer-section h4 {
          margin-bottom: 0.75rem;
          color: #fbbf24;
          font-weight: bold;
          font-size: 1.1rem;
        }
        [data-theme="light"] .footer-section h4 {
          color: #2563eb;
        }
        .footer-section ul {
          list-style: none;
          padding: 0;
          margin: 0;
          display: grid;
          gap: 8px;
        }
        .footer-section li {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .footer-section a {
          color: #d1d5db;
          text-decoration: none;
          transition: color 0.3s ease;
        }
        [data-theme="light"] .footer-section a {
          color: #374151;
        }
        .footer-section a:hover {
          color: #fbbf24;
        }
        [data-theme="light"] .footer-section a:hover {
          color: #2563eb;
        }
        .brand {
          display: flex;
          flex-direction: column;
          gap: 8px;
          color: #d1d5db;
          text-decoration: none;
        }
        [data-theme="light"] .brand {
          color: #374151;
        }
        .logoh {
          max-width: 80px;
          margin-bottom: 0.5rem;
        }
        .muted {
          color: #9ca3af;
          font-size: 0.9rem;
        }
        [data-theme="light"] .muted {
          color: #6b7280;
        }
        .icon {
          font-size: 1.2rem;
        }
        .footer-bottom {
          border-top: 1px solid #4b5563;
          margin-top: 2rem;
          padding-top: 1rem;
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
        }
        [data-theme="light"] .footer-bottom {
          border-top-color: #d1d5db;
        }
        .footer-bottom p {
          margin: 0;
          font-size: 0.9rem;
        }
        .footer-links {
          display: flex;
          gap: 1rem;
        }
        .footer-links a {
          color: #d1d5db;
          text-decoration: none;
          font-size: 0.9rem;
        }
        [data-theme="light"] .footer-links a {
          color: #374151;
        }
        .footer-links a:hover {
          color: #fbbf24;
        }
        [data-theme="light"] .footer-links a:hover {
          color: #2563eb;
        }
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
          .footer-section li {
            width: auto;
          }
        }
      `}</style>
    </footer>
  );
}