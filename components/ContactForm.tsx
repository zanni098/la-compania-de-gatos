"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "ok" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value.trim(),
      email: (form.elements.namedItem("email") as HTMLInputElement).value.trim(),
      company: (
        form.elements.namedItem("company") as HTMLInputElement
      ).value.trim(),
      message: (
        form.elements.namedItem("message") as HTMLTextAreaElement
      ).value.trim(),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong");
      setStatus("ok");
      setMessage(json.message || "Thanks — we'll be in touch shortly.");
      form.reset();
    } catch (err) {
      setStatus("error");
      setMessage(
        err instanceof Error ? err.message : "Something went wrong. Try again."
      );
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Name" name="name" placeholder="Ada Lovelace" required />
        <Field
          label="Email"
          name="email"
          type="email"
          placeholder="you@company.com"
          required
        />
      </div>
      <Field
        label="Company"
        name="company"
        placeholder="Where you work (optional)"
      />
      <div>
        <label className="block text-[13px] font-medium mb-1.5 text-[var(--ink-soft)]">
          What do you want to automate?
        </label>
        <textarea
          name="message"
          required
          rows={4}
          placeholder="Tell us about the workflow, the platforms, and the outcome you want."
          className="w-full rounded-xl border border-[var(--line)] bg-[var(--paper)] px-4 py-3 text-[15px] outline-none focus:border-[#ff7a00] focus:ring-2 focus:ring-[#ff7a00]/20 transition"
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn btn-flame w-full justify-center disabled:opacity-60"
      >
        {status === "loading" ? "Sending…" : "Send message"}
      </button>

      {status === "ok" && (
        <p className="text-[14px] text-green-700 bg-green-50 border border-green-200 rounded-lg px-4 py-3">
          {message}
        </p>
      )}
      {status === "error" && (
        <p className="text-[14px] text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
          {message}
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-[13px] font-medium mb-1.5 text-[var(--ink-soft)]">
        {label}
        {required && <span className="flame-text"> *</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-[var(--line)] bg-[var(--paper)] px-4 py-3 text-[15px] outline-none focus:border-[#ff7a00] focus:ring-2 focus:ring-[#ff7a00]/20 transition"
      />
    </div>
  );
}
