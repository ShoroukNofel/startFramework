import { Link } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container">
      


      
        <h2 className="logo">
          <Link to="/">START FRAMEWORK</Link>
        </h2>

        
        <nav>
          <ul className="nav-links">
            <li><Link to="/about">ABOUT</Link></li>
            <li><Link to="/portfolio">PORTFOLIO</Link></li>
            <li><Link to="/contact">CONTACT</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
