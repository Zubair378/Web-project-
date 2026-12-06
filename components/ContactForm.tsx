"use client";

import { useState } from "react";
import { submitEnquiry } from "@/app/actions/contact";
import { Mail, MapPin, Phone } from "lucide-react";
import { SectionCard } from "@/components/SectionCard";

export interface ContactFormProps {
  studioEmail?: string;
}

export function ContactForm({
  studioEmail = "zubairtari237@gmail.com",
}: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Swiss Venue Consultation");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sentTo, setSentTo] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < 2) {
      setSentTo("");
      setError("Please enter your name (at least 2 characters).");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(cleanEmail)) {
      setSentTo("");
      setError("Please enter a valid email address.");
      return;
    }

    if (cleanMessage.length < 10) {
      setSentTo("");
      setError("Please enter a short message (at least 10 characters).");
      return;
    }

    const result = await submitEnquiry({ name, email, subject, message });
    if (result.error) {
      setSentTo("");
      setError(result.error);
      return;
    }

    setError("");
    setSentTo("Your enquiry was saved for the Ever After studio.");
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <div className="two-col">
      <form className="panel" onSubmit={handleSubmit} noValidate>
        <div className="eyebrow">GET IN TOUCH</div>
        <h2 className="mt-2 font-serif text-[30px] font-normal text-[#173943]">
          Send a planning enquiry
        </h2>

        <label className="field-label" htmlFor="contact-name">
          Your name
        </label>
        <input
          id="contact-name"
          className="field"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full name"
        />

        <label className="field-label" htmlFor="contact-email">
          Your email
        </label>
        <input
          id="contact-email"
          type="email"
          className="field"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
        />

        <label className="field-label" htmlFor="contact-subject">
          Topic
        </label>
        <select
          id="contact-subject"
          className="field"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        >
          <option>Swiss Venue Consultation</option>
          <option>Guest List &amp; Seating Help</option>
          <option>Vendor &amp; Budget Planning</option>
          <option>General Question</option>
        </select>

        <label className="field-label" htmlFor="contact-message">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={4}
          className="field resize-y"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your preferred dates, guest count or destination..."
        />

        <button type="submit" className="btn-gold mt-6">
          Send message
        </button>

        {error ? (
          <p role="alert" className="sans mt-3 text-xs text-[#a43b2f]">
            {error}
          </p>
        ) : null}
        {sentTo ? (
          <p role="status" className="sans mt-3 text-xs text-[#2b6346]">
            {sentTo}
          </p>
        ) : null}
      </form>

      <div className="space-y-5">
        <SectionCard title="Studio contact" eyebrow="DIRECT REACH">
          <div className="space-y-4 font-sans text-sm text-[#355c61]">
            <div className="flex items-start gap-3 border-b border-[#eee8df] pb-3">
              <Mail size={16} className="mt-0.5 shrink-0 text-[#6f9991]" />
              <div>
                <div className="muted text-[10px] uppercase tracking-wider">Email</div>
                <a
                  href={`mailto:${studioEmail}`}
                  className="font-medium text-[#173943] underline decoration-[#65aaa0] underline-offset-4 hover:text-[#d47e6c]"
                >
                  {studioEmail}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3 border-b border-[#eee8df] pb-3">
              <MapPin size={16} className="mt-0.5 shrink-0 text-[#6f9991]" />
              <div>
                <div className="muted text-[10px] uppercase tracking-wider">Studio Focus</div>
                <span className="font-medium text-[#173943]">
                  Swiss Alpine &amp; Lakeside Destinations
                </span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone size={16} className="mt-0.5 shrink-0 text-[#6f9991]" />
              <div>
                <div className="muted text-[10px] uppercase tracking-wider">Project Team</div>
                <span className="font-medium text-[#173943]">
                  Group G30 · CS4032 Web Programming
                </span>
              </div>
            </div>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
