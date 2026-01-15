"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div style={{ padding: '20px', textAlign: 'center', color: 'red' }}>
      <h2>Oops! Something went wrong.</h2>
      <p>We were unable to load the users.</p>
      <button
        onClick={() => reset()} 
        style={{ padding: '10px 20px', cursor: 'pointer', marginTop: '10px' }}
      >
        Try again
      </button>
    </div>
  );
}