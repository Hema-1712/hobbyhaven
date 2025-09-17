import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import image1 from '../assets/images/b1.jpg';
import image2 from '../assets/images/f2.jpg';
import image3 from '../assets/images/f3.jpg';

function Login() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
const blogs = [
    {
      title: "Top 5 RC Cars for Beginners 🚗",
      image: image1,
      snippet:
        "Looking to start your RC journey? Check out our list of the best beginner-friendly RC cars that balance speed, control, and fun.",
      link: "#",
    },
    {
      title: "Model Kit Assembly Tips ✂️",
      image: image2,
      snippet:
        "Building your first model kit? Here are some expert tips to ensure precision, patience, and perfect results every time.",
      link: "#",
    },
    {
      title: "Drone Flying Safety Guide 🚁",
      image: image3,
      snippet:
        "Flying a drone is thrilling, but safety comes first! Learn about rules, safety tips, and how to avoid common mistakes.",
      link: "#",
    },
  ];
    const jobs = [
    {
      title: "Sales Executive",
      type: "Full Time",
      location: "Mumbai, India",
      description:
        "Engage with customers, manage retail sales, and provide product knowledge for model kits and RC vehicles.",
    },
    {
      title: "RC Technician",
      type: "Part Time",
      location: "Bangalore, India",
      description:
        "Responsible for repair, maintenance, and customization of RC cars, drones, and helicopters.",
    },
    {
      title: "Content Creator (Blog & Social Media)",
      type: "Remote",
      location: "Work from Home",
      description:
        "Create blogs, tutorials, and engaging content for our hobby community across multiple platforms.",
    },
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
       <section className="bg-warning text-light text-center mt-5 py-5">
        <div className="container">
          <h1 className="fw-bold">Hobby Haven Blog</h1>
          <p className="lead">Tips, news, and inspiration for RC & modeling enthusiasts.</p>
        </div>
      </section>
  {/* Blog Section */}
      <div className="container py-5">
        <h2 className="text-center mb-5" data-aos="fade-up">
          📰 Our Latest Blogs
        </h2>
        <div className="row">
          {blogs.map((blog, index) => (
            <div className="col-md-6 col-lg-4 mb-4" key={index}>
              <div className="card shadow-lg border-0 h-100" data-aos="zoom-in">
                <img
                  src={blog.image}
                  className="card-img-top"
                  alt={blog.title}
                />
                <div className="card-body">
                  <h5 className="card-title">{blog.title}</h5>
                  <p className="card-text">{blog.snippet}</p>
                  <a href={blog.link} className="btn btn-danger">
                    Read More
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Career Section */}
      <div className="container py-5">
        <h2 className="text-center mb-4" data-aos="fade-up">
          🚀 Join Our Team at Hobby Haven
        </h2>
        <p className="text-center mb-5" data-aos="fade-up">
          We’re passionate about hobbies and want enthusiastic people to help us
          grow. Explore our open positions below.
        </p>

        <div className="row">
          {jobs.map((job, index) => (
            <div className="col-md-6 mb-4" key={index}>
              <div
                className="card shadow-lg border-0 h-100"
                data-aos="zoom-in-up"
              >
                <div className="card-body">
                  <h5 className="card-title">{job.title}</h5>
                  <span className="badge bg-danger me-2">{job.type}</span>
                  <span className="badge bg-secondary">{job.location}</span>
                  <p className="mt-3">{job.description}</p>
                  <button className="btn btn-dark">Apply Now</button>
                </div>
              </div>
            </div>
          ))}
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
  
  export default Login;
  