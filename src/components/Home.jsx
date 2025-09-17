import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import image from '../assets/images/b.jpg';
import image1 from '../assets/images/b4.avif';
import image2 from '../assets/images/b5.avif';
import image3 from '../assets/images/b6.avif';
import image4 from '../assets/images/c1.avif';
import image5 from '../assets/images/c3.avif';

function Home() {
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
{/* Hero Section */}
      <div className="hero-section text-center text-white d-flex align-items-center justify-content-center mt-5"
                 style={{ backgroundImage: `url(${image})`, backgroundSize: 'cover', backgroundPosition: 'center', height: '90vh' }} 
        
        data-aos="fade-up"
      >
        <div className=" p-5 rounded">
          <h1 className="fw-bold text-dark">Welcome to Hobby Haven</h1>
          <p className="lead text-light">
            Your one-stop shop for RC Cars, Drones, Model Kits & more.
          </p>
          <Link to="/shop" className="btn btn-danger btn-lg mt-3">
            Shop Now
          </Link>
        </div>
      </div>


  

      {/* Categories */}
      <div className="container py-5">
        <h2 className="text-center mb-4" data-aos="fade-up">
          🛠 Explore Categories
        </h2>
        <div className="row">
          {["RC Cars", "Drones", "Model Kits", "Batteries & Chargers"].map(
            (cat, idx) => (
              <div className="col-md-3 mb-4" key={idx}>
                <div
                  className="card text-center shadow-sm h-100"
                  data-aos="zoom-in"
                >
                  <div className="card-body">
                    <h5 className="card-title">{cat}</h5>
                    <p className="card-text">High-quality {cat} for hobby lovers.</p>
                    <Link to="/shop" className="btn btn-outline-danger">
                      Explore
                    </Link>
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </div>
   <section className="text-light text-center py-5">
        <div className="container">
          <h2 className="fw-bold">Fall RC Racing Sale – Up to 20% Off!</h2>
          <p className="lead">Don’t miss out on exclusive discounts for racers and builders.</p>
        </div>
           <Link to="/shop" className="btn btn-outline-danger">
                      HOBBY HAVEN
                    </Link>
      </section>

      {/* About */}
      <section className="py-5">
        <div className="container text-center">
          <h2>Why Shop With Us?</h2>
          <div className="row mt-4">
            <div className="col-md-4">
              <h5>🚚 Fast Shipping</h5>
              <p>Get your kits and RC gear delivered quickly.</p>
            </div>
            <div className="col-md-4">
              <h5>🎯 Expert Support</h5>
              <p>Our team knows the hobby inside and out.</p>
            </div>
            <div className="col-md-4">
              <h5>⭐ Quality Brands</h5>
              <p>We carry trusted brands that hobbyists love.</p>
            </div>
          </div>
        </div>
          <Link to="/about" className="btn btn-danger">
                      HOBBY HAVEN
                    </Link>
      </section>

      {/* Newsletter */}
      <section className="text-light text-center py-5">
        <div className="container">
          <h2>Join Our Community</h2>
          <p>Get exclusive discounts & early access to new kits.</p>
          <form className="row justify-content-center">
            <div className="col-md-6">
              <input type="email" className="form-control form-control-lg" placeholder="Enter your email" />
            </div>
            <div className="col-md-2 mt-3 mt-md-0">
              <button type="submit" className="btn btn-primary btn-lg w-100">Subscribe</button>
            </div>
          </form>
        </div>
      </section>
      {/* Best Sellers */}
      <div className="container py-5">
        <h2 className="text-center mb-4" data-aos="fade-up">
          🌟 Best Sellers
        </h2>
        <div className="row">
          {[image1,image2, image3].map((item) => (
            <div className="col-md-4 mb-4" key={item}>
              <div
                className="card shadow-lg border-0 h-100"
                data-aos="flip-left"
              >
                <img
                  src={`${item}`}
                  className="card-img-top"
                  alt="product"
                />
                <div className="card-body text-center">
                  <h5 className="card-title">Product {item}</h5>
                  <p className="card-text">Top-rated product loved by hobbyists.</p>
                  <button className="btn btn-dark">Buy Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
<div className="container mt-5 mb-5">
  <div className="row">
    <div className="col-md-6">
        <img
                  src={image4}
                  alt="Hobby Shop"
                  className="img-fluid rounded shadow" style={{borderRadius:'12px'}}
                />
              </div>
           <div className="col-md-6">
        <img
                  src={image5}
                  alt="Hobby Shop"
                  className="img-fluid rounded shadow" style={{borderRadius:'12px'}}
                />     
    </div>
  </div>
</div>
      {/* Why Choose Us */}
      <div className="bg-light py-5">
        <div className="container text-center">
          <h2 className="mb-4" data-aos="fade-up">💡 Why Choose Hobby Haven?</h2>
          <div className="row">
            {[
              "Authentic & High-Quality Products",
              "Fast & Reliable Shipping",
              "Dedicated Customer Support",
              "Trusted by Thousands of Hobbyists",
            ].map((point, idx) => (
              <div className="col-md-3 mb-3" key={idx} data-aos="zoom-in">
                <div className="p-4 border rounded bg-white shadow-sm h-100">
                  <h5>{point}</h5>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
{/* FAQ Section */}
<section className="py-5 bg-light">
  <div className="container">
    <h2 className="text-center mb-4">Frequently Asked Questions</h2>
    <div className="accordion" id="faqAccordion">

      {/* FAQ Item 1 */}
      <div className="accordion-item">
        <h2 className="accordion-header" id="headingOne">
          <button 
            className="accordion-button" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#collapseOne"
            aria-expanded="true" 
            aria-controls="collapseOne"
          >
            Do you ship internationally?
          </button>
        </h2>
        <div 
          id="collapseOne" 
          className="accordion-collapse collapse show" 
          aria-labelledby="headingOne" 
          data-bs-parent="#faqAccordion"
        >
          <div className="accordion-body">
            Yes! We ship worldwide. Shipping costs and times vary depending on your location.
          </div>
        </div>
      </div>

      {/* FAQ Item 2 */}
      <div className="accordion-item">
        <h2 className="accordion-header" id="headingTwo">
          <button 
            className="accordion-button collapsed" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#collapseTwo"
            aria-expanded="false" 
            aria-controls="collapseTwo"
          >
            What payment methods do you accept?
          </button>
        </h2>
        <div 
          id="collapseTwo" 
          className="accordion-collapse collapse" 
          aria-labelledby="headingTwo" 
          data-bs-parent="#faqAccordion"
        >
          <div className="accordion-body">
            We accept credit cards, PayPal, and major digital wallets. All payments are secured.
          </div>
        </div>
      </div>

      {/* FAQ Item 3 */}
      <div className="accordion-item">
        <h2 className="accordion-header" id="headingThree">
          <button 
            className="accordion-button collapsed" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#collapseThree"
            aria-expanded="false" 
            aria-controls="collapseThree"
          >
            Can I return or exchange an item?
          </button>
        </h2>
        <div 
          id="collapseThree" 
          className="accordion-collapse collapse" 
          aria-labelledby="headingThree" 
          data-bs-parent="#faqAccordion"
        >
          <div className="accordion-body">
            Absolutely! We offer a 30-day return policy. Items must be unused and in original packaging.
          </div>
        </div>
      </div>

      {/* FAQ Item 4 */}
      <div className="accordion-item">
        <h2 className="accordion-header" id="headingFour">
          <button 
            className="accordion-button collapsed" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#collapseFour"
            aria-expanded="false" 
            aria-controls="collapseFour"
          >
            Do you offer spare parts for RC vehicles?
          </button>
        </h2>
        <div 
          id="collapseFour" 
          className="accordion-collapse collapse" 
          aria-labelledby="headingFour" 
          data-bs-parent="#faqAccordion"
        >
          <div className="accordion-body">
            Yes, we carry a wide selection of replacement parts, batteries, and accessories for RC models.
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

      {/* Newsletter */}
      <div className="container py-5 text-center" data-aos="fade-up">
        <h3>📩 Subscribe to Our Newsletter</h3>
        <p>Get updates on new arrivals & special discounts.</p>
        <form className="d-flex justify-content-center gap-2">
          <input
            type="email"
            className="form-control w-50"
            placeholder="Enter your email"
            required
          />
          <button className="btn btn-danger">Subscribe</button>
        </form>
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
  
  export default Home;
  