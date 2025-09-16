"use client";

import { signOut } from "next-auth/react";
import { User } from "next-auth";
import Image from "next/image";

type userData = {
     name: string;
  email: string;
  image: string;
}

export default function DashboardClient({ user }: { user: userData }) {
  return (
    <div style={{ fontFamily: 'sans-serif', padding: '2rem' }}>
      <h1>Elite Dashboard (Stable)</h1>
      <p>Welcome, <strong>{user?.name || "User"}</strong>!</p>
      <p>Email: {user?.email}</p>
      {user?.image && (
        <Image
          src={user.image}
          alt="User avatar"
          style={{ borderRadius: '50%', width: '72px', height: '72px' }}
        />
      )}
      <div style={{ marginTop: '2rem' }}>
        <button 
          onClick={() => signOut({ callbackUrl: '/' })}
          style={{
            padding: '10px 20px',
            borderRadius: '5px',
            border: '1px solid #ccc',
            cursor: 'pointer',
            fontSize: '16px',
            backgroundColor: '#f44336', 
            color: 'white'
          }}
        >
          Sign Out
        </button>
      </div>
    </div>
  );
}
