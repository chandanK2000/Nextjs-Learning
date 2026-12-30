
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();

    const { name, email, age, course } = body;

    const errors = {};

    // Name validation
    if (typeof name !== "string" || !name.trim()) {
      errors.name = "Student name is required";
    } else if (name.trim().length < 3) {
      errors.name = "Name must contain at least 3 characters";
    }

    // Email validation
    if (typeof email !== "string" || !email.trim()) {
      errors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      errors.email = "Enter a valid email";
    }

    // Age validation
    if (
      age === "" ||
      age === null ||
      age === undefined ||
      !Number.isInteger(Number(age))
    ) {
      errors.age = "Enter a valid age";
    } else if (Number(age) < 18 || Number(age) > 100) {
      errors.age = "Age must be between 18 and 100";
    }

    // Course validation
    const validCourses = ["React", "Next.js", "Node.js"];

    if (
      typeof course !== "string" ||
      !validCourses.includes(course)
    ) {
      errors.course = "Please select a valid course";
    }

    // If validation fails
    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          success: false,
          errors,
        },
        { status: 400 }
      );
    }

    // Data is valid
    return NextResponse.json(
      {
        success: true,
        message: "Student data validated successfully!",
        student: {
          name: name.trim(),
          email: email.trim(),
          age: Number(age),
          course,
        },
      },
      { status: 200 }
    );

  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid request data",
      },
      { status: 400 }
    );
  }
}
