"use server";

export async function registerStudent(prevState, formData) {
  const name = formData.get("name")?.trim();
  const email = formData.get("email")?.trim();
  const age = Number(formData.get("age"));

  // Server-side validation
  if (!name) {
    return {
      success: false,
      message: "Student name is required.",
    };
  }

  if (!email || !email.includes("@")) {
    return {
      success: false,
      message: "Please enter a valid email.",
    };
  }

  if (!age || age < 18) {
    return {
      success: false,
      message: "Student age must be 18 or above.",
    };
  }

  // Simulate server processing
  await new Promise((resolve) => setTimeout(resolve, 1500));

  return {
    success: true,
    message: `${name} registered successfully!`,
  };
}