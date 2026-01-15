// app/users/loading.tsx
export default function Loading() {
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h2 style={{ color: '#666' }}>Load Users List...</h2>
      <div className="spinner"></div> 
    </div>
  );
}