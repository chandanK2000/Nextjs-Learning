export const revalidate = 60;

export default async function ISRDemoPage() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts",
    {
      next: { revalidate: 60 },
    }
  );

  const posts = await response.json();

  return (
    <div style={{ padding: "30px" }}>
      <h1>ISR Demo</h1>

      <p>Posts are fetched and cached.</p>

      {posts.slice(0, 5).map((post) => (
        <div key={post.id}>
          <h2>{post.title}</h2>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
}