
const ProjectsPage = () => {
  const projects = [
    {
      id: 1,
      title: "Warehouse Management System",
      category: "Full Stack Development",
      description:
        "A warehouse management application to manage inventory, billing, products, and daily warehouse operations.",
      technologies: "React.js, Python Flask, MSSQL",
    },
    {
      id: 2,
      title: "Kanban Management System",
      category: "Frontend Development",
      description:
        "A responsive Kanban application to manage production planning, items, and serialized issues.",
      technologies: "React.js, Bootstrap, CSS",
    },
    {
      id: 3,
      title: "Portfolio Website",
      category: "Web Development",
      description:
        "A personal portfolio website showcasing skills, projects, and professional experience.",
      technologies: "Next.js, JavaScript, CSS",
    },
  ];

  return (
    <section
      style={{
        padding: "60px 20px",
        backgroundColor: "#f8fafc",
      }}
    >
      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto 15px",
          textAlign: "center",
        }}
      >
        <span
          style={{
            color: "#2563eb",
            fontSize: "13px",
            fontWeight: "700",
            letterSpacing: "2px",
          }}
        >
          MY WORK (Inline css applied on this page)
        </span>

        <h1
          style={{
            color: "#0f172a",
            fontSize: "38px",
            fontWeight: "800",
            margin: "15px 0",
          }}
        >
          My Projects
        </h1>

        <p
          style={{
            color: "#64748b",
            fontSize: "16px",
            lineHeight: "1.8",
          }}
        >
          Explore some of the projects I have worked on
          and the technologies I have used to build them.
        </p>
      </div>

      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "24px",
        }}
      >
        {projects.map((project) => (
          <div
            key={project.id}
            style={{
              backgroundColor: "#ffffff",
              padding: "28px",
              border: "1px solid #e2e8f0",
              borderRadius: "14px",
              boxShadow: "0 4px 12px rgba(15, 23, 42, 0.04)",
            }}
          >
            <span
              style={{
                color: "#2563eb",
                fontSize: "13px",
                fontWeight: "700",
              }}
            >
              {project.category}
            </span>

            <h2
              style={{
                color: "#0f172a",
                fontSize: "21px",
                fontWeight: "700",
                margin: "15px 0",
              }}
            >
              {project.title}
            </h2>

            <p
              style={{
                color: "#64748b",
                fontSize: "14px",
                lineHeight: "1.8",
              }}
            >
              {project.description}
            </p>

            <div
              style={{
                color: "#2563eb",
                fontSize: "13px",
                fontWeight: "600",
                lineHeight: "1.7",
                marginTop: "18px",
              }}
            >
              {project.technologies}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProjectsPage;
