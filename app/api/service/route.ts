import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseServer } from '@/lib/supabaseServer';
import sgMail from '@sendgrid/mail';

export async function POST(req: NextRequest) {
  const supabase = getSupabaseServer();
  const form = await req.formData();

  const slug = String(form.get('slug') || '');
  const company = String(form.get('company') || '');
  const site_address = String(form.get('site_address') || '');
  const contact = String(form.get('contact') || '');
  const phone = String(form.get('phone') || '');
  const requested_at = String(form.get('requested_at') || '');
  const issue = String(form.get('issue') || '');

  const { data: eq } = await supabase.from('equipment').select('*').eq('slug', slug).single();
  if (!eq) return NextResponse.json({ error: 'Equipment not found' }, { status: 404 });

  await supabase.from('service_requests').insert({
    equipment_id: eq.id, company, site_address, contact, phone, requested_at, notes: issue
  });

  const toList = String(eq.notify_email || '').split(',').map(s => s.trim()).filter(Boolean);
  if (process.env.SENDGRID_API_KEY) {
    sgMail.setApiKey(process.env.SENDGRID_API_KEY);
    await sgMail.send({
      to: toList,
      from: process.env.SENDGRID_FROM || 'noreply@gerentals.com.au',
      subject: `[Service] ${eq.make} ${eq.model} — ${eq.fleet_no}`,
      html: `
        <h2>Service Request</h2>
        <p><b>Machine:</b> ${eq.make} ${eq.model} (${eq.fleet_no})</p>
        <p><b>Company:</b> ${company}</p>
        <p><b>Site:</b> ${site_address}</p>
        <p><b>Contact:</b> ${contact} (${phone})</p>
        <p><b>Preferred Date/Time:</b> ${requested_at || '—'}</p>
        <p><b>Issue:</b> ${issue}</p>
        <hr/>
        <p>Open unit: ${process.env.PUBLIC_BASE_URL}/unit/${eq.slug}</p>
      `
    });
  }

  const redirectTo = `${process.env.PUBLIC_BASE_URL || ''}/unit/${eq.slug}?sent=service`;
  return NextResponse.redirect(redirectTo, { status: 303 });
}
