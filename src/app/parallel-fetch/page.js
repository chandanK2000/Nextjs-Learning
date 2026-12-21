
async function ParallelFetchPage() {

  const [usersResponse, postsResponse, todosResponse] =
    await Promise.all([
      fetch("https://jsonplaceholder.typicode.com/users"),
      fetch("https://jsonplaceholder.typicode.com/posts"),
      fetch("https://jsonplaceholder.typicode.com/todos"),
    ]);

  const [users, posts, todos] = await Promise.all([
    usersResponse.json(),
    postsResponse.json(),
    todosResponse.json(),
  ]);

  return (
    <div>
      <h1>Parallel Data Fetching</h1>

      <h2>Users: {users.length}</h2>
      <h2>Posts: {posts.length}</h2>
      <h2>Todos: {todos.length}</h2>
    </div>
  );
}

export default ParallelFetchPage;
