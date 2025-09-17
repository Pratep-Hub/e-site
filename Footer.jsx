import React from "react";
import '../Components/Footer.css'


const Footer = () => {
  return (
    <footer className="footer bg-dark text-white">
      <div className="container">
        <div className="row">
        
          <div className="col-md-4 col-12 footer-brand">
            <h4>Shop & Buy</h4>
            <p>“Shop & Buy — Bringing Quality Closer to You.”</p>
          </div>

          
          <div className="col-md-4 col-12 footer-links">
            <h5>Quick Links</h5>
            <ul>
              <li><a href="#">Home</a></li>
              <li><a href="#">Products</a></li>
              <li><a href="#">Contact</a></li>
              <li><a href="#">About Us</a></li>
            </ul>
          </div>

       
       
<div className="col-md-4 col-12 footer-social">
  <h5>Follow Us</h5>
  <a href="#"><i className="bi bi-instagram"></i> Instagram</a>
  <a href="#"><i className="bi bi-youtube"></i> YouTube</a>
  <a href="#"><i className="bi bi-twitter-x"></i> X (Twitter)</a>
  <a href="#"><i className="bi bi-telegram"></i> Telegram</a>
</div>

        </div>

      
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} MyWebsite. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
