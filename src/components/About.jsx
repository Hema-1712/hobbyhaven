import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import image from '../assets/images/a.jpg';
function About() {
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

    
      <section className="bg-warning text-light text-center mt-5 mb-5 py-5">
        <div className="container">
          <h1 className="fw-bold">About Us</h1>
          <p className="lead">          Your trusted destination for model kits, RC vehicles, and hobby gear.
</p>
        </div>
      </section>

      {/* About Content */}
      <div className="row align-items-center mb-5">
        <div className="col-md-6" data-aos="fade-right">
          <img
            src={image}
            alt="Hobby Shop"
            className="img-fluid rounded shadow" style={{borderRadius:'12px'}}
          />
        </div>
        <div className="col-md-6" data-aos="fade-left">
          <h3 className="fw-bold">Who We Are</h3>
          <p>
            At <strong>Hobby Haven</strong>, we believe hobbies are more than
            just pastimes – they’re passions. From model kits and RC vehicles
            to tools and accessories, we provide everything you need to build,
            race, and enjoy.
          </p>
          <p>
            Our team is made up of hobby enthusiasts who understand the joy of
            crafting, assembling, and bringing creations to life. Whether you’re
            a beginner or a seasoned pro, we’ve got something for you.
          </p>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="row text-center mb-5">
        <div className="col-md-6 mb-4" data-aos="zoom-in">
          <div className="card shadow h-100 p-4">
            <h4 className="fw-bold">🎯 Our Mission</h4>
            <p>
              To inspire creativity and innovation by providing high-quality
              hobby products and fostering a strong community of makers,
              builders, and explorers.
            </p>
          </div>
        </div>
        <div className="col-md-6 mb-4" data-aos="zoom-in">
          <div className="card shadow h-100 p-4">
            <h4 className="fw-bold">🌟 Our Vision</h4>
            <p>
              To be the go-to destination for hobby lovers worldwide, where
              imagination meets craftsmanship and fun knows no limits.
            </p>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="mb-5" data-aos="fade-up">
        <h3 className="fw-bold text-center mb-4">Why Choose Us?</h3>
        <div className="row">
          <div className="col-md-4 mb-3">
            <div className="card shadow h-100 p-4 text-center">
              <h5 className="fw-bold">⚡ Wide Selection</h5>
              <p>
                From RC cars and planes to intricate model kits – everything a
                hobbyist could want in one place.
              </p>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="card shadow h-100 p-4 text-center">
              <h5 className="fw-bold">🤝 Expert Support</h5>
              <p>
                Our experienced team is always ready to help with advice,
                tutorials, and product recommendations.
              </p>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="card shadow h-100 p-4 text-center">
              <h5 className="fw-bold">🚀 Fast Delivery</h5>
              <p>
                Get your favorite hobby products delivered quickly and safely,
                so you can start building sooner.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center" data-aos="zoom-in">
        <h4 className="fw-bold">Ready to start your next project?</h4>
        <p className="text-muted">
          Explore our shop and fuel your passion today!
        </p>
        <Link to="/shop" className="btn btn-primary btn-lg">
          Visit Shop
        </Link>
      </div>
    

  {/* Footer */}
        <footer>
          <><div className="footer-content p-4 d-flex justify-content-around flex-wrap" data-aos="slide-right">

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
      </div><div className="footer-bottom" data-aos="flip-right">
          <div className="icons" data-aos="flip-right">
            <i className="bi bi-facebook"></i>
            <i className="bi bi-linkedin"></i>
            <i className="bi bi-pinterest"></i>
            <i className="bi bi-whatsapp"></i>
            <i className="bi bi-instagram"></i>
          </div>
          <p>HOBBY HAVEN&copy; 2025 All rights reserved.</p>
        </div></>
        </footer>
      </>
    );
  }
  
  export default About;
  