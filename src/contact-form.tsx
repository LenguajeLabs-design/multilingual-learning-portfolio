import { useEffect, useRef, useState, type FormEvent } from "react";

// Paste the access key from web3forms.com here to have notes delivered straight to the inbox.
// The key is meant to be public: it can only send mail to the address it was created for.
// While it is empty, the form opens a filled-in email in the visitor's own mail app instead.
const accessKey = "";

type Status = "idle" | "sending" | "sent" | "drafted" | "failed";

export function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [draft, setDraft] = useState(`mailto:${email}`);
  const result = useRef<HTMLDivElement>(null);

  useEffect(() => { if (status === "sent") result.current?.focus(); }, [status]);

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const field = (name: string) => String(new FormData(form).get(name) ?? "").trim();
    const [name, from, organization, note] = [field("name"), field("email"), field("organization"), field("message")];
    const subject = `Website note from ${name}${organization ? `, ${organization}` : ""}`;
    const body = `${note}\n\n${[name, organization, from].filter(Boolean).join("\n")}`;
    const mail = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraft(mail);

    if (!accessKey) {
      window.location.href = mail;
      setStatus("drafted");
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: accessKey, subject, name, email: from, organization, message: note, botcheck: field("botcheck") }),
        signal: AbortSignal.timeout(20000),
      });
      const answer = await response.json();
      if (!response.ok || !answer.success) throw new Error("not sent");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") return <div className="contact-sent" ref={result} tabIndex={-1} role="status">
    <h3>Thank you. Your note is on its way.</h3>
    <p>I’ll reply to the email address you gave.</p>
    <button className="text-link" type="button" onClick={() => setStatus("idle")}>Write another note</button>
  </div>;

  // Without JavaScript the browser falls back to the visitor's mail app, so details never end up in a web address.
  return <form className="contact-form" action={`mailto:${email}`} method="post" encType="text/plain" onSubmit={send}>
    <label>Name<input name="name" type="text" autoComplete="name" maxLength={100} required /></label>
    <label>Email<input name="email" type="email" autoComplete="email" maxLength={200} required /></label>
    <label className="contact-wide"><span>Organization <small>(optional)</small></span><input name="organization" type="text" autoComplete="organization" maxLength={150} /></label>
    <label className="contact-wide">What would you like to talk about?<textarea name="message" rows={5} maxLength={1500} required /></label>
    <input className="contact-trap" name="botcheck" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
    <div className="contact-wide contact-send">
      <button className="button contact-button" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : accessKey ? "Send note" : "Continue in email"}</button>
      <p>{accessKey ? "Delivered to my inbox by Web3Forms." : "Opens your email app with this note filled in, ready to send."}</p>
    </div>
    <p className="contact-wide contact-status" role="status">
      {status === "drafted" && <>Your email app should be open with the note. If it isn’t, <a href={draft}>try again</a> or write to {email}.</>}
      {status === "failed" && <>That didn’t send, and your note is still here. Try again, or <a href={draft}>send it from your own email</a>.</>}
    </p>
  </form>;
}
