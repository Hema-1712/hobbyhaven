import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import image1 from '../assets/images/b1.webp';
import image2 from '../assets/images/b2.jpg';
import image3 from '../assets/images/b3.jpg';
import image4 from '../assets/images/b4.webp';
import image5 from '../assets/images/b5.jpg';
import image6 from '../assets/images/b6.jpg';
import image7 from '../assets/images/b7.webp';
import image8 from '../assets/images/b8.webp';
import image9 from '../assets/images/b9.jpg';

function Batt() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  const batteries = [
    { id: 1, name: "MJX 2S 7.4V 25c 3000mAh L I-PO Battery ", price: "$145", img: image1, type: "Charger" },
    { id: 2, name: "MJX Hyper Go 3S 35C 11.1V 5000mah Lipo Battery XT60 Plug", price: "$129", img: image2, type: "Charger" },
    { id: 3, name: "MJX Hyper Go 4S 35C 14.8V 5000mah Lipo Battery XT60 Plug", price: "$159", img: image3, type: "Charger" },
    { id: 4, name: "Rlaarlo 11.1V 2200mah 3S Lipo Battery XT60 Plug", price: "$115", img: image4, type: "Charger" },
        { id: 5, name: "HTRC B6V2 AC 80w RC Car Drone Balance Charger for Lipo Life NiCd NiMH Battery", price: "$151", img: image5, type: "Charger" },
    { id: 7, name: "HTRC C150 150W 10A LiPo LiFe NiMh Battery Charger/Discharger", price: "$135", img: image7, type: "Charger" },
    { id: 8, name: "MJX HYPER GO 3S-(25C) 11.1V 2000mAh RC Battery For 1/14, 1/16 Scale", price: "$155", img: image8, type: "Charger" },
    { id: 9, name: "MJX HyperGo P2050 2S 7.4V Li Po Battery Original USB Charger", price: "$185", img: image9, type: "Charger" },

  ];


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
    
  
    <div>
      {/* Hero Banner */}
      <section className="bg-warning text-dark text-center py-5 mt-5">
        <div className="container">
          <h1 className="fw-bold">Batteries & Power</h1>
          <p className="lead">Reliable power for your RC vehicles and models — LiPo, NiMH, chargers & safety gear.</p>
        </div>
      </section>

      {/* Battery Categories */}
      <div className="container my-5">
        <h2 className="mb-4 text-center">Browse by Category</h2>
        <div className="row g-4 text-center">
          <div className="col-md-3">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">🔋 LiPo Batteries</h5>
                <p className="card-text">High-performance power packs for speed & endurance.</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">🔋 NiMH Batteries</h5>
                <p className="card-text">Reliable & affordable packs for casual use and beginners.</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">⚡ Chargers</h5>
                <p className="card-text">Fast chargers, dual ports, and smart charging options.</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">🛡️ Safety Accessories</h5>
                <p className="card-text">Protective bags & cases for safe charging and storage.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="container my-5">
        <h2 className="mb-4 text-center">Popular Batteries & Chargers</h2>
        <div className="row g-4">
          {batteries.map((b) => (
            <div className="col-md-3" key={b.id}>
              <div className="card h-100 shadow-sm">
                <img src={b.img} className="img-fluid" alt={b.name} />
                <div className="card-body text-center">
                  <h5 className="card-title">{b.name}</h5>
                  <p className="card-text fw-bold">{b.price}</p>
                  <button className="btn btn-primary">Add to Cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Safety Note */}
      <section className="bg-light py-5">
        <div className="container text-center">
          <h3 className="fw-bold">⚠️ Battery Safety</h3>
          <p className="mb-0">Always use the correct charger for your battery type.</p>
          <p className="mb-0">Never leave charging batteries unattended.</p>
          <p>Use a fireproof LiPo safety bag for safe storage and charging.</p>
        </div>
      </section>
    </div>
 

 <section className="bg-warning mt-5 mb-5 text-light text-center py-5">
        <div className="container">
          <h1 className="display-5 fw-bold">Special Offers & Discounts</h1>
          <p className="lead">Limited-time deals on RC vehicles, model kits, and accessories!</p>
        </div>
      </section>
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
  
  export default Batt;
  