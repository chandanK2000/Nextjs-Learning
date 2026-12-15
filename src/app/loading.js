
import { ClipLoader } from "react-spinners";

export default function Loading() {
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
      <ClipLoader
        color="#2563eb"
        size={55}
        speedMultiplier={1}
      />

      <h2>Loading, Please Wait...</h2>
      <p>Fetching your data...</p>
    </div>
  );
}
