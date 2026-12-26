import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <h2>Contact Us:</h2>
      <p className="footer-links">
        <a
          title="Send an email to us"
          href="mailto:mollyrosefoundation@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span aria-hidden="true">✉</span> Email
        </a>
        <a
          title="Go to our twitter page"
          href="https://twitter.com/mollyrosecancer"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span aria-hidden="true">𝕏</span> Twitter
        </a>
      </p>
      <p className="footer-links">
        <Link to="/privacy/">Privacy Notice</Link>
      </p>
      <p className="footer-disclaimer">
        The content of this website is intended to inform. but does not give medical
        advice. Please see your doctor if you have concerns.
      </p>
      <p className="footer-text">
        Designed and Developed by Alan Mc Gee <br /> &copy;&nbsp;2020
      </p>
    </footer>
  );
}
