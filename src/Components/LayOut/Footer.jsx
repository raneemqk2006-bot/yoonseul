import "./Footer.css";
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <h2>Yoonseul</h2>
          <p>A little beauty in everyday moments.</p>
        </div>

        <div className="footer-column">
          <span>EXPLORE</span>
          <a href="/">Home</a>
          <a href="/shop">Shop</a>
          <a href="/about">About us</a>
        </div>

        <div className="footer-column">
          <span>CONNECT</span>
          <a href="/contact">Contact us</a>
          <a href="/contact">Share your feedback</a>
        </div>

        <div className="footer-column">
          <span>FOLLOW ALONG</span>
          <a href="">Instagram ↗</a>
          <a href="">TikTok ↗</a>
          <a href="">Pinterest ↗</a>
        </div>

        <div className="footer-bottom">
          <span>&copy; 2026 YOONSEUL</span>
          <span>MADE WITH CARE</span>
        </div>
      </div>
    </footer>
  );
}
