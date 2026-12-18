
"use server";

export async function registerStudent(prevState, formData) {

  const name = formData.get("name");
  const course = formData.get("course");

  // Server-side validation
  if (!name || !course) {
    return {
      message: "Please fill all fields"
    };
  }

  // In a real application, save to the database here.
  // Example:
  // await db.student.create({
  //   data: { name, course }
  // });

  console.log("Student received on server:", name, course);

  return {
    message: `Student ${name} registered successfully!`
  };
}
