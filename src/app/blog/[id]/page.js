export default async function BlogDetails({ params }) {
  const { id } = await params;

  return (
    <div>
      <h1>Blog Details Page</h1>
      <h2>Blog ID: {id}</h2>
    </div>
  );
}