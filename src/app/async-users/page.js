async function AsyncUsersPage() {
  console.log("Page execution started");

  const response = await fetch("https://jsonplaceholder.typicode.com/users");

  console.log("API response received");

  const users=await response.json();

  console.log(users);

  console.log("Users data converted to JSON");

   return (
    <div>
      <h1>Async Server Component</h1>

      {users.map((user) => (
        <div key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
}

export default AsyncUsersPage;
