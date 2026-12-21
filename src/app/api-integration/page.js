
async function getUsers() {
  const response = await fetch(
    "http://localhost:5000/api/users"
  );

  const users = await response.json();

  return users;
}

async function ApiIntegrationPage() {
  const users = await getUsers();

  return (
    <div>
      <h1>API Integration</h1>

      {users.map((user) => (
        <div key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
}

export default ApiIntegrationPage;
