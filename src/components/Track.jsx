import React, { useEffect, useState } from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function Track() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);

 const [orderId, setOrderId] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null);

  // Fake order status lookup (replace with API call later)
  const handleTrack = (e) => {
    e.preventDefault();

    // Example logic (simulate real API call)
    if (orderId === "12345" && email === "test@example.com") {
      setStatus({
        stage: "Shipped",
        details: "Your RC Car ThunderX has been shipped and is on the way!",
        estDelivery: "Sept 22, 2025",
      });
    } else {
      setStatus({ stage: "Not Found", details: "No order matches your input." });
    }
  };


  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg px-4" style={{ backgroundColor: 'darkred' }} data-aos="fade-right">
        <div className="container-fluid">
          <Link className="navbar-brand text-white" to="/">HOBBY HAVEN</Link>
          <Link to="/">
            <img src={icon} alt="bdrop" className='img-fluid' loading='eager' style={{ width: '50px', height: '50px', borderRadius: '10px' }} />
          </Link>
          <button className="navbar-toggler justify-content-end bg-white mx-3" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar">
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
          <h1 className="fw-bold">"HOBBY HAVEN" </h1>
          <p className="lead">"Experience the thrill of racing with fellow hobbyists!"  </p>
        </div>
      </section>


      <div className="container my-5">
        <div className="row g-4">
          {/* Track Info */}
          <div className="col-md-6">
            <h3>About Our Track</h3>
            <p>
              Our outdoor RC racing track is designed for speed, skill, and fun. 
              Whether you’re into off-road trucks, buggies, or drift cars, the track offers 
              challenging turns and straightaways.
            </p>
            <h5>📅 Opening Hours</h5>
            <p>Mon – Fri: 3 PM – 9 PM<br/>Sat – Sun: 10 AM – 8 PM</p>
            <h5>📍 Location</h5>
            <p>456 Race Park Road, Model City</p>
          </div>

          {/* Map Placeholder */}
          <div className="col-md-6">
            <div className="ratio ratio-16x9">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18..."
                title="Track Location"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Events */}
     <section className="bg-light py-5">
  <div className="container">
    <h3 className="fw-bold text-center mb-4">Upcoming Races & Events</h3>
    <div className="row g-4">
      <div className="col-md-4">
        <div className="card shadow-sm h-100 text-center">
          <div className="card-body">
            <h5 className="card-title">🏁 RC Drift Night</h5>
            <p className="card-text">September 25, 2025</p>
          </div>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card shadow-sm h-100 text-center">
          <div className="card-body">
            <h5 className="card-title">🏆 Off-Road Truck Challenge</h5>
            <p className="card-text">October 10, 2025</p>
          </div>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card shadow-sm h-100 text-center">
          <div className="card-body">
            <h5 className="card-title">🚁 Drone Racing Day</h5>
            <p className="card-text">October 22, 2025</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

 
 <div className="container my-5">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card shadow-sm p-4">
              <h4 className="mb-3 text-center">Order Tracking</h4>
              <form onSubmit={handleTrack}>
                <div className="mb-3">
                  <label className="form-label">Order ID</label>
                  <input
                    type="text"
                    className="form-control"
                    value={orderId}
                    onChange={(e) => setOrderId(e.target.value)}
                    placeholder="Enter your Order ID"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your Email"
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary w-100">
                  Track Order
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Tracking Result */}
      {status && (
        <div className="container my-4">
          <div className="row justify-content-center">
            <div className="col-md-6">
              <div
                className={`alert ${
                  status.stage === "Not Found"
                    ? "alert-danger"
                    : "alert-success"
                }`}
              >
                <h5>Status: {status.stage}</h5>
                <p>{status.details}</p>
                {status.estDelivery && (
                  <p>
                    <strong>Estimated Delivery:</strong> {status.estDelivery}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    
     
        <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap" data-aos="slide-right">
            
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
  
  export default Track;
  