function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <h1>Order UK</h1>
          <p>Download our App</p>
        </div>

        <div>
          <h3>Get Exclusive Deals</h3>

          <input
            type="email"
            placeholder="Enter your email"
          />

          <button>Subscribe</button>
        </div>

        <div>
          <h3>Important Links</h3>

          <ul>
            <li>Get Help</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
            <li>Contact Us</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        © 2025 Order UK. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;