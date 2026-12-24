export default async function CachingDemo() {

  const response = await fetch(
    "https://jsonplaceholder.typicode.com/users",
    {
      cache: "force-cache",
    }
  );

  const users = await response.json();

  return (
    <div>
      <h1>Users List</h1>

      {users.map((user) => (
        <div key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
}