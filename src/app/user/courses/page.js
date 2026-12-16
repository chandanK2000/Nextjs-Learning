
const courses = [
  {
    id: 1,
    title: "React.js Complete Course",
    instructor: "John Smith",
    progress: 75,
    status: "In Progress",
  },
  {
    id: 2,
    title: "Next.js Masterclass",
    instructor: "David Wilson",
    progress: 40,
    status: "In Progress",
  },
  {
    id: 3,
    title: "JavaScript Fundamentals",
    instructor: "Alex Brown",
    progress: 100,
    status: "Completed",
  },
];

export default function CoursesPage() {
  return (
    <div className="container-fluid p-4">
      <h2 className="fw-bold mb-1">My Courses</h2>
      <p className="text-muted mb-4">
        Track your learning progress.
      </p>

      <div className="row g-4">
        {courses.map((course) => (
          <div className="col-md-6 col-xl-4" key={course.id}>
            <div className="card border-0 shadow-sm h-100 p-3">
              <div
                className="bg-primary-subtle rounded-3 d-flex align-items-center justify-content-center mb-3"
                style={{ height: "130px" }}
              >
                <i className="bi bi-book-half fs-1 text-primary"></i>
              </div>

              <h5 className="fw-bold">{course.title}</h5>

              <p className="text-muted mb-2">
                Instructor: {course.instructor}
              </p>

              <div className="d-flex justify-content-between mb-2">
                <small>Progress</small>
                <small className="fw-bold">
                  {course.progress}%
                </small>
              </div>

              <div className="progress mb-3" style={{ height: "8px" }}>
                <div
                  className="progress-bar"
                  style={{ width: `${course.progress}%` }}
                ></div>
              </div>

              <span
                className={`badge ${
                  course.status === "Completed"
                    ? "bg-success"
                    : "bg-primary"
                } align-self-start`}
              >
                {course.status}
              </span>

              <button className="btn btn-outline-primary mt-3">
                {course.status === "Completed"
                  ? "Review Course"
                  : "Continue Learning"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
