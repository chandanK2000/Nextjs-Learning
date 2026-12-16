
export default function SettingsPage() {
  return (
    <div className="container-fluid p-4">
      <h2 className="fw-bold mb-1">Settings</h2>
      <p className="text-muted mb-4">
        Manage your account preferences.
      </p>

      <div className="row g-4">
        <div className="col-lg-8">
          {/* Account Settings */}
          <div className="card border-0 shadow-sm p-4 mb-4">
            <h5 className="fw-bold mb-3">
              <i className="bi bi-person-gear me-2"></i>
              Account Settings
            </h5>

            <div className="mb-3">
              <label className="form-label">Username</label>
              <input
                type="text"
                className="form-control"
                defaultValue="chandan_kumar"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                defaultValue="chandan@example.com"
              />
            </div>

            <button className="btn btn-primary align-self-start">
              Update Account
            </button>
          </div>

          {/* Notification Settings */}
          <div className="card border-0 shadow-sm p-4 mb-4">
            <h5 className="fw-bold mb-3">
              <i className="bi bi-bell me-2"></i>
              Notifications
            </h5>

            <div className="form-check form-switch mb-3">
              <input
                className="form-check-input"
                type="checkbox"
                defaultChecked
                id="emailNotifications"
              />
              <label className="form-check-label" htmlFor="emailNotifications">
                Email Notifications
              </label>
            </div>

            <div className="form-check form-switch mb-3">
              <input
                className="form-check-input"
                type="checkbox"
                defaultChecked
                id="courseUpdates"
              />
              <label className="form-check-label" htmlFor="courseUpdates">
                Course Updates
              </label>
            </div>

            <div className="form-check form-switch">
              <input
                className="form-check-input"
                type="checkbox"
                id="promotionalEmails"
              />
              <label className="form-check-label" htmlFor="promotionalEmails">
                Promotional Emails
              </label>
            </div>
          </div>

          {/* Password Settings */}
          <div className="card border-0 shadow-sm p-4">
            <h5 className="fw-bold mb-3">
              <i className="bi bi-shield-lock me-2"></i>
              Change Password
            </h5>

            <div className="mb-3">
              <label className="form-label">Current Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter current password"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">New Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter new password"
              />
            </div>

            <button className="btn btn-primary align-self-start">
              Change Password
            </button>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="col-lg-4">
          <div className="card border border-danger p-4">
            <h5 className="text-danger fw-bold">
              Danger Zone
            </h5>

            <p className="text-muted">
              Deleting your account is a permanent action.
            </p>

            <button className="btn btn-outline-danger">
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
