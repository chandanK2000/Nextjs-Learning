
export default function UserDashboard() {
  return (
    <div>

      {/* Welcome Section */}
      <div className="mb-4">
        <h2 className="fw-bold text-dark">
          Hello, Chandan! 👋
        </h2>
        <p className="text-secondary">
          Here's an overview of your learning progress.
        </p>
      </div>

      {/* Dashboard Cards */}
      <div className="row g-4">

        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-4 rounded-4">
            <div className="text-primary mb-2">
              <i className="bi bi-book fs-3"></i>
            </div>
            <h6 className="text-secondary">Enrolled Courses</h6>
            <h2 className="fw-bold">08</h2>
            <small className="text-success">Courses enrolled</small>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-4 rounded-4">
            <div className="text-success mb-2">
              <i className="bi bi-check-circle fs-3"></i>
            </div>
            <h6 className="text-secondary">Completed Courses</h6>
            <h2 className="fw-bold">03</h2>
            <small className="text-success">Keep it up!</small>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-4 rounded-4">
            <div className="text-warning mb-2">
              <i className="bi bi-award fs-3"></i>
            </div>
            <h6 className="text-secondary">Certificates</h6>
            <h2 className="fw-bold">03</h2>
            <small className="text-success">Achievements earned</small>
          </div>
        </div>

      </div>

      {/* Learning Progress */}
      <div className="card border-0 shadow-sm p-4 mt-4 rounded-4">
        <h5 className="fw-bold mb-3">Learning Progress</h5>

        <div className="d-flex justify-content-between mb-2">
          <span>React.js Course</span>
          <strong>75%</strong>
        </div>

        <div className="progress" style={{ height: "10px" }}>
          <div
            className="progress-bar"
            style={{ width: "75%" }}
          ></div>
        </div>
      </div>

    </div>
  );
}
