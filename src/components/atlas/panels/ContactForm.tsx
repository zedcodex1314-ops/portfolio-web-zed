"use client";

import { useState } from "react";

import { GlowButton } from "@/components/ui/GlowButton";
import { sendMessage } from "@/lib/services/messages.service";
import type { Message } from "@/types/portfolio";

const EMPTY: Message = { name: "", email: "", subject: "", body: "" };

const FIELD_CLASS =
  "w-full rounded-xl border border-line bg-white/[0.03] px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:outline-none focus-visible:border-sky/60";

export function ContactForm() {
  const [form, setForm] = useState<Message>(EMPTY);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      await sendMessage(form);
      setStatus("sent");
      setForm(EMPTY);
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm">
          <span className="text-muted">Nombre</span>
          <input
            className={FIELD_CLASS}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            autoComplete="name"
            required
          />
        </label>
        <label className="grid gap-1.5 text-sm">
          <span className="text-muted">Correo</span>
          <input
            type="email"
            className={FIELD_CLASS}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            autoComplete="email"
            required
          />
        </label>
      </div>

      <label className="grid gap-1.5 text-sm">
        <span className="text-muted">Asunto</span>
        <input
          className={FIELD_CLASS}
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          required
        />
      </label>

      <label className="grid gap-1.5 text-sm">
        <span className="text-muted">Mensaje</span>
        <textarea
          rows={5}
          className={FIELD_CLASS}
          value={form.body}
          onChange={(e) => setForm({ ...form, body: e.target.value })}
          required
        />
      </label>

      <div className="flex flex-wrap items-center gap-4">
        <GlowButton type="submit" disabled={status === "sending"}>
          {status === "sending"
            ? "Enviando…"
            : status === "sent"
              ? "Enviado"
              : "Enviar mensaje"}
        </GlowButton>
        <p role="status" aria-live="polite" className="text-sm">
          {status === "sent" ? (
            <span className="text-sky">Mensaje enviado. ¡Gracias!</span>
          ) : null}
          {status === "error" ? (
            <span className="text-violet-2">
              No se pudo enviar. Intenta de nuevo.
            </span>
          ) : null}
        </p>
      </div>
    </form>
  );
}
