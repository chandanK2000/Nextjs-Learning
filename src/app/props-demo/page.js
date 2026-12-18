// import Student from "./Student";

// export default function PropsDemoPage() {
//   const studentName = "Chandan";
//   const studentAge = 27;
//   const studentCourse = "Next.js";

//   return (
//     <div style={{ padding: "30px" }}>
//       <h1>Parent Component</h1>

//       <Student name={studentName} age={studentAge} course={studentCourse} />

//       <Student name={studentName} age={studentAge} course={studentCourse} />

//       <Student name="Chandan" age={27} />
//       <Student name="Rahul" age={25} />
//       <Student name="Amit" age={22} />
//     </div>
//   );
// }


"use client";


import Student from "./Student";

export default function PropsDemoPage() {

  // String
  const name = "Chandan";

  // Number
  const age = 27;

  // Boolean
  const isActive = true;

  // Array
  const skills = ["React", "Next.js", "JavaScript"];

  // Object
  const student = {
    course: "Full Stack Development",
    city: "Bengaluru",
    experience: 2.8
  };

  // Function
  function handleClick() {
    alert("Button clicked from Parent Component!");
  }

  // Null
  const certificate = null;

  // JSX
  const heading = <h3>Welcome to Student Profile</h3>;

  return (
    <div style={{ padding: "30px" }}>
      <h1>Parent Component (Props between components Example)</h1>

      <Student
        name={name}
        age={age}
        isActive={isActive}
        skills={skills}
        student={student}
        handleClick={handleClick}
        certificate={certificate}
        heading={heading}
        salary={35000}
        address="Bengaluru"
      />
    </div>
  );
}

