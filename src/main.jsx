import React from "react";
import { createRoot } from "react-dom/client";
import {
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Bed,
  Sofa,
  Wrench,
  Wifi,
  Navigation,
  Clock,
  BriefcaseBusiness,
} from "lucide-react";
import "./styles.css";

const images = {
  logo: "/images/logo-white.png",
  hero: "/images/hero.jpg",
  lounge: "/images/lounge.jpg",
};

function App() {
  return (
    <main>
      <section className="hero" id="home">
        <header className="nav">
          <a href="#home" className="brand">
            <img src={images.logo} alt="East to West Touring" />
          </a>

          <nav>
            <a href="#home">Home</a>
            <a href="#buses">Our Buses</a>
            <a href="#careers">Careers</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>

          <a href="#contact" className="quote-top">Get a Quote</a>
        </header>

        <div className="hero-bg"></div>
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <p className="eyebrow">Atlanta-Nashville-Based • Available Nationwide</p>
          <h1>12-Bunk Entertainer Coaches for Tours</h1>
          <p className="hero-copy">
            Professional, comfortable, and reliable touring solutions for artists, crews, and production teams.
          </p>

          <div className="hero-buttons">
            <a href="tel:+16786184006" className="btn gold">
              <Phone size={21} /> Call or Text (678) 618-4006
            </a>
            <a href="mailto:darren@easttowesttouring.com?subject=Coach%20Availability%20Request" className="btn clear">
              Request a Quote
            </a>
          </div>
        </div>

        <div className="hero-feature-row">
          <Feature icon={<ShieldCheck />} title="Reliable & Safe" text="Safety-first operation with experienced, professional drivers." />
          <Feature icon={<Bed />} title="Comfort That Matters" text="12 private bunks, premium amenities, and a front lounge with slide-out." />
          <Feature icon={<Clock />} title="On Time, Every Time" text="We plan ahead, solve problems, and keep your tour running smoothly." />
          <Feature icon={<MapPin />} title="Nationwide Service" text="Based in Atlanta and Nashville. Available for tours across the U.S." />
        </div>
      </section>

      <section id="about" className="experience">
        <div className="experience-text">
          <p className="section-kicker">The Difference Is Experience</p>
          <h2>18 years on the road. Now serving your tour.</h2>

          <p>
            I spent 18 years in nationwide touring, living on buses night after night across the country.
            That experience taught me what actually matters on the road: comfort, privacy, reliability,
            and the little details that make a bus feel like a place to rest instead of just a ride.
          </p>

          <p>
            Now, as an owner, I bring that passenger-side experience to every tour we serve. I understand
            how important it is for the bus to make the show on time, and I know problems will eventually
            come up on the road. The professional difference is how those problems are handled.
          </p>

          <div className="signature">
            <span>Darren</span>
            <strong>Owner</strong>
          </div>
        </div>

        <div className="experience-photo">
          <img src={images.lounge} alt="Front lounge with slide-out in East to West Touring entertainer coach" />
        </div>
      </section>

      <section id="buses" className="built">
        <p className="section-kicker gold-text">Built for the Road Ahead</p>

        <div className="built-grid">
          <BuiltItem icon={<Bed />} title="12 Private Bunks" text="Comfortable, private sleeping for crew and artists." />
          <BuiltItem icon={<Sofa />} title="Front Lounge with Slide-Out" text="Spacious lounge area to relax, meet, and unwind." />
          <BuiltItem icon={<Wifi />} title="Tour-Ready Amenities" text="Wi-Fi, power, entertainment systems, and everything needed on the road." />
          <BuiltItem icon={<Wrench />} title="Problems Solved" text="Experience matters when things do not go as planned. We handle it." />
          <BuiltItem icon={<Navigation />} title="Smart Logistics" text="Route planning, load-in coordination, and flexible solutions." />
          <BuiltItem icon={<MapPin />} title="Nationwide" text="Available for tours and events across the U.S." />
        </div>
      </section>

      <section id="careers" className="careers">
        <div>
          <p className="section-kicker gold-text">Drivers & Careers</p>
          <h2>Professional drivers make the difference.</h2>
          <p>
            East to West Touring is interested in connecting with experienced, safety-minded drivers who understand
            touring schedules, long miles, and the importance of serving artists and crews well.
          </p>
        </div>

        <a className="btn clear career-btn" href="mailto:darren@easttowesttouring.com?subject=Driver%20or%20Career%20Interest">
          <Mail size={21} /> Driver / Career Inquiry
        </a>
      </section>

      <section id="contact" className="bottom-cta">
        <div>
          <h2>Let’s talk about your next tour</h2>
          <p>We will help you plan the ride so you can focus on the show.</p>
        </div>

        <div className="cta-buttons">
          <a href="tel:+16786184006" className="btn dark">
            <Phone size={21} /> Call or Text (678) 618-4006
          </a>
          <a href="mailto:darren@easttowesttouring.com?subject=Coach%20Availability%20Request" className="btn quote-bottom">
            Request a Quote
          </a>
          <a href="mailto:darren@easttowesttouring.com?subject=Driver%20or%20Career%20Interest" className="career-inline">
            <BriefcaseBusiness size={21} />
            <span><strong>Careers</strong><small>Join Our Team</small></span>
          </a>
        </div>
      </section>

      <footer>
        © {new Date().getFullYear()} East to West Touring. Atlanta-Nashville-based entertainer coach service.
      </footer>
    </main>
  );
}

function Feature({ icon, title, text }) {
  return (
    <div className="feature">
      <span>{icon}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

function BuiltItem({ icon, title, text }) {
  return (
    <div className="built-item">
      <span>{icon}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
