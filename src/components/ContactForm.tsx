"use client";
import { useRef, useState, type FormEvent } from "react";
import { Arrow } from "./ui/Elements";

export default function ContactForm() {
  const [status, setStatus] = useState<
    "editing" | "sending" | "sent" | "error"
  >("editing");
  const [error, setError] = useState("");
  const receipt = useRef<HTMLDivElement>(null);
  const requestId = useRef("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (status === "sending" || !form.reportValidity()) return;
    const fields = Object.fromEntries(new FormData(form));
    if (!String(fields.name).trim() || !String(fields.message).trim()) {
      setError("Enter your name and a message.");
      setStatus("error");
      return;
    }
    if (!requestId.current) requestId.current = crypto.randomUUID();
    setStatus("sending");
    try {
      const endpoint =
        process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "/api/contact";
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ ...fields, id: requestId.current }),
        signal: AbortSignal.timeout(15000),
      });
      const data = await response.json();
      if (!response.ok || data?.ok !== true) {
        setError(
          response.status === 429
            ? "Too many messages. Please try again in a few minutes."
            : "Your message couldn’t be saved. Please try again or reach out on LinkedIn.",
        );
        setStatus("error");
        return;
      }
      form.reset();
      requestId.current = "";
      setStatus("sent");
      requestAnimationFrame(() => receipt.current?.focus());
    } catch {
      setError(
        "I couldn’t confirm delivery. Your draft is still here. Please retry or use LinkedIn.",
      );
      setStatus("error");
    }
  }
  if (status === "sent")
    return (
      <div
        className="message-received"
        role="status"
        tabIndex={-1}
        ref={receipt}
      >
        <span className="small">Message received</span>
        <h3>Thanks for reaching out.</h3>
        <button className="textlink" onClick={() => setStatus("editing")}>
          Write another message
        </button>
      </div>
    );
  return (
    <form
      aria-label="Contact Tanmay"
      method="post"
      action="/api/contact"
      className="contact-form"
      onSubmit={submit}
      onInput={() => {
        requestId.current = "";
        if (status === "error") setStatus("editing");
      }}
    >
      <div className="field-pair">
        <label>
          Your name
          <input
            name="name"
            autoComplete="name"
            required
            maxLength={90}
            placeholder="Name"
            readOnly={status === "sending"}
          />
        </label>
        <label>
          Email address
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            placeholder="you@example.com"
            readOnly={status === "sending"}
          />
        </label>
      </div>
      <label>
        Message
        <textarea
          name="message"
          rows={4}
          required
          maxLength={3000}
          placeholder="What would you like to work on?"
          readOnly={status === "sending"}
        />
      </label>
      <label className="trap" aria-hidden="true">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <button className="action" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}{" "}
        <Arrow direction="right" />
      </button>
      {status === "error" && <p role="alert">{error}</p>}
    </form>
  );
}
