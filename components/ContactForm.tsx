"use client";
import { useState } from 'react';
import { usePoints } from './PointsProvider';

export function ContactForm() {
  const [status, setStatus] = useState<'idle'|'submitting'|'success'|'error'>('idle');
  const { addPoints } = usePoints();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus('submitting');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
      addPoints(30, 'Contact form submitted');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 max-w-xl" aria-describedby="contact-help">
      <p id="contact-help" className="text-sm text-white/70">All fields are required.</p>
      <div>
        <label className="block text-sm mb-1" htmlFor="name">Name</label>
        <input required id="name" name="name" type="text" className="w-full px-3 py-2 rounded-md bg-white/10 border border-white/20" />
      </div>
      <div>
        <label className="block text-sm mb-1" htmlFor="email">Email</label>
        <input required id="email" name="email" type="email" className="w-full px-3 py-2 rounded-md bg-white/10 border border-white/20" />
      </div>
      <div>
        <label className="block text-sm mb-1" htmlFor="message">Message</label>
        <textarea required id="message" name="message" rows={5} className="w-full px-3 py-2 rounded-md bg-white/10 border border-white/20" />
      </div>
      <button disabled={status==='submitting'} className="rounded-lg bg-primary text-black font-semibold px-5 py-2 disabled:opacity-60">{status==='submitting' ? 'Sending...' : 'Send Message'}</button>
      {status==='success' && <p role="status" className="text-emerald-400">Thanks! I will get back to you soon.</p>}
      {status==='error' && <p role="status" className="text-red-400">Something went wrong. Please try again.</p>}
    </form>
  );
}
