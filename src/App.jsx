import React, { useEffect, useState } from "react";
import "./App.css";
import AOS from "aos";
import "aos/dist/aos.css";
import $ from "jquery";
import "bootstrap/dist/css/bootstrap.min.css";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";

function App() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 2000 });
  }, []);

  useEffect(() => {
    $("a.nav-link").on("click", function (event) {
      if (this.hash !== "") {
        event.preventDefault();
        const hash = this.hash;
        $("html, body").animate(
          {
            scrollTop: $(hash).offset().top - 70,
          },
          0
        );
      }
    });

    const checkScrollTop = () => {
      setShowScroll(window.pageYOffset > 300);
    };

    window.addEventListener("scroll", checkScrollTop);
    return () => window.removeEventListener("scroll", checkScrollTop);
  }, []);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const particlesInit = async (main) => {
    await loadSlim(main);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for contacting us! We’ll get back to you soon. Stay happy 😊");
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top py-3 shadow-lg">
        <div className="container">
          <a className="navbar-brand d-flex align-items-center" href="#home">
            <img
              src="/logo.png"
              alt="Logo"
              style={{ height: "80px", width: "auto", marginRight: "15px", marginLeft: "-20px" }}
            />
            <span style={{ fontSize: "1.8rem", fontWeight: "600", letterSpacing: "1px" }}>
              StudentHub
            </span>
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link fs-5 mx-2" href="#home">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link fs-5 mx-2" href="#about">About</a>
              </li>
              <li className="nav-item">
                <a className="nav-link fs-5 mx-2" href="#services">Services</a>
              </li>
              <li className="nav-item">
                <a className="nav-link fs-5 mx-2" href="#contact">Contact</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <header id="home" className="section bg-home text-white text-center position-relative">
        <Particles
          id="tsparticles"
          init={particlesInit}
          options={{
            fullScreen: false,
            background: { color: "transparent" },
            fpsLimit: 60,
            interactivity: {
              events: {
                onClick: { enable: true, mode: "push" },
                onHover: { enable: true, mode: "repulse" },
                resize: true,
              },
              modes: {
                push: { quantity: 4 },
                repulse: { distance: 100, duration: 0.4 },
              },
            },
            particles: {
              color: { value: "#ffffff" },
              links: { color: "#ffffff", distance: 150, enable: true, opacity: 0.3, width: 1 },
              move: { enable: true, speed: 1.5 },
              number: { value: 60 },
              opacity: { value: 0.4 },
              shape: { type: "circle" },
              size: { value: { min: 1, max: 4 } },
            },
            detectRetina: true,
          }}
        />
        <div className="container hero-content">
          <h1 className="display-3 fw-bold">Welcome to StudentHub</h1>
          <p className="lead fs-4">Empowering Goal-Oriented Students for Success</p>
          <p className="fs-5 mb-3" data-aos="fade-up" data-aos-delay="300">
            🚀 Join 5,000+ learners already building their future with us.
          </p>
          <a href="#about" className="btn btn-light btn-lg mt-5" data-aos="zoom-in" data-aos-delay="400">
            Get Started
          </a>
        </div>
      </header>

      <section id="about" className="section bg-about text-dark text-center" data-aos="fade-up">
        <div className="container py-5">
          <h2 className="display-5 mb-4"><b>About Us</b></h2>
          <p className="fs-5 mx-auto" style={{ maxWidth: "850px", lineHeight: "1.8" }}>
            <strong>StudentHub</strong> is a <span className="highlight">student-first initiative</span> designed to foster
            <strong> personal growth</strong>, <strong>career success</strong>, and a
            <span className="highlight"> collaborative community</span> across the nation.
            <br /><br />
            We believe every student deserves the right tools, mentorship, and space to explore their full potential.
            With real-world experiences, learning pathways, and vibrant peer support — we’re your companion from classroom to career.
          </p>

          <div className="row justify-content-center mt-5 gx-5 gy-4">
            <div className="col-md-3 text-center">
              <div style={{ fontSize: "2.5rem" }}>🎓</div>
              <h6 className="mt-2 fw-bold">Academic Support</h6>
            </div>
            <div className="col-md-3 text-center">
              <div style={{ fontSize: "2.5rem" }}>🤝</div>
              <h6 className="mt-2 fw-bold">Peer Collaboration</h6>
            </div>
            <div className="col-md-3 text-center">
              <div style={{ fontSize: "2.5rem" }}>🚀</div>
              <h6 className="mt-2 fw-bold">Career Readiness</h6>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section bg-services text-center" data-aos="fade-up">
        <div className="container">
          <h2 className="display-5 mb-3"><b>Our Services</b></h2>
          <div className="row mt-4 gy-4">
            <div className="col-md-4">
              <div className="card shadow-sm p-4">
                <h5 className="fs-4 fw-semibold">1-on-1 Mentorship</h5>
                <p className="fs-6">Personal guidance to help you reach your career goals.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card shadow-sm p-4">
                <h5 className="fs-4 fw-semibold">Goal Setting Tools</h5>
                <p className="fs-6">Track your progress with our tailored tools and templates.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card shadow-sm p-4">
                <h5 className="fs-4 fw-semibold">Community Events</h5>
                <p className="fs-6">Join workshops, discussions, and interactive learning sessions.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card shadow-sm p-4">
                <h5 className="fs-4 fw-semibold">Project Showcases</h5>
                <p className="fs-6">Share your work and get feedback from peers and mentors.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card shadow-sm p-4">
                <h5 className="fs-4 fw-semibold">Expert Webinars</h5>
                <p className="fs-6">Attend sessions hosted by industry professionals and alumni.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card shadow-sm p-4">
                <h5 className="fs-4 fw-semibold">Collaboration Groups</h5>
                <p className="fs-6">Team up with fellow students to learn, build, and grow together.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section bg-contact text-center" data-aos="fade-up">
        <div className="container">
          <h2 className="display-5 mb-3"><b>Contact Us</b></h2>
          <p className="fs-5">Got questions? Reach out and we’ll get back to you!</p>
          <form className="contact-form mx-auto" onSubmit={handleFormSubmit}>
            <input type="text" className="form-control mb-3" placeholder="Your Name" required />
            <input type="email" className="form-control mb-3" placeholder="Your Email" required />
            <input type="tel" className="form-control mb-3" placeholder="Your Mobile Number" required />
            <select className="form-select mb-3" required>
              <option value="">Select a Service</option>
              <option value="mentorship">1-on-1 Mentorship</option>
              <option value="goal">Goal Setting Tools</option>
              <option value="community">Community Events</option>
              <option value="projects">Project Showcases</option>
              <option value="webinars">Expert Webinars</option>
              <option value="collaboration">Collaboration Groups</option>
            </select>
            <textarea className="form-control mb-3" rows="4" placeholder="Message" required></textarea>
            <button type="submit" className="btn btn-dark btn-lg">Submit</button>
          </form>
        </div>
      </section>

      <footer className="bg-dark text-white text-center py-3">
        <p className="mb-0">© 2025 StudentHub | Empowering Students Everywhere</p>
      </footer>

      {showScroll && (
        <button
          onClick={scrollTop}
          className="scroll-to-top"
          aria-label="Scroll to top"
        >
          ↑
        </button>
      )}
    </>
  );
}

export default App;
