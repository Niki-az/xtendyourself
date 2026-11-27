"use client";

import { useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="text-center">
        <p className="text-lg font-semibold text-teal-dark">Thank you! Your message has been sent.</p>
        <p className="mt-2 text-sm text-ink/70">Niki will reply within 24 hours.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="space-y-5"
    >
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-semibold text-teal-dark">
          Name (First and Last Names) *
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className="w-full rounded border border-ink/15 px-4 py-2 outline-none focus:border-teal-dark"
        />
      </div>
      <div>
        <label htmlFor="phone" className="mb-1 block text-sm font-semibold text-teal-dark">
          Phone Number *
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          className="w-full rounded border border-ink/15 px-4 py-2 outline-none focus:border-teal-dark"
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-semibold text-teal-dark">
          Message to Niki
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          className="w-full rounded border border-ink/15 px-4 py-2 outline-none focus:border-teal-dark"
        />
      </div>
      <button
        type="submit"
        className="rounded-sm bg-orange px-8 py-3 text-sm font-semibold tracking-wide text-white uppercase transition hover:bg-coral cursor-pointer"
      >
        Send
      </button>
    </form>
  );
}
