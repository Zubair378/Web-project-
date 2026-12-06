"use client";

import { useActionState } from "react";
import { login, register } from "@/app/actions/account";

export function AccountForm({ mode, callbackUrl }: {
  mode: "login" | "register";
  callbackUrl: string;
}) {
  const [state, action, pending] = useActionState(mode === "login" ? login : register, { error: "" });

  return (
    <form action={action} className="grid gap-4">
      <input type="hidden" name="callbackUrl" value={callbackUrl} />
      {mode === "register" && (
        <label className="grid gap-1">
          Name
          <input className="field" name="name" autoComplete="name" required maxLength={80} />
        </label>
      )}
      <label className="grid gap-1">
        Email
        <input className="field" name="email" type="email" autoComplete="email" required />
      </label>
      <label className="grid gap-1">
        Password
        <input className="field" name="password" type="password" required
          autoComplete={mode === "login" ? "current-password" : "new-password"} />
      </label>
      {state.error && <p role="alert" className="text-red-800">{state.error}</p>}
      <button className="btn-gold justify-self-start" disabled={pending}>
        {pending ? "Please wait…" : mode === "login" ? "Sign in" : "Create account"}
      </button>
    </form>
  );
}
