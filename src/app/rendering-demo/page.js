export default function RenderingDemo() {
  const students = [
    "Chandan",
    "Rahul",
    "Amit",
    "Anil",
    "Ram",
    "Shyam",
    "Baliram"
  ];

  return (
    <div style={{ padding: "30px" }}>
      <h1>Rendering Demo</h1>

      <h2>Student List</h2>

      {students.map((student, index) => (
        <p key={index}>{student}</p>
      ))}
    </div>
  );
}