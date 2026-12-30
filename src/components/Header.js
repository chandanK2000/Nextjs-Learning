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

                <li>
                  <Link className="dropdown-item" href="/streaming-demo">
                    Streaming Demo
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/suspense-demo">
                    Suspense Demo
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/partial-render-demo">
                    Partial-render-demo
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
                  <Link className="dropdown-item" href="/use-state">
                    UseState
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/use-effect">
                    UseEffect
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/show-password">
                    showPassword
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/event-handling">
                    EventDemoPage
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/props-demo">
                    Props-demo
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/server-to-client">
                    Server_to_clients
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/client-to-server">
                    Client_to_servers
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/rendering-demo">
                    Rendering-demo
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/csr-demo">
                    CSR-demo
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/ssr-demo">
                    SSR-demo
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/ssg-demo">
                    SSG-demo
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/isr-demo">
                    ISR-demo
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/static-demo">
                    Static-rendering-demo
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/dynamic-demo">
                    Dynamic-rendering-demo
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/request-time-demo">
                    Request-time-demo
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/prerender-demo">
                    Prerender-demo
                  </Link>
                </li>
              </ul>
            </li>

            {/* phase 3 */}

            <li className="nav-item dropdown">
              <button
                className={`nav-link dropdown-toggle ${styles.navLink}`}
                type="button"
                data-bs-toggle="dropdown"
              >
                Phase 3
              </button>

              <ul className="dropdown-menu">
                <li>
                  <Link className="dropdown-item" href="/users">
                    Fetch API in Server Components
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/clientUsers">
                    Client User
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/async-users">
                    Async Server
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/parallel-fetch">
                    Parallel FetchPage
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/sequential-fetch">
                    Sequntial Fetching
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/pagination">
                    Pagination
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/dynamic-fetch">
                    Dynamic fetch
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/api-response">
                    Api Response
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/data-transformation">
                    Data Transformation
                  </Link>
                </li>
              </ul>
            </li>

            {/* phase 4 */}

            <li className="nav-item dropdown">
              <button
                className={`nav-link dropdown-toggle ${styles.navLink}`}
                type="button"
                data-bs-toggle="dropdown"
              >
                Caching and revalidation
              </button>

              <ul className="dropdown-menu">
                <li>
                  <Link className="dropdown-item" href="/caching-demo">
                    caching-demo
                  </Link>
                </li>
              </ul>
            </li>

            {/* phase 4 */}

            <li className="nav-item dropdown">
              <button
                className={`nav-link dropdown-toggle ${styles.navLink}`}
                type="button"
                data-bs-toggle="dropdown"
              >
                Forms and data Mutations
              </button>

              <ul className="dropdown-menu">
                <li>
                  <Link className="dropdown-item" href="/controlled">
                    Controlled forms
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/uncontrolled">
                    Uncontrolled forms
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/validation">
                    Validation Form
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/client-validation">
                    Client-validation
                  </Link>
                </li>

                {/* <li>
                  <Link className="dropdown-item" href="/server-validation">
                    	Server-validation
                  </Link>
                </li>  */}

                <li>
                  <Link className="dropdown-item" href="/form-submission">
                    Form-submission
                  </Link>
                </li>

                <li>
                  <Link
                    className="dropdown-item"
                    href="/module9/server-actions"
                  >
                    Server Action
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/formdata">
                    FormData
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/use-action-state">
                    UseActionStatePage
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/use-form-status">
                    UseFormStatusPage
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/pending-states">
                    PendingStatesPage
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/error-responses">
                    ErrorResponsesPage
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/module9/optimistic-ui">
                    OptimisticUI Page
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" href="/module9/crud">
                    Crud Operations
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
