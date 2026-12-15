export default async function DocsPage({ params }) {
  const { slug } = await params;

  return (
    <div style={{margin:'10px'}}>
      <h2>Catch-all Routes</h2>

      <h3>URL Segments:</h3>

      {slug.map((item, index) => (
        <p key={index}>
          {index + 1}. {item}
        </p>
      ))}
    </div>
  );
}