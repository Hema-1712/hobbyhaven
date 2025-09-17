import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Contact() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);

return (
      <>
        {/* Navbar */}
        <nav className="navbar navbar-expand-lg    px-4" style={{ backgroundColor:'darkred' }} data-aos="fade-right">
          <div className="container-fluid">
            <Link className="navbar-brand text-white" to="/">HOBBY HAVEN</Link>
            <Link to="/">
                                    <img src={icon} alt="bdrop" className='img-fluid' loading='eager' style={{width:'50px',height:'50px', borderRadius:'10px'}}/>
                                    </Link>
            <button className="navbar-toggler justify-content-end  bg-white mx-3" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar">
              <span className="navbar-toggler-icon"></span>
            </button>
  
            <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
              <ul className="navbar-nav">
                <li className="nav-item mx-2"><Link to="/" className="nav-link text-white">HOME</Link></li>
                                <li className="nav-item mx-2"><Link to="/shop" className="nav-link text-white">OUR SHOP</Link></li>

                <li className="nav-item mx-2"><Link to="/batt" className="nav-link text-white">BATTERIES && CHARGERS</Link></li>
                <li className="nav-item mx-2"><Link to="/blog" className="nav-link text-white">BLOG</Link></li>

                 <li className="nav-item mx-2"><Link to="/about" className="nav-link text-white">ABOUT US</Link></li>
                <li className="nav-item mx-2"><Link to="/contact" className="nav-link text-white">GET IN TOUCH</Link></li>
                <li className="nav-item mx-2"><Link to="/test" className="nav-link text-white">TESTIMONIALS</Link></li>
                <li className="nav-item mx-2"><Link to="/track" className="nav-link text-white">TRACK BY ORDER</Link></li>

                 <li className="nav-item mx-2"><Link to="/Signin" className="nav-link text-white">SIGNIN</Link></li>

                



              </ul>
                
            </div>
          
          </div>
           
      </nav>
       <section className="bg-warning text-light text-center mt-5 py-5">
        <div className="container">
          <h1 className="fw-bold">Contact Us</h1>
          <p className="lead">We’d love to hear from you! Reach out for support or inquiries.</p>
        </div>
      </section>
      {/* Contact Section */}
      <div className="container py-5">
        <h2 className="text-center mb-5" data-aos="fade-up">
          📞 Get in Touch with Us
        </h2>
        <div className="row text-center mb-5">
          <div className="col-md-4" data-aos="zoom-in">
            <div className="card shadow p-4 h-100">
              <i className="bi bi-geo-alt fs-1 text-danger mb-3"></i>
              <h5>Our Address</h5>
              <p>123 OMR Road,<br/>
                HR Nagar,<br/>
                IT Park Near,<br/>
                Velacherry,<br/>
                Chennai.<br/>
              </p>
            </div>
          </div>
          <div className="col-md-4" data-aos="zoom-in">
            <div className="card shadow p-4 h-100">
              <i className="bi bi-telephone fs-1 text-danger mb-3"></i>
              <h5>Call Us</h5>
              <p>+91 9442482810</p>
            </div>
          </div>
          <div className="col-md-4" data-aos="zoom-in">
            <div className="card shadow p-4 h-100">
              <i className="bi bi-envelope fs-1 text-danger mb-3"></i>
              <h5>Email Us</h5>
              <p>support@hobbyhaven.com</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="row">
          <div className="col-lg-6 mb-4" data-aos="fade-right">
            <form className="p-4 shadow rounded bg-light">
              <h4 className="mb-3">Send Us a Message</h4>
              <div className="mb-3">
                <label className="form-label">Your Name</label>
                <input type="text" className="form-control" required />
              </div>
              <div className="mb-3">
                <label className="form-label">Your Email</label>
                <input type="email" className="form-control" required />
              </div>
              <div className="mb-3">
                <label className="form-label">Your Message</label>
                <textarea
                  rows="4"
                  className="form-control"
                  placeholder="Type your message..."
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn btn-danger">
                Send Message
              </button>
            </form>
          </div>

          {/* Google Map */}
          <div className="col-lg-6" data-aos="fade-left">
            <iframe
              title="Hobby Haven Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.1160987681!2d72.74109938858242!3d19.08219783905101!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b63f2e7d5b41%3A0xdeb1f4a5d1a4e7c3!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1694456612345!5m2!1sen!2sin"
              width="100%"
              height="400"
              style={{ border: "0" }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>


  {/* Footer */}
        <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="slide-right">
            
                          <div className="footer-links">
<h3>HOBBY HAVEN</h3>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/shop">Our Shop</Link></li>
                <li><Link to="/about">About us</Link></li>
                <li><Link to="/contact">Get In Touch</Link></li>
               <li><Link to="/batt">Batteries</Link></li>

              </ul>
            </div>
               
  
            <div className="footer-links">
              <h3>SUPPORT</h3>
              <ul>
                <li><a href="#">Terms</a></li>
                <li><a href="#">Help and Support</a></li>
                <li><a href="#">Privacy Policy</a></li>
                  <li><a href="#">No Refund</a></li>
                                    <li><a href="#">Shipping Policy</a></li>

                                    <li><a href="#">Blog</a></li>

              </ul>
            </div>
  
            <div className="footer-links">
              <h3>DEVELOPERS</h3>
              <ul>
                <li><a href="#">Support</a></li>
                <li><a href="#">Press</a></li>
                <li><a href="#">Legal</a></li>
                <li><a href="#">FAQs</a></li>
                                <li><a href="#">Career</a></li>

                                <li><a href="#">Terms And Conditions</a></li>

              </ul>
            </div>

            <div className="footer-links">
              <h4 className="text-white mb-3">Subscribe to Newsletter</h4>
              <p className="mb-3">Enter your email and we'll send you a coupon with 10% off your next order.</p>
              <form className="d-flex flex-column flex-sm-row gap-2">
                <input type="email" className="form-control" placeholder="Enter your email" required />
                <button className="btn btn-danger">Subscribe</button>
              </form>
            </div>
          </div>
         <div className="footer-bottom"data-aos="flip-right">
                       <div className="icons"data-aos="flip-right">
                        <i className="bi bi-facebook"></i>
                        <i className="bi bi-linkedin"></i>
                        <i className="bi bi-pinterest"></i>
                        <i className="bi bi-whatsapp"></i>
                        <i className="bi bi-instagram"></i>
                      </div>
                         <p>HOBBY HAVEN&copy; 2025 All rights reserved.</p>
                         </div>
        </footer>
      </>
    );
  }
  
  export default Contact;
  