
import { useEffect, useRef } from 'react';
import './App.css';
import backgroundImage from './assets/background-image.jpg';
import logo from './assets/heladiva-logo.jpg';
import heroImage from './assets/hero-image.png';

function PublicationCard({ title, description }) {
  return (
    <article className="publication-card"> 
      <div className="publication-image">
        <span>Book Cover 2</span>
      </div>

      <div className="publication-info">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  );
}

// Reusable scroll reveal component
function Reveal({ children, className = '', direction = 'up' }) {
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add('is-visible');
        } else {
          element.classList.remove('is-visible');
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={elementRef}
      className={`reveal reveal-${direction} ${className}`}
    >
      {children}
    </div>
  );
}

function App() {
  const booksRef = useRef(null);

  const scrollBooks = (direction) => {
    if (!booksRef.current) return;

    booksRef.current.scrollBy({
      left: direction === 'right' ? 250 : -250,
      behavior: 'smooth',
    });
  };

  return (
    <div className="app-shell">

      {/* Fixed background image */}
      <div
        className="fixed-background"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
      </div>

      {/* Website content */}
      <main className="page-content">

        {/* Hero section */}
        <section className="hero">

          {/* Hero image */}
          <div className="hero-image">
            <img src={heroImage} alt="Heladiva Publishers" />
          </div>

          {/* Navigation bar */}
          <nav className="navbar">
            <a href="#home" className="logo">
              <img src={logo} alt="Heladiva Publishers Logo" />
            </a>

            <div className="nav-link">
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#contact">Contact</a>
            </div>

            {/* Hamburger icon */}
            <div className="menu-icon">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </nav>

          {/* Hero content */}
          <div className="hero-content" id="home">
            <h1>
              Worlds of Literature,
              <br />
              Closer to Home
            </h1>

            <a href="#featured" className="hero-button">
              Explore Our Collection
              <span className="button-arrow">&gt;</span>
            </a>
          </div>

        </section>

        {/* Publications section */}
        <section className="publications-section" id="featured">

          {/* Publications heading */}
          <Reveal direction="up">
            <div className="publications-heading">
              <h2>FEATURED</h2>

              <div className="publications-subheading">
                <h3>Best Selling</h3>

                <a href="#all-books" className="view-all-link">
                  View all books
                  <span></span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Publications grid */}
          <div className="publications-grid">

            <Reveal direction="up">
              <PublicationCard
                title="Publication One"
                description="Discover an interesting read from our collection."
              />
            </Reveal>

            <Reveal direction="up">
              <PublicationCard
                title="Publication Two"
                description="Explore another title from Heladiva Publishers."
              />
            </Reveal>

            <Reveal direction="up">
              <PublicationCard
                title="Publication Three"
                description="Find your next favourite read."
              />
            </Reveal>

          </div>

        </section>

        {/* Other website sections will be added here */}

      </main>

    </div>
  );
}

export default App;
