import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import image1 from '../assets/images/p1.jpg';
import image2 from '../assets/images/p2.jpg';
import image3 from '../assets/images/p3.jpg';
import image4 from '../assets/images/p4.jpg';
import image5 from '../assets/images/p5.jpg';
import image6 from '../assets/images/p6.jpg';
import image7 from '../assets/images/p7.webp';
import image8 from '../assets/images/p8.jpg';
import image9 from '../assets/images/p9.webp';

function Shop() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
 const products = [
    { id: 1, name: "ARRMA 1/8 TYPHON", price: "$199", img: image1, category: "RC Vehicles" },
    { id: 2, name: "ARRMA Big Rock", price: "$149", img:image2, category: "Model Kits" },
    { id: 3, name: "RC Big Rock4X4", price: "$299", img: image3, category: "RC Vehicles" },
    { id: 4, name: "RC Granite V4", price: "$139", img: image4, category: "Model Kits" },
    { id: 5, name: "ARRMA Vorteks", price: "$159", img: image5, category: "RC Vehicles" },
    { id: 6, name: "MJX Hyper", price: "$125", img: image6, category: "Rc Vehicles" },
    
        { id: 7, name: "MJX HypeRJO", price: "$112", img: image7, category: "Rc Vehicles" },
    { id: 8, name: "Rlaarlo Omni", price: "$135", img: image8, category: "Rc Vehicles"  },
    { id: 9, name: "Rlaarlo X12S", price: "$110", img: image9, category: "Rc Vehicles"  },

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
  <header className="bg-warning mt-5 mb-5 text-light text-center py-5">
        <div className="container">
          <h1 className="display-4 fw-bold">Fuel Your Passion for RC & Model Kits</h1>
          <p className="lead">Discover the best RC cars, planes, and scale model kits.</p>
          <div>
            <a href="/rc" className="btn btn-primary btn-lg me-3">Shop RC Vehicles</a>
            <a href="/models" className="btn btn-outline-light btn-lg">Shop Model Kits</a>
          </div>
        </div>
      </header>
     
 

    <div className="container my-5">
      <div className="row">
        
        {/* Sidebar Filters */}
        <aside className="col-md-3 mb-4">
          <h4 className="mb-3">Categories</h4>
          <ul className="list-group">
            <li className="list-group-item"><a href="/shop/rc">RC Vehicles</a></li>
            <li className="list-group-item"><a href="/shop/models">Model Kits</a></li>
            <li className="list-group-item"><a href="/shop/accessories">Accessories</a></li>
          </ul>
          
          <h4 className="mt-4 mb-3">Filter by Price</h4>
          <form>
            <div className="form-check">
              <input className="form-check-input" type="checkbox" id="under50" />
              <label className="form-check-label" htmlFor="under50">Under $50</label>
            </div>
            <div className="form-check">
              <input className="form-check-input" type="checkbox" id="50to150" />
              <label className="form-check-label" htmlFor="50to150">$50 – $150</label>
            </div>
            <div className="form-check">
              <input className="form-check-input" type="checkbox" id="over150" />
              <label className="form-check-label" htmlFor="over150">Over $150</label>
            </div>
          </form>
        </aside>

        {/* Products Grid */}
        <div className="col-md-9">
          <h2 className="mb-4">Shop All Products</h2>
          <div className="row g-4">
            {products.map((p) => (
              <div className="col-md-4" key={p.id}>
                <div className="card h-100">
                  <img src={p.img} className="img-fluid" alt={p.name} />
                  <div className="card-body text-center">
                    <h5 className="card-title">{p.name}</h5>
                    <p className="card-text fw-bold">{p.price}</p>
                    <button className="btn btn-primary">Add to Cart</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
 
 <section className="bg-warning text-light text-center py-5">
        <div className="container">
          <h2 className="fw-bold">🔥 Weekend Flash Sale</h2>
          <p className="lead">Extra 10% off on all RC Cars – use code <strong>RC10</strong></p>
          <Link to="/batt" className="btn btn-primary">Shop Now</Link>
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

  export default Shop;
  