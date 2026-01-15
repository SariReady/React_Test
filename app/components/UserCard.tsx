
// components/UserCard.tsx

interface UserCardProps {
  user: {
    name: string;
    email: string;
  };
}


export default function UserCard({ user }: UserCardProps) {
  return (
    <div style={{ 
      border: '1px solid #ccc', 
      padding: '10px', 
      margin: '10px 0', 
      borderRadius: '8px' 
    }}>
      <h3>{user.name}</h3>
      <p>{user.email}</p>
    </div>
  );
}