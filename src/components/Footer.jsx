import './Footer.css'
import { FaFacebook, FaTwitter, FaLinkedin, FaGlobe } from 'react-icons/fa'

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>LOCATION</h3>
            <p>2215 John Daniel Drive<br />Clark, MO 65243</p>
          </div>

          <div className="footer-section">
            <h3>AROUND THE WEB</h3>
            <div className="social-icons">
              <FaFacebook />
              <FaTwitter />
              <FaLinkedin />
              <FaGlobe />
            </div>
          </div>

          <div className="footer-section">
            <h3>ABOUT FREELANCER</h3>
            <p>
              Freelance is a free to use, licensed Bootstrap theme created by Route
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>Copyright © Your Website 2025</p>
        </div>
      </footer>
    </>
  )
}
