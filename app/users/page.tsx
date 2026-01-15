// app/users/page.tsx
import UserList from '../components/UserList';

//Intentional delay for testing loading state 
// function sleep(ms: number) {
//   return new Promise((resolve) => setTimeout(resolve, ms));
// }

export default async function Home() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  if (!res.ok) {
  throw new Error('Failed to fetch data');
  }
  const users = await res.json();
  
  //await sleep(2000);

  return (
    <main style={{ padding: '20px' }}>
      <h1>Manage Users </h1>
      <UserList initialUsers={users} />
    </main>
  );
}