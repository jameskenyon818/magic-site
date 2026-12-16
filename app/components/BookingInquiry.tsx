'use client';

import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { createContext, useCallback, useContext, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';

const steps = [
  { title: 'What type of event are you planning?', name: 'eventType', choices: ['Corporate Function', 'Trade Show', 'Company Party', 'Private Party', 'Gala', 'Private Dinner', 'Holiday Event', 'Awards Ceremony', 'Team-Building Event', 'VIP Client Event', 'Conference Afterparty', 'Charity Event', 'Other'] },
  { title: 'How many guests are you expecting?', name: 'guestCount', choices: ['Under 100', '100 to 500', '500 to 1,000', '1,000+'] },
  { title: 'When is your event?', name: 'eventDate' },
  { title: 'What time is your event?', name: 'eventTime', choices: ['Morning', 'Afternoon', 'Evening', 'Not sure yet'] },
  { title: 'Where is the event?', name: 'eventLocation' },
  { title: 'What’s your entertainment budget?', name: 'budgetRange', choices: ['$1,000 – $2,500', '$2,500 – $5,000', '$5,000 – $7,500', 'Over $7,500', 'Still deciding'] },
  { title: 'How can I reach you?', name: 'contact' },
  { title: 'Anything else I should know?', name: 'additionalDetails' },
];

const contactFields = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name', required: true },
  { name: 'company', label: 'Company (optional)', type: 'text', autoComplete: 'organization', required: false },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', required: true },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', required: true },
];

const fieldClass = 'w-full rounded-xl border border-white/30 bg-black px-4 py-3 text-base text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';
const primaryClass = 'rounded-full bg-white px-6 py-3 font-semibold text-black hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:opacity-50';
const outlineClass = 'rounded-full border border-white/35 bg-black px-4 py-2 text-sm font-medium text-white hover:bg-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-35';
const dateFormatter = new Intl.DateTimeFormat('en-US', { dateStyle: 'full' });
const monthFormatter = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' });

function dateKey(date: Date) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}

function EventCalendar({ dates, onChange }: { dates: string[]; onChange: (dates: string[]) => void }) {
  const [month, setMonth] = useState(() => new Date());
  const year = month.getFullYear();
  const monthNumber = month.getMonth();
  const today = dateKey(new Date());
  const first = new Date(year, monthNumber, 1);
  const length = new Date(year, monthNumber + 1, 0).getDate();
  const undecided = dates.includes('Date TBD');

  return (
    <div className="max-w-md">
      <p className="mb-4 text-neutral-200">Pick every date you’re considering.</p>
      <button type="button" className={outlineClass + ' mb-4 aria-pressed:bg-neutral-800 aria-pressed:ring-2 aria-pressed:ring-white'} aria-pressed={undecided} onClick={() => onChange(undecided ? [] : ['Date TBD'])}>
        Date TBD
      </button>
      <div className="rounded-2xl border border-white/20 bg-black p-3 sm:p-5">
        <div className="mb-3 flex items-center justify-between">
          <button type="button" aria-label="Previous month" className={outlineClass} disabled={dateKey(first).slice(0, 7) <= today.slice(0, 7)} onClick={() => setMonth(new Date(year, monthNumber - 1, 1))}>‹</button>
          <p aria-live="polite" className="font-semibold">{monthFormatter.format(first)}</p>
          <button type="button" aria-label="Next month" className={outlineClass} onClick={() => setMonth(new Date(year, monthNumber + 1, 1))}>›</button>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center">
          {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => <span key={day} className="py-1 text-xs text-neutral-300">{day}</span>)}
          {Array.from({ length: first.getDay() }, (_, index) => <span key={`blank-${index}`} />)}
          {Array.from({ length }, (_, index) => {
            const day = new Date(year, monthNumber, index + 1);
            const key = dateKey(day);
            const selected = dates.includes(key);
            return (
              <button
                key={key}
                type="button"
                aria-label={dateFormatter.format(day)}
                aria-pressed={selected}
                disabled={key < today}
                className="min-h-9 rounded-lg bg-black text-white hover:bg-neutral-900 focus-visible:outline-2 focus-visible:outline-white disabled:opacity-30 aria-pressed:bg-neutral-800 aria-pressed:ring-2 aria-pressed:ring-white"
                onClick={() => onChange(selected ? dates.filter(date => date !== key) : [...dates.filter(date => date !== 'Date TBD'), key].sort())}
              >
                {index + 1}
              </button>
            );
          })}
        </div>
      </div>
      {dates.length > 0 && <p className="mt-3 text-sm text-white" aria-live="polite">{undecided ? 'Date TBD' : dates.map(date => dateFormatter.format(new Date(date + 'T12:00'))).join(' · ')}</p>}
    </div>
  );
}

