"use server";

export async function registerStudent(formData) {
  const name = formData.get("name");

  await new Promise((resolve) => setTimeout(resolve, 2000));

  console.log("Student Registered:", name);
}