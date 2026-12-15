// // export default async function ProductsPage({ params }) {
// //   const { slugs } = await params;

// //   return (
// //     <div style={{ padding: "30px" }}>
// //       <h1>Product Categories</h1>

// //       <h3>Category Path:</h3>

// //       {slugs.map((item, index) => (
// //         <p key={index}>
// //           {index + 1}. {item}
// //         </p>
// //       ))}

// //       <hr />

// //       <h3>Selected Product Category:</h3>
// //       <h2>{slugs[slugs.length - 1]}</h2>
// //     </div>
// //   );
// // }

// const products = [
//   {
//     id: 1,
//     name: "Samsung Galaxy S25",
//     brand: "Samsung",
//     category: ["electronics", "mobile", "samsung"],
//     price: 75000,
//   },
//   {
//     id: 2,
//     name: "Samsung Galaxy A56",
//     brand: "Samsung",
//     category: ["electronics", "mobile", "samsung"],
//     price: 38000,
//   },
//   {
//     id: 3,
//     name: "iPhone 17",
//     brand: "Apple",
//     category: ["electronics", "mobile", "apple"],
//     price: 85000,
//   },
//   {
//     id: 4,
//     name: "iPhone 17 Pro",
//     brand: "Apple",
//     category: ["electronics", "mobile", "apple"],
//     price: 120000,
//   },
//   {
//     id: 5,
//     name: "Dell Inspiron Laptop",
//     brand: "Dell",
//     category: ["electronics", "laptop", "dell"],
//     price: 65000,
//   },
//   {
//     id: 6,
//     name: "HP Pavilion Laptop",
//     brand: "HP",
//     category: ["electronics", "laptop", "hp"],
//     price: 58000,
//   },
//   {
//     id: 7,
//     name: "Sony Headphones",
//     brand: "Sony",
//     category: ["electronics", "accessories", "sony"],
//     price: 5000,
//   },
// ];

// export default async function ProductsPage({ params }) {

//   // Get URL segments
//   const { slug } = await params;

//   // Filter products based on URL segments
//   const filteredProducts = products.filter((product) =>
//     slug.every((segment, index) =>
//       product.category[index] === segment
//     )
//   );

//   return (
//     <div style={{ padding: "30px" }}>

//       <h1>My E-commerce Store</h1>

//       <h2>Selected Category</h2>

//       <p>{slug.join(" / ")}</p>

//       <h2>Available Products</h2>

//       {filteredProducts.length > 0 ? (
//         filteredProducts.map((product) => (
//           <div
//             key={product.id}
//             style={{
//               border: "1px solid #ddd",
//               padding: "15px",
//               margin: "10px 0",
//               borderRadius: "8px"
//             }}
//           >
//             <h3>{product.name}</h3>
//             <p>Brand: {product.brand}</p>
//             <p>Price: ₹{product.price}</p>
//           </div>
//         ))
//       ) : (
//         <h3>No products found!</h3>
//       )}

//     </div>
//   );
// }


"use client";

import { useState, Suspense } from "react";
import Link from "next/link";

import {
  useRouter,
  usePathname,
  useSearchParams,
  useParams,
  useSelectedLayoutSegment,
  useSelectedLayoutSegments,
} from "next/navigation";

import { useLinkStatus } from "next/link";

// Product data
const products = [
  {
    id: 1,
    name: "Samsung Galaxy S25",
    brand: "Samsung",
    category: ["electronics", "mobile", "samsung"],
    price: 75000,
  },
  {
    id: 2,
    name: "Samsung Galaxy A56",
    brand: "Samsung",
    category: ["electronics", "mobile", "samsung"],
    price: 38000,
  },
  {
    id: 3,
    name: "iPhone 17",
    brand: "Apple",
    category: ["electronics", "mobile", "apple"],
    price: 85000,
  },
  {
    id: 4,
    name: "iPhone 17 Pro",
    brand: "Apple",
    category: ["electronics", "mobile", "apple"],
    price: 120000,
  },
  {
    id: 5,
    name: "Dell Inspiron Laptop",
    brand: "Dell",
    category: ["electronics", "laptop", "dell"],
    price: 65000,
  },
  {
    id: 6,
    name: "HP Pavilion Laptop",
    brand: "HP",
    category: ["electronics", "laptop", "hp"],
    price: 58000,
  },
  {
    id: 7,
    name: "Sony Headphones",
    brand: "Sony",
    category: ["electronics", "accessories", "sony"],
    price: 5000,
  },
];

