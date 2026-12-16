"use client";

import Link from "next/link";
import styles from "./Header.module.css";
import { useEffect } from "react";

const Header = () => {
  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return (
    <nav
      className={`navbar navbar-expand-lg bg-white shadow-sm ${styles.header}`}
    >
      <div className="container">
        {/* Brand */}
        <Link href="/" className={`navbar-brand ${styles.brand}`}>
          <span className={styles.brandIcon}>N</span> NextLearn
        </Link>

        {/* Mobile Menu Button */}
        <button
          className={`navbar-toggler ${styles.menuButton}`}
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation */}
        <div
          className={`collapse navbar-collapse ${styles.navigation}`}
          id="mainNavbar"
        >
          <ul className="navbar-nav align-items-lg-center gap-lg-2">
            <li className="nav-item">
              <Link href="/" className={`nav-link ${styles.navLink}`}>
                Home
              </Link>
            </li>

            {/* phase 1 */}

            <li className="nav-item dropdown">
              <button
                className={`nav-link dropdown-toggle ${styles.navLink}`}
                type="button"
                data-bs-toggle="dropdown"
              >
                Phase 1
              </button>

              <ul className="dropdown-menu">
                <li>
                  <Link className="dropdown-item" href="/about">
                    About
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" href="/services">
                    Services
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" href="/projects">
                    Projects
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" href="/contact">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" href="/tailwind-demo">
                    Tailwind Demo
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" href="/routing-demo">
                    Routing Demo
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" href="/admin">
                    Admin Dashboard
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" href="/user">
                    User Dashboard
                  </Link>
                </li>
              </ul>
            </li>

            {/* phase 2 */}

            <li className="nav-item dropdown">
              <button
                className={`nav-link dropdown-toggle ${styles.navLink}`}
                type="button"
                data-bs-toggle="dropdown"
              >
                Phase 2
              </button>

              <ul className="dropdown-menu">
                <li>
                  <Link className="dropdown-item" href="/about">
                    About
                  </Link>
                </li>
               
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;
