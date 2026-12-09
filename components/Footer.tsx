
import { Link } from 'react-router-dom';

const divisions = [
  'Technology',
  'Educational Development',
  'Infrastructure',
  'Agriculture',
  'Biomedicine'
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand">
            <span className="brand-mark">M&M</span>
            <span className="brand-name">TECH INNOVATION</span>
          </Link>

          <p>
            Advancing technology and multidisciplinary
            innovation through research and development.
          </p>
        </div>

        <div>
          <h3>Explore</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About us</Link></li>
            <li><Link to="/innovation">Innovation</Link></li>
            <li><Link to="/careers">Careers</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3>Our divisions</h3>
          <ul>
            {divisions.map((division) => (
              <li key={division}>{division}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          © {new Date().getFullYear()} M&M Tech Innovation.
          All rights reserved.
        </p>
        <p>South Africa</p>
      </div>
    </footer>
  );
}
