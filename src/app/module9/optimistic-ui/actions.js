"use server";

export async function saveLike() {
  // Simulate server processing
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // Simulate successful server response
  return {
    success: true,
    message: "Like saved successfully!",
  };
}