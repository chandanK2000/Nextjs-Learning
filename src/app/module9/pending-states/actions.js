"use server";

export async function registerStudent(prevState, formData) {
  const name = formData.get("name");
  const email = formData.get("email");

  // Simulate server processing for 3 seconds
  await new Promise((resolve) => setTimeout(resolve, 3000));

  return {
    success: true,
    message: `${name} registered successfully!`,
  };
}