
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./AdminLayout.module.css";

export default function AdminLayout({ children }) {
  const pathname = usePathname();

  const menuItems = [
    { name: "Dashboard", path: "/admin", icon: "bi-grid" },
    { name: "Reports", path: "/admin/reports", icon: "bi-bar-chart" },
    { name: "Settings", path: "/admin/settings", icon: "bi-bar-chart" },
  
  ];

  return (
    <div className={styles.dashboard}>

      {/* Left Sidebar */}
      <aside className={styles.sidebar}>

        <div className={styles.sidebarBrand}>
          <span className={styles.brandIcon}>N</span>
          <span>Admin</span>
        </div>

        <p className={styles.menuHeading}>MAIN MENU</p>

        <nav className={styles.sidebarNav}>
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

      {/* Right Main Section */}
      <div className={styles.mainSection}>

        {/* Admin Navbar */}
        <header className={styles.adminNavbar}>
          <div>
            <h5>Admin Dashboard</h5>
            <small>Welcome back, Admin!</small>
          </div>

          <div className={styles.adminProfile}>
            <i className="bi bi-bell"></i>
            <div className={styles.avatar}>A</div>
            <span>Admin</span>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <main className={styles.content}>
          {children}
        </main>

      </div>

    </div>
  );
}
