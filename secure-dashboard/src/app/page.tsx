import { getServerSession } from "next-auth";
import Link from "next/link";
import { authOptions } from "./api/auth/[...nextauth]/route";

export default async function HomePage() {
  const session = await getServerSession(authOptions);

  return (
    <div style={{ fontFamily: 'sans-serif', textAlign: 'center', paddingTop: '5rem' }}>
      <h1>The Elite Standard: Stable Auth</h1>
      <div style={{ marginTop: '2rem' }}>
        {session ? (
          <Link href="/dashboard" style={{ fontSize: '1.2rem', color: '#0070f3' }}>
            Go to Dashboard
          </Link>
        ) : (
          <Link href="/api/auth/signin" style={{ fontSize: '1.2rem', color: '#0070f3' }}>
            Sign In
          </Link>
        )}
      </div>
    </div>
  );
}
