"use server";

export async function registerStudent(prevState, formData) {
  const name = formData.get("name")?.trim();
  const email = formData.get("email")?.trim();
  const age = Number(formData.get("age"));

  // Server-side validation
  if (!name || !email || !age || age < 18) {
    return {
      success: false,
      message: "Invalid student details. Age must be 18 or above.",
    };
  }

  return {
    success: true,
    message: `Student ${name} registered successfully!`,
  };
}