"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/site";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    const subject = encodeURIComponent(`Contact Bell & Co — ${name || "Prospect"}`);
    const body = encodeURIComponent(
      `Nom : ${name}\nEmail : ${email}\n\n${message}`,
    );

    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-line bg-night-2/80 p-6 md:p-8"
    >
      <div className="grid gap-5">
        <label className="grid gap-2 text-sm">
          <span className="font-medium text-mist">Nom</span>
          <input
            name="name"
            required
            className="min-h-11 rounded-xl border border-line bg-night px-4 text-mist outline-none transition focus:border-signal"
            placeholder="Votre nom"
          />
        </label>
        <label className="grid gap-2 text-sm">
          <span className="font-medium text-mist">Email</span>
          <input
            name="email"
            type="email"
            required
            className="min-h-11 rounded-xl border border-line bg-night px-4 text-mist outline-none transition focus:border-signal"
            placeholder="vous@entreprise.com"
          />
        </label>
        <label className="grid gap-2 text-sm">
          <span className="font-medium text-mist">Message</span>
          <textarea
            name="message"
            required
            rows={5}
            className="rounded-xl border border-line bg-night px-4 py-3 text-mist outline-none transition focus:border-signal"
            placeholder="Parlez-nous de votre projet…"
          />
        </label>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-signal px-5 py-3 text-sm font-semibold text-white transition hover:bg-signal-soft sm:w-auto"
      >
        Envoyer le message
      </button>

      {sent ? (
        <p className="mt-4 text-sm text-signal-soft">
          Ouverture de votre client e-mail… Si rien ne s’ouvre, écrivez-nous à{" "}
          {site.email}.
        </p>
      ) : null}
    </form>
  );
}
