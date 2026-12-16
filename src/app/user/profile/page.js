
export default function ProfilePage() {
  return (
    <div className="container-fluid p-4">
      <h2 className="fw-bold mb-1">My Profile</h2>
      <p className="text-muted mb-4">
        Manage your personal information.
      </p>

      <div className="card border-0 shadow-sm p-4">
        <div className="d-flex align-items-center gap-3 mb-4">
          <div
            className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center"
            style={{ width: "75px", height: "75px", fontSize: "28px" }}
          >
            C
          </div>

          <div>
            <h5 className="mb-1">Chandan Kumar</h5>
            <p className="text-muted mb-0">Full Stack Developer</p>
          </div>
        </div>

        <hr />

        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              className="form-control"
              defaultValue="Chandan Kumar"
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-control"
              defaultValue="chandan@example.com"
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Phone Number</label>
            <input
              type="text"
              className="form-control"
              defaultValue="+91 9876543210"
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Location</label>
            <input
              type="text"
              className="form-control"
              defaultValue="Bengaluru, India"
            />
          </div>
        </div>

        <div className="mt-4">
          <button className="btn btn-primary">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
