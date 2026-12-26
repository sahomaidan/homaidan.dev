"use client";

import { useState } from "react";
import { links } from "@/lib/content";
import Heading from "./Heading";

// Set NEXT_PUBLIC_FORM_ENDPOINT (a Formspree URL, for example) to have messages
// sent from the page. Without it, the visitor's own email app opens with the
// message filled in, and the page says that it still has to be sent.
const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

type Status = "idle" | "sending" | "sent" | "drafted" | "failed";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    if (!endpoint) {
      const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
      const body = encodeURIComponent(`${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`);
      window.location.href = `mailto:${links.email}?subject=${subject}&body=${body}`;
      setStatus("drafted");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(endpoint, { method: "POST", headers: { Accept: "application/json" }, body: data });
      setStatus(res.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="form-sent">
        <Heading title="Thank you" accent="for writing" size="medium" />
        <p className="lead">Your message has been sent. I’ll reply to your email as soon as I can.</p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={submit}>
      <div>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" autoComplete="name" required />
      </div>
      <div>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required />
      </div>
      <div>
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={6} required />
      </div>
      <button type="submit" className="button button-fill" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      {status === "drafted" && (
        <p role="status">
          Your message is ready in your email app. Press send there to finish. If nothing opened, write to me at {links.email}.
        </p>
      )}
      {status === "failed" && <p role="alert">Your message was not sent. Try again, or write to me at {links.email}.</p>}
    </form>
  );
}
