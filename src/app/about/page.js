
import styles from "./about.module.css";

const AboutPage = () => {
  return (
    <section className={styles.aboutSection}>
      <div className="container">

        <div className={styles.aboutContent}>

          <span className={styles.sectionLabel}>
            ABOUT ME (Module css use here)
          </span>

          <h1>
            Passionate About <span>Web Development</span>
          </h1>

          <p className={styles.aboutDescription}>
            Hello! Welcome to my website. I am a software developer
            interested in building modern, responsive and user-friendly
            web applications. I enjoy exploring new technologies,
            solving technical challenges and continuously improving
            my development skills.
          </p>

          <p className={styles.aboutDescription}>
            My development journey focuses on frontend technologies,
            backend integration, database management and creating
            meaningful digital experiences.
          </p>

        </div>

        <div className={styles.aboutCards}>

          <div className={styles.aboutCard}>
            <h3>Frontend Development</h3>
            <p>
              Building interactive and responsive interfaces using
              React.js, Next.js, JavaScript and CSS.
            </p>
          </div>

          <div className={styles.aboutCard}>
            <h3>Backend Development</h3>
            <p>
              Working with backend technologies, REST APIs,
              authentication and application logic.
            </p>
          </div>

          <div className={styles.aboutCard}>
            <h3>Database Management</h3>
            <p>
              Understanding database design, data management
              and SQL queries.
            </p>
          </div>

        </div>

        <div className={styles.aboutGoal}>
          <h2>My Learning Goal</h2>
          <p>
            My goal is to become a skilled full-stack developer
            by continuously learning modern technologies and
            building practical real-world applications.
          </p>
        </div>

      </div>
    </section>
  );
};

export default AboutPage;
