
"use client";

import "./home.css";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  // Navigate using push
  const goToPage = (path) => {
    router.push(path);
  };

  // Navigate using replace
  const replacePage = (path) => {
    router.replace(path);
  };

  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="home-hero">
        <div className="container">
          <div className="row align-items-center g-5">

            <div className="col-lg-7">

              <span className="home-badge">
                WELCOME TO MY WEBSITE (Normal css use here on this page)
              </span>

              <h1 className="home-title">
                Building Modern
                <span> Web Experiences</span>
                with Next.js
              </h1>

              <p className="home-description">
                Hello! I'm a passionate web developer interested in
                building responsive, user-friendly and scalable web
                applications using modern technologies.
              </p>

              <div className="home-actions">
                <Link href="/projects" className="btn btn-primary btn-lg">
                  Explore Projects →
                </Link>

                <Link href="/contact" className="btn btn-outline-primary btn-lg">
                  Contact Me
                </Link>
              </div>

            </div>

            <div className="col-lg-5">
              <div className="home-visual">
                <div className="visual-content">
                  <div className="code-icon">{"</>"}</div>
                  <h2>Code. Create. Innovate.</h2>
                  <p>Turning ideas into digital experiences.</p>

                  <div className="technology-list">
                    <span>React.js</span>
                    <span>Next.js</span>
                    <span>JavaScript</span>
                    <span>Node.js</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="home-intro">
        <div className="container text-center">

          <span className="section-label">WHAT I DO</span>

          <h2>Developing Ideas Into Reality</h2>

          <p>
            I enjoy learning new technologies, solving development
            challenges and creating meaningful web applications.
            My focus is on clean code, responsive design and
            continuous improvement.
          </p>

        </div>
      </section>

      {/* Quick Links Section */}
      <section className="home-explore">
        <div className="container">

          <div className="text-center mb-5">
            <span className="section-label">EXPLORE</span>
            <h2>Discover More</h2>
            <p>Learn more about my work and development journey.</p>
          </div>

          <div className="row g-4">

            <div className="col-md-4">
              <div className="explore-card">
                <h3>About Me</h3>
                <p>Know more about my background and development journey.</p>
                <Link href="/about">Learn More →</Link>
              </div>
            </div>

            <div className="col-md-4">
              <div className="explore-card">
                <h3>My Services</h3>
                <p>Explore the web development solutions I work with.</p>
                <Link href="/services">View Services →</Link>
              </div>
            </div>

            <div className="col-md-4">
              <div className="explore-card">
                <h3>My Projects</h3>
                <p>Take a look at applications and projects I have built.</p>
                <Link href="/projects">View Projects →</Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Programmatic Navigation Demo */}
      <section className="container py-5">
        <div className="text-center mb-4">
          <span className="section-label">NEXT.JS PRACTICAL</span>
          <h2>Programmatic Navigation Demo</h2>
          <p>
            Practice different navigation methods using useRouter().
          </p>
        </div>

        <div className="d-flex flex-wrap justify-content-center gap-3">

          <button
            className="btn btn-primary"
            onClick={() => goToPage("/about")}
          >
            Push - About
          </button>

          <button
            className="btn btn-primary"
            onClick={() => goToPage("/services")}
          >
            Push - Services
          </button>

          <button
            className="btn btn-primary"
            onClick={() => goToPage("/projects")}
          >
            Push - Projects
          </button>

          <button
            className="btn btn-primary"
            onClick={() => goToPage("/contact")}
          >
            Push - Contact
          </button>

          <button
            className="btn btn-outline-primary"
            onClick={() => replacePage("/about")}
          >
            Replace - About
          </button>

          <button
            className="btn btn-secondary"
            onClick={() => router.back()}
          >
            Back
          </button>

          <button
            className="btn btn-secondary"
            onClick={() => router.forward()}
          >
            Forward
          </button>

          <button
            className="btn btn-success"
            onClick={() => router.refresh()}
          >
            Refresh
          </button>

        </div>
      </section>

    </div>
  );
}
