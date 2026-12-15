export default function Loading() {
  return (
    <div
      style={{
        padding: "50px",
        textAlign: "center",
      }}
    >
      <h1>Loading Reports...</h1>

      <p>Please wait while we fetch your report data.</p>

      <div className="loader"></div>

      <style>
        {`
          .loader {
            width: 40px;
            height: 40px;
            border: 5px solid #ddd;
            border-top: 5px solid blue;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin: 20px auto;
          }

          @keyframes spin {
            to {
              transform: rotate(360deg);
            }
          }
        `}
      </style>
    </div>
  );
}