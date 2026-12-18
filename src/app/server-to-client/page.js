import StudentSearch from "./StudentSearch";


export default async function ServerToClientPage() {

  // Server-side data
  const students = [
    {
      id: 1,
      name: "Chandan",
      course: "Next.js",
      city: "Bengaluru"
    },
    {
      id: 2,
      name: "Rahul",
      course: "React.js",
      city: "Hyderabad"
    },
    {
      id: 3,
      name: "Amit",
      course: "Node.js",
      city: "Delhi"
    },
    {
      id: 4,
      name: "Priya",
      course: "Next.js",
      city: "Pune"
    }
  ];

  return (
    <div style={{ padding: "30px" }}>

      <h1>Server-to-Client Data Passing</h1>

      <p>
        Student data is prepared in the Server Component.
      </p>

      <StudentSearch students={students} />

    </div>
  );
}
