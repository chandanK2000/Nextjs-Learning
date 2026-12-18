// export default function Student(props) {
//   return (
//     <div>
//       <h2>Student Details</h2>

//       <p>Name: {props.name}</p>
//       <p>Age: {props.age}</p>
//       <p>Course: {props.course}</p>
//     </div>
//   );
// }

// export default function Student(data) {
//   return (
//     <div>
//       <div style={{ border: "1px solid blue", padding: "10px", margin: "10px",borderRadius:'10px' }}>
//         <h3>Student Details</h3>

//         <p>Name: {data.name}</p>
//         <p>Age: {data.age}</p>
//         <p>Course: {data.course}</p>
//       </div>
//     </div>
//   );
// }





export default function Student({
  name,
  age,
  isActive,
  skills,
  student,
  handleClick,
  certificate,
  heading,
  salary,
  address
}) {
  return (
    <div style={{
      border: "1px solid gray",
      padding: "20px",
      marginTop: "20px",
      borderRadius: "10px"
    }}>

      {heading}

      <h2>Student Details</h2>

      <p>Name: {name}</p>
      <p>Age: {age}</p>

      <p>
        Active: {isActive ? "Yes" : "No"}
      </p>

      <p>Salary: ₹{salary}</p>
      <p>Address: {address}</p>

      <h3>Skills (Array)</h3>

      {skills.map((skill, index) => (
        <p key={index}>{skill}</p>
      ))}

      <h3>Student Object</h3>

      <p>Course: {student.course}</p>
      <p>City: {student.city}</p>
      <p>Experience: {student.experience} Years</p>

      <h3>Certificate (Null)</h3>

      <p>
        {certificate === null
          ? "No Certificate Available"
          : certificate}
      </p>

      <h3>Function Props</h3>

      <button onClick={handleClick} className="buttons">
        Click Parent Function
      </button>

    </div>
  );
}
