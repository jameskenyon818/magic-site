'use client';

import { useRef, useState, type FormEvent, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { recordBookingLead } from '@/lib/google-ads';

type Props = { action: string; className: string; children: ReactNode };

export default function BookingInquiryForm({ action, className, children }: Props) {
  const router = useRouter();
  const submitting = useRef(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'error' | 'sent'>('idle');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;

    const data = new FormData(event.currentTarget);
    data.delete('_next');
    data.delete('_redirect');
    submitting.current = true;
    setStatus('sending');

    try {
      const response = await fetch(action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });
      if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) {
        throw new Error('Formspree did not confirm the booking inquiry');
      }
    } catch {
      submitting.current = false;
      setStatus('error');
      return;
    }

    setStatus('sent');
    recordBookingLead();
    router.push('/thank-you');
  }

  return (
    <form action={action} method="POST" className={className} onSubmit={submit} aria-busy={status === 'sending'}>
      {children}
      {status === 'sending' && <p className="md:col-span-2" role="status">Sending your inquiry…</p>}
      {status === 'error' && <p className="md:col-span-2" role="alert">Your inquiry could not be sent. Please try again.</p>}
    </form>
  );
}
