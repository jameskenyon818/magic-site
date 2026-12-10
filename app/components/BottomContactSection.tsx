'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type FormEvent } from 'react';

type Question = {
  name: string;
  label: string;
  type: 'select' | 'date' | 'text' | 'email' | 'tel' | 'textarea';
  placeholder?: string;
  options?: string[];
  autoComplete?: string;
  required?: boolean;
};

const questions: Question[] = [
  {
    name: "eventType",
    label: "What kind of event are you planning?",
    type: "select",
    placeholder: "Select an event type",
    options: ["Trade Show","Corporate Function","Gala","Company Party","Private Dinner","Holiday Event","Awards Ceremony","Team-Building Event","VIP Client Event","Conference Afterparty","Private Party","Charity Event","Other"],
  },
  {
    name: "eventDate",
    label: "When is your event?",
    type: "date",
  },
  {
    name: "guestCount",
    label: "How many guests are you expecting?",
    type: "select",
    placeholder: "Select a guest count",
    options: ["1–25","26–50","51–100","100+"],
  },
  {
    name: "budgetRange",
    label: "What’s your entertainment budget?",
    type: "select",
    placeholder: "Select a budget range",
    options: ["$1,000 – $2,500","$2,500 – $5,000","$5,000 – $7,500","Over $7,500","Still deciding"],
  },
  {
    name: "name",
    label: "What’s your name?",
    type: "text",
    autoComplete: "name",
    required: true,
  },
  {
    name: "company",
    label: "What company or organization is hosting?",
    type: "text",
    autoComplete: "organization",
  },
  {
    name: "email",
    label: "What email should I reply to?",
    type: "email",
    autoComplete: "email",
    required: true,
  },
  {
    name: "phone",
    label: "What’s the best phone number to reach you?",
    type: "tel",
    autoComplete: "tel",
    required: true,
  },
  {
    name: "additionalDetails",
    label: "Anything else I should know about your event?",
    type: "textarea",
  },
];

const inputClass = 'w-full rounded-md border border-white/30 bg-neutral-900 px-3 py-3 text-white [color-scheme:dark] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';
const buttonClass = 'rounded-md bg-white px-5 py-3 font-semibold text-black hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white';

export default function BottomContactSection() {
  const [step, setStep] = useState(-1);
  const heading = useRef<HTMLHeadingElement>(null);
  const startButton = useRef<HTMLButtonElement>(null);
  const started = useRef(false);
  const isLastStep = step === questions.length - 1;

  useEffect(() => {
    if (step >= 0) heading.current?.focus();
    else if (started.current) startButton.current?.focus();
  }, [step]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    if (!isLastStep) {
      event.preventDefault();
      const field = form.elements.namedItem(questions[step]?.name);
      if (field && typeof (field as HTMLInputElement).reportValidity === 'function' && (field as HTMLInputElement).reportValidity()) {
        setStep(step + 1);
      }
      return;
    }

    const invalidStep = questions.findIndex(({ name }) => {
      const field = form.elements.namedItem(name);
      return field && typeof (field as HTMLInputElement).checkValidity === 'function' && !(field as HTMLInputElement).checkValidity();
    });
    if (invalidStep >= 0) {
      event.preventDefault();
      setStep(invalidStep);
    }
  }

  return (
    <section id="contact" className="relative isolate w-full overflow-hidden bg-black px-4 pb-12 pt-[max(40%,6rem)] sm:pb-20">
      <div className="absolute inset-x-0 top-0 aspect-[3/2]">
        <Image
          src="/images/IMG_5400.JPG"
          alt="James Kenyon performing card magic for a group of guests"
          fill
          className="object-cover object-top"
          sizes="100vw"
          priority
        />
      </div>
      <div className="relative mx-auto max-w-xl rounded-2xl border border-white/20 bg-neutral-950/95 p-6 text-white shadow-xl sm:p-10">
        <div hidden={step >= 0} className="text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Check availability for your event</h2>
          <p className="mt-3 text-neutral-300">Tell me a little about what you’re planning, and I’ll get back to you about your date.</p>
          <button
            ref={startButton}
            type="button"
            className={`mt-6 ${buttonClass}`}
            onClick={() => {
              started.current = true;
              setStep(0);
            }}
          >
            Start inquiry
          </button>
          <a href="tel:+17372354182" className="mt-5 block text-sm text-neutral-300 underline underline-offset-4">737-235-4182</a>
        </div>

        <form
          hidden={step < 0}
          action="https://formspree.io/f/xvgagbja"
          method="POST"
          noValidate
          onSubmit={handleSubmit}
        >
          <input type="hidden" name="_redirect" value="https://www.jameskenyonmagic.com/thank-you" />
          <input type="hidden" name="_next" value="https://www.jameskenyonmagic.com/thank-you" />

          <p className="mb-2 text-sm text-neutral-300">Question {step + 1} of {questions.length}</p>
          <progress
            aria-label="Inquiry progress"
            value={step + 1}
            max={questions.length}
            className="mb-6 h-1.5 w-full accent-white"
          />

          {questions.map((question, index) => {
            const id = `inquiry-${question.name}`;
            const field = {
              id,
              name: question.name,
              required: question.required,
              className: inputClass,
            };

            return (
              <div key={question.name} hidden={step !== index}>
                <h2 ref={step === index ? heading : null} tabIndex={-1} className="mb-4 text-2xl font-semibold sm:text-3xl">
                  <label htmlFor={id}>{question.label}</label>
                </h2>
                {!question.required && <p className="mb-2 text-sm text-neutral-300">Optional</p>}
                {question.type === 'select' ? (
                  <select {...field} defaultValue="">
                    <option value="">{question.placeholder}</option>
                    {question.options?.map(option => <option key={option} value={option}>{option}</option>)}
                  </select>
                ) : question.type === 'textarea' ? (
                  <textarea {...field} rows={4} />
                ) : (
                  <input {...field} type={question.type} autoComplete={question.autoComplete} />
                )}
              </div>
            );
          })}

          <div className="mt-6 flex items-center justify-between gap-4">
            <button
              type="button"
              className="rounded-md px-3 py-3 font-semibold text-neutral-200 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
              onClick={() => setStep(step - 1)}
            >
              Back
            </button>
            <button type="submit" className={buttonClass}>
              {isLastStep ? 'Send inquiry' : 'Continue'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
