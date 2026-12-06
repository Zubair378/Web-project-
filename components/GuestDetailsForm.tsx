"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { editGuest, removeGuest } from "@/app/actions/planning";
import type { Guest } from "@/data/mock";

export function GuestDetailsForm({ guest }: { guest: Guest }) {
  const router = useRouter();
  const [state, action, pending] = useActionState(async (_previous: { message: string }, form: FormData) => {
    if (form.get("operation") === "delete") {
      const result = await removeGuest(guest.id);
      if ("error" in result) return { message: result.error };
      router.push("/guests");
      return { message: "Guest deleted." };
    }

    const guestInput = {
      name: form.get("name"), email: form.get("email"), side: form.get("side"),
      status: form.get("status"), table: form.get("table"),
    };
    const result = await editGuest(guest.id, guestInput);
    return { message: "error" in result ? result.error : "Guest saved." };
  }, { message: "" });

  return (
    <form action={action} className="panel grid gap-3">
      <label>Name <input className="field" name="name" defaultValue={guest.name} required /></label>
      <label>Email <input className="field" name="email" type="email" defaultValue={guest.email} required /></label>
      <label>Side
        <select className="field" name="side" defaultValue={guest.side}>
          <option>Family</option><option>Friends</option><option>Work</option>
        </select>
      </label>
      <label>RSVP status
        <select className="field" name="status" defaultValue={guest.status}>
          <option>Confirmed</option><option>Pending</option><option>Declined</option>
        </select>
      </label>
      <label>Table <input className="field" name="table" defaultValue={guest.table} /></label>
      <div className="flex gap-4">
        <button className="btn-gold" disabled={pending} name="operation" value="edit">Save guest</button>
        <button className="text-red-800 underline" disabled={pending} name="operation" value="delete" formNoValidate>
          Delete guest
        </button>
      </div>
      {state.message && <p role="status">{state.message}</p>}
    </form>
  );
}
