"use client";

import { notFound, useParams } from "next/navigation";

export default function BlogDetailsPage() {
  const params = useParams();
    const id = params.id;

    // Suppose only blog ID 101 exists
  if (id !== "101") {
    notFound();
  }


  return (
    <div style={{margin:'10px'}}>
      <h2>Blogs Details Page</h2>
      {/* <h3>Blogs ID: {params.id}</h3> */}
      <h3>Blogs ID: {id}</h3>
    </div>
  );
}
