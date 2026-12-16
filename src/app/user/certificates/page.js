
const certificates = [
  {
    id: 1,
    title: "JavaScript Fundamentals",
    issuedBy: "Learning Academy",
    date: "10 December 2026",
    certificateId: "CERT-1001",
  },
  {
    id: 2,
    title: "HTML & CSS Masterclass",
    issuedBy: "Learning Academy",
    date: "05 November 2026",
    certificateId: "CERT-1002",
  },
  {
    id: 3,
    title: "React.js Beginner Course",
    issuedBy: "Learning Academy",
    date: "20 October 2026",
    certificateId: "CERT-1003",
  },
];

export default function CertificatesPage() {
  return (
    <div className="container-fluid p-4">
      <h2 className="fw-bold mb-1">My Certificates</h2>
      <p className="text-muted mb-4">
        View your course completion certificates.
      </p>

      <div className="row g-4">
        {certificates.map((certificate) => (
          <div className="col-md-6 col-xl-4" key={certificate.id}>
            <div className="card border-0 shadow-sm h-100 p-4">
              <div className="text-center mb-3">
                <i className="bi bi-award-fill text-warning fs-1"></i>
              </div>

              <h5 className="text-center fw-bold">
                {certificate.title}
              </h5>

              <p className="text-muted text-center mb-3">
                {certificate.issuedBy}
              </p>

              <hr />

              <p className="mb-2">
                <strong>Issued Date:</strong> {certificate.date}
              </p>

              <p className="mb-3">
                <strong>Certificate ID:</strong>{" "}
                {certificate.certificateId}
              </p>

              <button className="btn btn-outline-primary w-100">
                <i className="bi bi-download me-2"></i>
                Download Certificate
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
