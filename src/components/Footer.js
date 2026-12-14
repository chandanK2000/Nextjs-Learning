
import Link from "next/link";
import styles from "./Footer.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>

        {/* About Section */}
        <div className={styles.footerAbout}>
          <Link href="/" className={styles.footerBrand}>
            <span className={styles.brandIcon}>N</span>
            NextLearn
          </Link>

          <p>
            A learning space where we explore modern web development
            and build better digital experiences with Next.js.
          </p>
        </div>

        {/* Quick Links */}
        <div className={styles.footerLinks}>
          <h3>Quick Links</h3>

          <Link href="/">Home</Link>
          <Link href="/about">About Us</Link>
          <Link href="/services">Services</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/contact">Contact</Link>
        </div>

        {/* Contact Section */}
        <div className={styles.footerContact}>
          <h3>Get in Touch</h3>
          <p>Email: hello@example.com</p>
          <p>Location: Bengaluru, India</p>
        </div>

      </div>

      {/* Copyright */}
      <div className={styles.footerBottom}>
        <p>© 2026 NextLearn. All rights reserved.</p>
        <p>Built with Next.js</p>
      </div>
    </footer>
  );
};

export default Footer;
