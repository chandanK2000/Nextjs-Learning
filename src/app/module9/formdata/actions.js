"use server";

export async function registerStudent(formData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const course = formData.get("course");

  console.log("Name:", name);
  console.log("Email:", email);
  console.log("Course:", course);
}