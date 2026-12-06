"use client";

import { useActionState } from "react";
import { changeVendor } from "@/app/actions/vendors";
import type { Vendor } from "@/data/mock";

export function VendorForm({ vendor }: { vendor?: Vendor }) {
  const [state, action, pending] = useActionState(
    changeVendor.bind(null, vendor ? "edit" : "create", vendor?.id ?? ""), {},
  );

  return (
    <form action={action} className="grid gap-3 md:grid-cols-2">
      <label className="grid gap-1">Name
        <input name="name" className="field" defaultValue={vendor?.name} required maxLength={80} />
      </label>
      <label className="grid gap-1">Service
        <input name="type" className="field" defaultValue={vendor?.type} required maxLength={45} />
      </label>
      <label className="grid gap-1">Price (PKR)
        <input name="price" className="field" type="number" defaultValue={vendor?.price} min={1} required />
      </label>
      <label className="grid gap-1">Rating
        <input name="rating" className="field" type="number" min={0} max={5} step={0.1}
          defaultValue={vendor?.rating} required />
      </label>
      <label className="grid gap-1">Status
        <select name="status" className="field" defaultValue={vendor?.status ?? "Considering"}>
          <option>Considering</option>
          <option>Shortlisted</option>
          <option>Booked</option>
        </select>
      </label>
      <button className="btn-gold self-end justify-self-start" disabled={pending}>
        {pending ? "Saving…" : vendor ? "Save changes" : "Add vendor"}
      </button>
      {state.error && <p role="alert" className="text-red-800">{state.error}</p>}
      {state.success && <p role="status">{state.success}</p>}
    </form>
  );
}

export function DeleteVendorForm({ id }: { id: string }) {
  const [state, action, pending] = useActionState(changeVendor.bind(null, "delete", id), {});

  return (
    <form action={action} className="mt-4">
      <button className="underline text-red-800" disabled={pending}>
        {pending ? "Deleting…" : "Delete vendor"}
      </button>
      {state.error && <p role="alert">{state.error}</p>}
    </form>
  );
}
