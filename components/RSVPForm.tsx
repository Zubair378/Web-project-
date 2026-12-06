"use client";

import { useState } from "react";
import { recordRsvp } from "@/app/actions/planning";
import { StatusBadge } from "@/components/StatusBadge";

export interface RSVPFormProps {
  eventTitle?: string;
}

export function RSVPForm({ eventTitle = "Will you be there?" }: RSVPFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [choice, setChoice] = useState("Joyfully accepts");
  const [partySize, setPartySize] = useState("1");
  const [note, setNote] = useState("");
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    email: string;
    choice: string;
    partySize: number;
    note: string;
  } | null>(null);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const count = Number(partySize);

    if (cleanName.length < 2) {
      setSubmittedSummary(null);
      setError("Please enter your full name (at least 2 characters).");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(cleanEmail)) {
      setSubmittedSummary(null);
      setError("Please enter a valid email address.");
      return;
    }

    if (!Number.isInteger(count) || count < 1 || count > 6) {
      setSubmittedSummary(null);
      setError("Party size must be between 1 and 6 guests.");
      return;
    }

    const result = await recordRsvp({
      name: cleanName, email: cleanEmail, status: choice === "Joyfully accepts" ? "Confirmed" : "Declined",
      partySize: count, notes: note,
    });
    if ("error" in result) {
      setSubmittedSummary(null);
      setError(result.error === "Record not found." ? "Add this email to the guest book first." : result.error);
      return;
    }

    setError("");
    setSubmittedSummary({
      name: cleanName,
      email: cleanEmail,
      choice,
      partySize: result.data.partySize,
      note: result.data.notes,
    });
  }

  function handleReset() {
    setSubmittedSummary(null);
    setName("");
    setEmail("");
    setChoice("Joyfully accepts");
    setPartySize("1");
    setNote("");
    setError("");
  }

  return (
    <div className="two-col">
      <form className="panel" onSubmit={handleSubmit} noValidate>
        <div className="eyebrow">A NOTE TO THE COUPLE</div>
        <h2 className="mt-2 font-serif text-[34px] font-normal text-[#173943]">
          {eventTitle}
        </h2>

        <label className="field-label" htmlFor="rsvp-name">
          Your name
        </label>
        <input
          id="rsvp-name"
          className="field"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full name"
        />

        <label className="field-label" htmlFor="rsvp-email">
          Email
        </label>
        <input
          id="rsvp-email"
          type="email"
          className="field"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="field-label" htmlFor="rsvp-choice">
              Your response
            </label>
            <select
              id="rsvp-choice"
              className="field"
              value={choice}
              onChange={(e) => setChoice(e.target.value)}
            >
              <option>Joyfully accepts</option>
              <option>Regretfully declines</option>
            </select>
          </div>
          <div>
            <label className="field-label" htmlFor="rsvp-party">
              Guests in party (1-6)
            </label>
            <input
              id="rsvp-party"
              type="number"
              min="1"
              max="6"
              className="field"
              value={partySize}
              onChange={(e) => setPartySize(e.target.value)}
            />
          </div>
        </div>

        <label className="field-label" htmlFor="rsvp-note">
          Dietary notes or wishes (optional)
        </label>
        <textarea
          id="rsvp-note"
          rows={3}
          className="field resize-y"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Allergies, song requests, or a warm note..."
        />

        <button type="submit" className="btn-gold mt-6">
          Send RSVP
        </button>

        {error ? (
          <p role="alert" className="sans mt-3 text-xs text-[#a43b2f]">
            {error}
          </p>
        ) : null}
      </form>

      <div className="panel h-fit">
        <div className="eyebrow">RSVP CONFIRMATION</div>
        <h2 className="mt-2 font-serif text-[27px] font-normal text-[#173943]">
          {submittedSummary ? "Thank you for responding" : "Waiting for your note"}
        </h2>

        {submittedSummary ? (
          <div className="mt-4 space-y-3 font-sans text-sm text-[#355c61]">
            <p className="text-xs text-[#2b6346]">
              The response has been saved in the guest book.
            </p>
            <div className="border-t border-[#eee8df] pt-3">
              <p>
                <strong className="font-semibold text-[#173943]">Guest:</strong>{" "}
                {submittedSummary.name}
              </p>
              <p className="mt-1">
                <strong className="font-semibold text-[#173943]">Email:</strong>{" "}
                {submittedSummary.email}
              </p>
              <p className="mt-2 flex items-center gap-2">
                <strong className="font-semibold text-[#173943]">Status:</strong>
                <StatusBadge
                  label={
                    submittedSummary.choice.includes("accepts")
                      ? "Confirmed"
                      : "Declined"
                  }
                />
              </p>
              <p className="mt-2">
                <strong className="font-semibold text-[#173943]">Party size:</strong>{" "}
                {submittedSummary.partySize}{" "}
                {submittedSummary.partySize === 1 ? "guest" : "guests"}
              </p>
              {submittedSummary.note ? (
                <p className="mt-2 italic text-[#5f7b79]">
                  &ldquo;{submittedSummary.note}&rdquo;
                </p>
              ) : null}
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="btn-outline mt-4"
            >
              Submit another response
            </button>
          </div>
        ) : (
          <p className="muted sans mt-3 text-xs leading-relaxed">
            Choose a guest by entering the email address from your guest book.
          </p>
        )}
      </div>
    </div>
  );
}
