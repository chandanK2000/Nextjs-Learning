
"use client";

export default function Error({ error, reset }) {
  return (
    <div
      style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: "15px",
      }}
    >
      <h1>Something Went Wrong!</h1>

      <p>Sorry, an unexpected error occurred.</p>

      <button  className='btn btn-info' onClick={() => reset()}>
        Try Again
      </button>
    </div>
  );
}
