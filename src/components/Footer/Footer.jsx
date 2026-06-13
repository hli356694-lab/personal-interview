import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-text">
          Built with <em>♥</em> by Ocean &copy; {new Date().getFullYear()}
        </p>
        <div className="footer-links">
          <a href="#top">Back to top ↑</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
