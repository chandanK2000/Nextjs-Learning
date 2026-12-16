
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./UserLayout.module.css";

export default function UserLayout({ children }) {
  const pathname = usePathname();

  const menuItems = [
    { name: "Overview", path: "/user", icon: "bi-house-door" },
    { name: "My Courses", path: "/user/courses", icon: "bi-book" },
    { name: "My Profile", path: "/user/profile", icon: "bi-person" },
    { name: "Certificates", path: "/user/certificates", icon: "bi-award" },
    { name: "Settings", path: "/user/settings", icon: "bi-gear" },
  ];

  return (
    <div className={styles.userDashboard}>

      {/* User Sidebar */}
      <aside className={styles.sidebar}>

        <div className={styles.brand}>
          <span className={styles.brandIcon}>N</span>
          <span style={{fontSize:'18px'}}>User Dashboard</span>
        </div>

        <div className={styles.userInfo}>
          <div className={styles.avatar}>C</div>
          <h6>Chandan Kumar</h6>
          <small>Student Account</small>
        </div>

        <p className={styles.menuTitle}>LEARNING MENU</p>

        <nav className={styles.navigation}>
          {menuItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={`${styles.navLink} ${
                pathname === item.path ? styles.active : ""
              }`}
            >
              <i className={`bi ${item.icon}`}></i>
              <span>{item.name}</span>
            </Link>
          ))}
        </nav>

        <div className={styles.sidebarBottom}>
          <Link href="/" className={styles.logout}>
            <i className="bi bi-box-arrow-left"></i>
            Back to Website
          </Link>
        </div>

      </aside>

      {/* Main Content */}
      <div className={styles.mainSection}>

        {/* Top Navbar */}
        <header className={styles.topNavbar}>
          <div>
            <h5>My Learning Space</h5>
            <small>Continue your learning journey</small>
          </div>

          <div className={styles.navActions}>
            <button className={styles.notification}>
              <i className="bi bi-bell"></i>
            </button>

            <div className={styles.profile}>
              <div className={styles.smallAvatar}>C</div>
              <span>Chandan</span>
            </div>
          </div>
        </header>

        {/* Dynamic Page */}
        <main className={styles.content}>
          {children}
        </main>

      </div>
    </div>
  );
}
