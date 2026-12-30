"use server";

export async function registerStudent(formData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const age = Number(formData.get("age"));

  // Server-side validation
  if (!name || !email || age < 18) {
    console.log("Invalid Student Data");
    return;
  }

  console.log("Student Registered Successfully");
  console.log("Name:", name);
  console.log("Email:", email);
  console.log("Age:", age);
}