const InquiryContext = createContext<(city?: string) => void>(() => {});

export function ContactJames({ className, city, onClick, label = 'Start My Inquiry' }: { className?: string; city?: string; onClick?: () => void; label?: string }) {
  const openInquiry = useContext(InquiryContext);
  const pathname = usePathname();
  if (pathname === '/') {
    return (
      <a href="#contact" className={className ? `${className} bg-white! text-black! hover:bg-neutral-200!` : primaryClass} onClick={onClick}>
        {label}
      </a>
    );
  }
  return (
    <button type="button" className={className ? `${className} bg-white! text-black! hover:bg-neutral-200!` : primaryClass} onClick={() => {
      onClick?.();
      openInquiry(city);
    }}>
      {label}
    </button>
  );
}

export function OpenInquiryOnArrival() {
  const openInquiry = useContext(InquiryContext);
  useEffect(() => openInquiry(), [openInquiry]);
  return null;
}

export default function BookingInquiryProvider({ children }: { children: ReactNode }) {
  const [step, setStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState('');
  const submissionInFlight = useRef(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [dates, setDates] = useState<string[]>([]);
  const [source, setSource] = useState({ city: '', page: '', landing: '', referrer: '' });
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const landing = useRef('');
  const current = steps[step];
  const isLastStep = step === steps.length - 1;

  useEffect(() => {
    landing.current ||= window.location.href;
  }, []);

  const openInquiry = useCallback((city = '') => {
    const modal = dialog.current;
    if (!modal || modal.open) return;

    const page = window.location.href;
    const referrer = document.referrer;
    setSource({
      city,
      page,
      landing: landing.current || page,
      referrer: referrer.startsWith(window.location.origin + '/') && referrer !== page ? referrer : '',
    });
    modal.showModal();
    heading.current?.focus();
  }, []);

  useEffect(() => {
    if (dialog.current?.open) {
      dialog.current.scrollTop = 0;
      heading.current?.focus({ preventScroll: true });
    }
  }, [step]);

  function answer(name: string, value: string) {
    setAnswers(previous => ({ ...previous, [name]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submissionInFlight.current) return;

    if (!isLastStep) {
      setStep(step + 1);
      return;
    }

    const form = event.currentTarget;
    submissionInFlight.current = true;
    setIsSubmitting(true);
    setSubmissionError('');

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error('Formspree rejected the inquiry');
    } catch {
      submissionInFlight.current = false;
      setIsSubmitting(false);
      setSubmissionError('Your inquiry couldn’t be sent. Please try again or call 737-235-4182.');
      return;
    }

    let navigated = false;
    function finish() {
      if (navigated) return;
      navigated = true;
      window.location.assign('/thank-you');
    }

    window.setTimeout(finish, 1200);
    const tagWindow = window as Window & { dataLayer?: Array<Record<string, unknown>> };
    (tagWindow.dataLayer ??= []).push({
      event: 'inquiry_submitted',
      eventCallback: finish,
      eventTimeout: 1000,
    });
  }

  return (
    <InquiryContext.Provider value={openInquiry}>
      {children}
      <dialog
        ref={dialog}
        aria-labelledby="inquiry-question"
        className="fixed inset-0 z-50 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-black p-0 text-white backdrop:bg-black"
      >
        <form action="https://formspree.io/f/xvgagbja" method="POST" onSubmit={handleSubmit} className="relative z-10 flex min-h-dvh flex-col">
          {source.city && <input type="hidden" name="city" value={source.city} />}
          <input type="hidden" name="Source Page" value={source.page} />
          <input type="hidden" name="Landing Page" value={source.landing} />
          {source.referrer && <input type="hidden" name="Referrer Page" value={source.referrer} />}
          <input type="hidden" name="eventDate" value={dates.join(', ')} />
          {Object.entries(answers).filter(([name]) => name !== current.name && (current.name !== 'contact' || !contactFields.some(field => field.name === name))).map(([name, value]) => (
            <input key={name} type="hidden" name={name} value={value} />
          ))}

          <header className="flex items-center gap-4 border-b border-white/15 px-5 py-4 sm:gap-8 sm:px-10 sm:py-6">
            <span className="shrink-0 text-sm font-semibold sm:text-base">James Kenyon</span>
            <div
              role="progressbar"
              aria-label="Inquiry progress"
              aria-valuemin={0}
              aria-valuemax={steps.length}
              aria-valuenow={step + 1}
              className="h-1 min-w-0 flex-1 overflow-hidden rounded-full bg-neutral-700"
            >
              <div aria-hidden="true" className="h-full bg-white" style={{ width: `${((step + 1) / steps.length) * 100}%` }} />
            </div>
            <button type="button" aria-label="Close inquiry" className={outlineClass} onClick={() => dialog.current?.close()}>Close</button>
          </header>

          <motion.div
            key={step}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-5 py-8 motion-reduce:!transform-none motion-reduce:!opacity-100 sm:px-10 sm:py-12"
          >
            <p className="mb-3 text-sm font-medium text-white">Question {step + 1} of {steps.length}</p>
            <h2 id="inquiry-question" ref={heading} tabIndex={-1} className="mb-6 text-3xl font-semibold tracking-tight sm:text-5xl">{current.title}</h2>
            {current.name === 'eventTime' && <p className="mb-4 text-white">An estimate is perfectly fine.</p>}
            {current.choices && (
              <div className="grid gap-2 sm:grid-cols-2">
                {current.choices.map(choice => (
                  <button key={choice} type="button" aria-pressed={answers[current.name] === choice}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/35 bg-black px-4 py-3 text-left font-medium text-white hover:bg-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white aria-pressed:border-white aria-pressed:bg-neutral-800"
                    onClick={() => {
                      answer(current.name, choice);
                      setStep(step + 1);
                    }}>
                    {choice}<span aria-hidden="true" className="text-white">→</span>
                  </button>
                ))}
              </div>
            )}
            {current.name === 'eventDate' && <EventCalendar dates={dates} onChange={setDates} />}
            {current.name === 'eventLocation' && (
              <input aria-labelledby="inquiry-question" className={fieldClass} name="eventLocation" value={answers.eventLocation ?? ''} onChange={event => answer('eventLocation', event.target.value)} placeholder="City and venue, if you know them" />
            )}
            {current.name === 'contact' && (
              <div className="grid gap-4 sm:grid-cols-2">
                {contactFields.map(field => (
                  <label className="grid gap-2 text-sm" key={field.name}>
                    {field.label}
                    <input className={fieldClass} name={field.name} type={field.type} autoComplete={field.autoComplete} required={field.required} value={answers[field.name] ?? ''} onChange={event => answer(field.name, event.target.value)} />
                  </label>
                ))}
              </div>
            )}
            {current.name === 'additionalDetails' && (
              <textarea aria-labelledby="inquiry-question" className={fieldClass} name="additionalDetails" rows={4} value={answers.additionalDetails ?? ''} onChange={event => answer('additionalDetails', event.target.value)} placeholder="Tell me a little about what you have in mind (optional)" />
            )}
          </motion.div>
          {submissionError && <p role="alert" className="mx-auto mb-4 w-full max-w-4xl px-5 text-white sm:px-10">{submissionError}</p>}
          <footer className="mx-auto flex w-full max-w-4xl items-center justify-between gap-4 px-5 pb-6 sm:px-10 sm:pb-10">
            <button type="button" disabled={isSubmitting} className={outlineClass} onClick={() => step === 0 ? dialog.current?.close() : setStep(step - 1)}>Back</button>
            <button type="submit" disabled={isSubmitting} className={outlineClass + ' px-6 py-3'}>
              {isSubmitting ? 'Sending…' : isLastStep ? 'Send inquiry' : current.choices ? (answers[current.name] ? 'Continue' : 'Skip') : 'Continue'}
            </button>
          </footer>
        </form>
      </dialog>
    </InquiryContext.Provider>
  );
}
