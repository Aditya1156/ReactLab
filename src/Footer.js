import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>My Website</h3>
        <p>Building amazing web experiences with React.</p>

        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <p className="copyright">
          &copy; 2026 My Website. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
