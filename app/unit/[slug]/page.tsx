import { getSupabaseServer } from '@/lib/supabaseServer';
import Link from 'next/link';

export default async function UnitPage({ params }: { params: { slug: string } }) {
  const supabase = getSupabaseServer();
  const { data: eq } = await supabase.from('equipment').select('*').eq('slug', params.slug).single();
  if (!eq) return <main className="container"><div className="card"><h1>Not found</h1></div></main>;

  return (
    <main className="container">
      <div className="card">
        <img className="responsive" src={eq.photo_url || '/placeholder.jpg'} alt="" />
        <h1 style={{marginTop:8}}>{eq.make} {eq.model} — {eq.fleet_no}</h1>
        <p>Working height: {eq.working_height_m ?? '-'} m • Capacity: {eq.capacity_kg ?? '-'} kg • Width: {eq.width_m ?? '-'} m • {eq.power ?? ''}</p>
        <div className="grid" style={{marginTop:12}}>
          {eq.manual_url && <a className="btn" href={eq.manual_url} target="_blank">📘 Operating Instructions</a>}
          <a className="btn" href="tel:+61439455348">📞 Call Support — 0439 455 348</a>
        </div>
      </div>

      <div className="grid" style={{marginTop:18}}>
        <form action="/api/offhire" method="POST" className="card">
          <h2>✅ Off-Hire Request</h2>
          <input type="hidden" name="slug" value={eq.slug} />
          <label>Company</label><input name="company" required />
          <label>Site address</label><input name="site_address" required />
          <label>Contact</label><input name="contact" required />
          <label>Phone</label><input name="phone" required />
          <label>Requested off-hire date/time</label><input type="datetime-local" name="requested_at" required />
          <label>Notes</label><textarea name="notes" rows={4}></textarea>
          <button style={{marginTop:12}}>Send Off-Hire</button>
        </form>

        <form action="/api/service" method="POST" className="card">
          <h2>🛠️ Service Request</h2>
          <input type="hidden" name="slug" value={eq.slug} />
          <label>Company</label><input name="company" required />
          <label>Site address</label><input name="site_address" required />
          <label>Contact</label><input name="contact" required />
          <label>Phone</label><input name="phone" required />
          <label>Issue</label><textarea name="issue" rows={4} required></textarea>
          <label>Preferred date/time (optional)</label><input type="datetime-local" name="requested_at" />
          <button style={{marginTop:12}}>Send Service Request</button>
        </form>
      </div>

      <p style={{marginTop:16}}><Link className="btn" href="/">← Back</Link></p>
    </main>
  );
}
