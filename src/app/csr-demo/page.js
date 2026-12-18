import ProductSearch from "./ProductSearch";

export default function CSRDemoPage() {
  return (
    <div style={{ padding: "30px" }}>
      <h1>Client-Side Rendering Demo</h1>

      <p>Search products using client-side interaction.</p>

      <ProductSearch />
    </div>
  );
}