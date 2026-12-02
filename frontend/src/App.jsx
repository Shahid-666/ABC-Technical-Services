
import Header from "./components/Header";
import "./App.css";

function App() {
  const services = [
    {
      icon: "❄️",
      title: "HVAC Services",
      description: "Professional HVAC installation, repair and maintenance."
    },
    {
      icon: "⚙️",
      title: "Chiller Maintenance",
      description: "Chiller installation, inspection and maintenance."
    },
    {
      icon: "⚡",
      title: "Electrical Services",
      description: "Electrical installation, repair and maintenance."
    },
    {
      icon: "🔧",
      title: "Plumbing Services",
      description: "Professional plumbing installation and repair."
    },
    {
      icon: "🏢",
      title: "Facility Management",
      description: "Complete facility management solutions."
    },
    {
      icon: "🚒",
      title: "Fire Fighting",
      description: "Fire safety systems and maintenance services."
    }
  ];

  const features = [
    {
      icon: "👨‍🔧",
      title: "Experienced Team",
      description: "Skilled technical professionals."
    },
    {
      icon: "⭐",
      title: "Quality Service",
      description: "Focus on reliable service quality."
    },
    {
      icon: "⏱️",
      title: "Quick Response",
      description: "Timely response to customer enquiries."
    },
    {
      icon: "🤝",
      title: "Customer Support",
      description: "Customer focused assistance."
    }
  ];

  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="hero-tag">
            TRUSTED MEP SERVICES IN UAE
          </span>

          <h1>
            Professional Technical
            <br />
            Services You Can Trust
          </h1>

          <p>
            Your trusted partner for HVAC, Electrical,
            Plumbing, Chiller Maintenance and
            Facility Management.
          </p>

          <div className="hero-buttons">
            <a href="#contact" className="primary-btn">
              Contact Us
            </a>

            <a href="#services" className="secondary-btn">
              Our Services
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services" id="services">
        <h2>Our Professional Services</h2>
        <p className="section-subtitle">
          Complete Engineering and Facility Management Solutions
        </p>

        <div className="services-container">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <span className="service-icon">{service.icon}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="#contact">Learn More →</a>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose">
        <h2>Why Choose ABC Technical Services?</h2>

        <div className="features-container">
          {features.map((feature, index) => (
            <div className="feature-card" key={index}>
              <span>{feature.icon}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
     
<section id="projects" className="projects">
  <h2>Our Projects</h2>
  <p>Some of our recent technical service projects.</p>

  <div className="project-container">

    <div className="project-card">
      <img src="\images\chill and heat.jfif" alt="HVAC Installation" />
      <h3>HVAC Installation</h3>
      <p>Professional HVAC installation and maintenance services.</p>
    </div>

    <div className="project-card">
      <img src="\images\images.jfif" alt="Chiller Maintenance" />
      <h3>Chiller Maintenance</h3>
      <p>Reliable chiller inspection and maintenance services.</p>
    </div>

    <div className="project-card">
      <img src="\images\vlog1.jfif" alt="Electrical Maintenance" />
      <h3>Electrical Maintenance</h3>
      <p>Electrical installation and maintenance solutions.</p>
    </div>

  </div>
</section>

{/* {about our company} */}
<section className="about" id="about">

  <div className="about-content">
    <h2>About Our Company</h2>

    <h3>Your Trusted Technical Service Partner</h3>

    <p>
      ABC Technical Services provides professional HVAC,
      Chiller Maintenance, Electrical, Plumbing and
      Facility Management solutions across the UAE.
    </p>

    <h4>Our Mission</h4>
    <p>To deliver reliable and quality engineering services.</p>

    <h4>Our Vision</h4>
    <p>To become a trusted technical service provider.</p>

    <a href="#contact" className="primary-btn">
      Learn More About Us
    </a>
  </div>

</section>
{/* {Testimonials Section} */}
<section className="testimonials" id="testimonials">

  <span>Testimonials</span>
  <h2>What Our Clients Say</h2>

  <p className="testimonial-subtitle">
    Don't just take our word for it. Here is what our
    satisfied customers have to say about our service.
  </p>

  <div className="testimonial-container">

    <div className="testimonial-card">
      <div className="stars">⭐⭐⭐⭐⭐</div>
      <h3>Abdulla Bin Rashid</h3>
      <p>
        "The HVAC and MEP work for our commercial space
        was handled professionally from start to finish."
      </p>
    </div>

    <div className="testimonial-card">
      <div className="stars">⭐⭐⭐⭐⭐</div>
      <h3>Sheikh Hammad</h3>
      <p>
        "Great support for our fit-out MEP work.
        Communication was easy and the team kept work neat."
      </p>
    </div>

    <div className="testimonial-card">
      <div className="stars">⭐⭐⭐⭐⭐</div>
      <h3>Sultan Bin Rashid</h3>
      <p>
        "Reliable commercial HVAC and MEP maintenance
        with minimal disruption to our operations."
      </p>
    </div>

  </div>
</section>

{/* {contact section} */}
<section className="contact" id="contact">

  <div className="contact-info">
    <h2>Contact Information</h2>
    <h3>Get in touch with us</h3>

    <p>📍 Location: UAE</p>
    <p>📞 Phone: +971 56 274 7487</p>
    <p>✉️ Email: abc98js@gmail.com</p>
    <p>🕒 Working Hours: Monday - Saturday</p>
  </div>

  <div className="contact-form">
    <h2>Send Us a Message</h2>

    <form>
      <label>Full Name</label>
      <input type="text" placeholder="Enter your name" />

      <label>Email Address</label>
      <input type="email" placeholder="Enter your email" />

      <label>Phone Number</label>
      <input type="tel" placeholder="Enter your phone number" />

      <label>Message</label>
      <textarea placeholder="Enter your message"></textarea>

      <button type="submit">Submit Message</button>
    </form>
  </div>

</section>

{/* {footer section} */}
<footer className="footer">

  <div className="footer-container">

    <div className="footer-column">
      <h3>ABC Technical Services</h3>
      <p>
        Professional engineering and facility
        management solutions across UAE.
      </p>
    </div>

    <div className="footer-column">
      <h3>Our Services</h3>
      <p>HVAC</p>
      <p>Electrical</p>
      <p>Chiller</p>
      <p>Plumbing</p>
      <p>Facility Management</p>
    </div>

    <div className="footer-column">
      <h3>Quick Links</h3>
      <a href="#home">Home</a>
      <a href="#about">About</a>
      <a href="#services">Services</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
    </div>

    <div className="footer-column">
      <h3>Contact Us</h3>
      <p>UAE</p>
      <p>Phone: +971 56 274 7487</p>
      <p>Email: abc98js@gmail.com</p>
    </div>

  </div>

  <div className="footer-bottom">
    <p>© 2026 ABC Technical Services. All Rights Reserved.</p>
  </div>

</footer>
    </>
    
    
  );
}

export default App;
