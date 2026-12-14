const styles = {
  servicesSection: {
    padding: "60px 20px",
    backgroundColor: "#f8fafc",
  },

  servicesHeading: {
    textAlign: "center",
    marginBottom: "45px",
  },

  sectionLabel: {
    color: "#2563eb",
    fontSize: "13px",
    fontWeight: "700",
  },

  heading: {
    color: "#0f172a",
    fontSize: "38px",
    fontWeight: "800",
  },

  description: {
    color: "#64748b",
    fontSize: "16px",
  },

  servicesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "24px",
  },

  serviceCard: {
    backgroundColor: "#ffffff",
    padding: "28px",
    borderRadius: "14px",
    border: "1px solid #e2e8f0",
  },

  serviceNumber: {
    color: "#2563eb",
    fontWeight: "700",
  },

  serviceTitle: {
    color: "#0f172a",
    fontSize: "21px",
    margin: "15px 0",
  },

  serviceDescription: {
    color: "#64748b",
    lineHeight: "1.8",
  },

  serviceTech: {
    color: "#2563eb",
    fontSize: "13px",
    fontWeight: "600",
    marginTop: "18px",
  },
};

const ServicesPage = () => {
  const services = [
    {
      id: 1,
      number: "01",
      title: "Frontend Development",
      description: "Building responsive, user-friendly web interfaces with modern designs and smooth user experiences.",
      technologies: "React.js, Next.js, JavaScript, HTML, CSS",
    },
    {
      id: 2,
      number: "02",
      title: "Backend Development",
      description: "Developing reliable backend services, REST APIs, authentication, and server-side application logic.",
      technologies: "Node.js, Express.js, Python Flask",
    },
    {
      id: 3,
      number: "03",
      title: "Database Management",
      description: "Designing database structures, managing records, writing queries, and integrating databases with applications.",
      technologies: "MySQL, MongoDB, Microsoft SQL Server",
    },
    {
      id: 4,
      number: "04",
      title: "API Integration",
      description: "Connecting frontend applications with backend services and integrating third-party APIs.",
      technologies: "REST APIs, JSON, Axios, Fetch",
    },
    {
      id: 5,
      number: "05",
      title: "Responsive Web Design",
      description: "Creating clean and responsive layouts that work smoothly across desktops, tablets, and mobile devices.",
      technologies: "CSS, Bootstrap, Tailwind CSS",
    },
    {
      id: 6,
      number: "06",
      title: "Application Maintenance",
      description: "Improving existing applications through bug fixing, performance improvements, and code maintenance.",
      technologies: "Debugging, Optimization, Git",
    },
  ];

  return (
    <section style={styles.servicesSection}>
      <div style={styles.servicesHeading}>
        <span style={styles.sectionLabel}>WHAT I OFFER ( React Inline Styling using a JavaScript Style Object )</span>

        <h1 style={styles.heading}>My Services </h1>

        <p style={styles.description}>
          I build modern web applications by combining
          clean frontend experiences with reliable backend solutions.
        </p>
      </div>

      <div style={styles.servicesGrid}>
        {services.map((service) => (
          <div style={styles.serviceCard} key={service.id}>
            <span style={styles.serviceNumber}>
              {service.number}
            </span>

            <h2 style={styles.serviceTitle}>{service.title}</h2>

            <p style={styles.serviceDescription}>
              {service.description}
            </p>

            <div style={styles.serviceTech}>
              {service.technologies}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesPage;