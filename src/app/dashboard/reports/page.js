// export default function ReportsPage() {
//   return (
//     <div style={{marginTop:'20px'}}>
//       <h1>Reports Page</h1>
//       <p>View your reports here.</p>
//     </div>
//   );
// }

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default async function ReportsPage() {

  await delay(5000);

  return (
    <div style={{ marginTop: "20px" }}>
      <h1>Reports Page</h1>
      <p>View your reports here.</p>
    </div>
  );
}