// Separate component for search params
function SearchParamsDemo() {
  const searchParams = useSearchParams();

  const category = searchParams.get("category");
  const brand = searchParams.get("brand");

  return (
    <div>
      <p>Category: {category || "Not selected"}</p>
      <p>Brand: {brand || "Not selected"}</p>
    </div>
  );
}

// Link status component
function LinkStatusDemo() {
  const { pending } = useLinkStatus();

  return <span>{pending ? "Loading..." : ""}</span>;
}

export default function ProductsPage() {
  throw new Error("Something went wrong!");
  const router = useRouter();

  const pathname = usePathname();

  const params = useParams();

  const selectedSegment = useSelectedLayoutSegment();

  const selectedSegments = useSelectedLayoutSegments();

  // Catch-all route parameters
  const slug = params.slug || [];

  // Filter products based on URL segments
  const filteredProducts = products.filter((product) =>
    slug.every((segment, index) => product.category[index] === segment),
  );

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>My E-commerce Store</h1>

      <hr />

      {/* CATEGORY NAVIGATION */}
      <h2>Product Categories</h2>

      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
        <Link href="/products">All Products</Link>

        <Link href="/products/electronics">Electronics</Link>

        <Link href="/products/electronics/mobile">Mobile</Link>

        <Link href="/products/electronics/mobile/samsung">Samsung</Link>

        <Link href="/products/electronics/mobile/apple">Apple</Link>

        <Link href="/products/electronics/laptop">Laptops</Link>
      </div>

      <hr />

      {/* 1. useRouter */}
      <h2>1. useRouter()</h2>

      <button onClick={() => router.push("/products/electronics")}>
        Push Electronics
      </button>

      <button onClick={() => router.replace("/products")}>
        Replace with All Products
      </button>

      <button onClick={() => router.back()}>Back</button>

      <button onClick={() => router.forward()}>Forward</button>

      <button onClick={() => router.refresh()}>Refresh</button>

      <hr />

      {/* 2. usePathname */}
      <h2>2. usePathname()</h2>

      <p>Current URL: {pathname}</p>

      <hr />

      {/* 3. useSearchParams */}
      <h2>3. useSearchParams()</h2>

      <Link href="/products?category=mobile&brand=samsung">
        Apply Samsung Query Filter
      </Link>

      <Suspense fallback={<p>Loading filters...</p>}>
        <SearchParamsDemo />
      </Suspense>

      <hr />

      {/* 4. useParams */}
      <h2>4. useParams()</h2>

      <p>Slug: {JSON.stringify(slug)}</p>

      <hr />

      {/* 5. useSelectedLayoutSegment */}
      <h2>5. useSelectedLayoutSegment()</h2>

      <p>Selected Segment: {selectedSegment || "None"}</p>

      <hr />

      {/* 6. useSelectedLayoutSegments */}
      <h2>6. useSelectedLayoutSegments()</h2>

      <p>Selected Segments: {JSON.stringify(selectedSegments)}</p>

      <hr />

      {/* 7. useLinkStatus */}
      <h2>7. useLinkStatus()</h2>

      <Link href="/products/electronics/laptop">
        View Laptops <LinkStatusDemo />
      </Link>

      <hr />

      {/* PRODUCT FILTERING */}
      <h2>Selected Category</h2>

      <p>{slug.length > 0 ? slug.join(" / ") : "All Products"}</p>

      <h2>Available Products</h2>

      {filteredProducts.length > 0 ? (
        filteredProducts.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              margin: "10px 0",
              borderRadius: "8px",
            }}
          >
            <h3>{product.name}</h3>

            <p>Brand: {product.brand}</p>

            <p>Price: ₹{product.price}</p>
          </div>
        ))
      ) : (
        <h3>No products found!</h3>
      )}
    </div>
  );
}
