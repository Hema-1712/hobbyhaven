import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Test() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
const reviews = [
    {
      name: "Rajesh Kumar",
      feedback:
        "Hobby Haven is my go-to shop for RC cars! The delivery was fast and the packaging was excellent.",
      rating: 5,
    },
    {
      name: "Anita Sharma",
      feedback:
        "Amazing collection of model kits. The staff was super helpful in guiding me to the right one.",
      rating: 4,
    },
    {
      name: "John Matthew",
      feedback:
        "Loved the RC drone I bought! Smooth flying experience and totally worth the price.",
      rating: 5,
    },
    {
      name: "Sneha Patel",
      feedback:
        "Great customer service and authentic hobby products. Definitely recommend to fellow hobbyists!",
      rating: 5,
    },
  ];
  // Dummy reviews
  const [revi, setReviews] = useState([
    { name: "Rahul Mehta", text: "Amazing collection of RC cars! Fast delivery and great service." },
    { name: "Sneha Kapoor", text: "Loved the model kits. The staff gave me great guidance." },
    { name: "Arjun Patel", text: "Perfect place for hobby enthusiasts. Highly recommended!" }
  ]);

  const [newReview, setNewReview] = useState("");
  const [userName, setUserName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newReview.trim() && userName.trim()) {
      setReviews([...revi, { name: userName, text: newReview }]);
      setNewReview("");
      setUserName("");
    }
  };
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
          <h1 className="fw-bold">"Customer Testimonials" </h1>
          <p className="lead">"See what our happy customers are saying!" </p>
        </div>
      </section>
  {/* Testimonials Section */}
      <div className="container py-5">
        <h2 className="text-center mb-4" data-aos="fade-up">
          🌟 What Our Customers Say
        </h2>
        <div className="row">
          {reviews.map((review, index) => (
            <div className="col-md-6 col-lg-4 mb-4" key={index}>
              <div className="card shadow-lg border-0 h-100" data-aos="zoom-in">
                <div className="card-body">
                  <h5 className="card-title">{review.name}</h5>
                  <p className="card-text">{review.feedback}</p>
                  <div className="text-warning">
                    {"⭐".repeat(review.rating)}
                    {"☆".repeat(5 - review.rating)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    
  

    <div className="container py-5">
      <h2 className="text-center mb-4">Customer Reviews</h2>

      {/* Reviews List */}
      {/* Reviews List */}
<div className="row">
  {revi.map((item, index) => (
    <div className="col-md-4 mb-4" key={index}>
      <div className="card shadow-sm h-100">
        <div className="card-body">
          <p className="card-text">“{item.text}”</p>
          <h6 className="text-end">- {item.name}</h6>
        </div>
      </div>
    </div>
  ))}
</div>

       

      {/* Add Review Form */}
      <div className="mt-5">
        <h4 className="mb-3">Write a Review</h4>
        <form onSubmit={handleSubmit} className="p-3 border rounded bg-light">
          <div className="mb-3">
            <label className="form-label">Your Name</label>
            <input
              type="text"
              className="form-control"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Enter your name"
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Your Review</label>
            <textarea
              className="form-control"
              rows="3"
              value={newReview}
              onChange={(e) => setNewReview(e.target.value)}
              placeholder="Write your feedback..."
              required
            ></textarea>
          </div>
          <button type="submit" className="btn btn-success">Submit Review</button>
        </form>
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
  
  export default Test;
  