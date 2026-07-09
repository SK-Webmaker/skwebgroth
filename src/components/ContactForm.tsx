import { useState } from "react";
import type { FormEvent } from "react";

const businessTypes = [
  "Hair salon",
  "Beauty business",
  "Trades / mobile service",
  "Food & hospitality",
  "Other local business",
];

const inputClasses =
  "w-full rounded-xl border border-line bg-panel px-4 py-3 text-cream placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // TODO: connect to Resend/Supabase (same pattern as the Hair by Sha
    // lead-capture popup: store the enquiry in Supabase, notify via Resend).
    const data = Object.fromEntries(new FormData(event.currentTarget));
    console.log("Contact form submission (not yet wired up):", data);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-accent/40 bg-panel p-10 text-center">
        <p className="font-display text-2xl font-bold">Got it. 👌</p>
        <p className="mt-3 text-muted">
          Thanks for reaching out — I'll get back to you within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-semibold">
            Name
          </label>
          <input
            id="name"
            name="name"
            required
            placeholder="Your name"
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor="business" className="mb-2 block text-sm font-semibold">
            Business name
          </label>
          <input
            id="business"
            name="business"
            placeholder="e.g. Hair by Sha"
            className={inputClasses}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact" className="mb-2 block text-sm font-semibold">
            Phone or email
          </label>
          <input
            id="contact"
            name="contact"
            required
            placeholder="Best way to reach you"
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor="type" className="mb-2 block text-sm font-semibold">
            What kind of business?
          </label>
          <select id="type" name="type" className={inputClasses} defaultValue="">
            <option value="" disabled>
              Pick one
            </option>
            {businessTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-semibold">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Tell me about your business and what you need — or just ask for the free mockup."
          className={inputClasses}
        />
      </div>

      <button
        type="submit"
        className="mt-2 rounded-full bg-accent px-8 py-4 font-semibold text-ink transition-all duration-200 hover:scale-105 hover:bg-accent-soft sm:self-start"
      >
        Send it
      </button>
    </form>
  );
}
