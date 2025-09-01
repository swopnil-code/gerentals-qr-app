import Link from 'next/link';
export default function Home() {
  return (
    <main className="container">
      <div className="card">
        <h1>GE Rentals — QR Starter</h1>
        <p>After seeding Supabase, open:</p>
        <pre>/unit/haulotte-1930e-unit-12</pre>
        <div className="grid" style={{marginTop:16}}>
          <Link className="btn" href="/unit/haulotte-1930e-unit-12">Go to Unit #12 demo</Link>
        </div>
      </div>
    </main>
  );
}
