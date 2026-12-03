"use client";

import { useState } from "react";
import { sendContactMessage } from "../actions/contact.actions";

const inputClass =
  "mt-1 w-full rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-2 text-zinc-100 outline-none transition-colors focus:border-violet-500 focus:ring-2 focus:ring-violet-500/40";

const initialState = {
  name: "",
  email: "",
  phone: "",
  message: "",
  comments: "",
};

export default function ContactPage() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setStatus(null);
    setLoading(true);

    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => formData.set(key, value));

    const result = await sendContactMessage(formData);
    setLoading(false);

    if (!result.success) {
      setError(result.error);
      return;
    }

    setStatus("Mensaje enviado. Te contactaremos pronto.");
    setForm(initialState);
  };

  return (
    <section className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-zinc-50">Contáctanos</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Cuéntanos qué necesitas. El personal de la pizzería te responderá pronto.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 rounded-2xl border border-zinc-800 bg-zinc-950/80 p-6 shadow-[0_0_40px_-12px_rgba(124,58,237,0.5)]"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="text-sm font-semibold text-zinc-300">
              Nombre
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              maxLength={120}
              autoComplete="name"
              value={form.name}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="email" className="text-sm font-semibold text-zinc-300">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              maxLength={254}
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="phone" className="text-sm font-semibold text-zinc-300">
              Teléfono (opcional)
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              maxLength={40}
              autoComplete="tel"
              value={form.phone}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="message" className="text-sm font-semibold text-zinc-300">
              Mensaje
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              maxLength={2000}
              value={form.message}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="comments" className="text-sm font-semibold text-zinc-300">
              Comentarios (opcional)
            </label>
            <textarea
              id="comments"
              name="comments"
              rows={3}
              maxLength={2000}
              value={form.comments}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
        </div>

        {status && (
          <p role="status" className="rounded-lg bg-emerald-950/60 px-3 py-2 text-sm text-emerald-300">
            {status}
          </p>
        )}

        {error && (
          <p role="alert" className="rounded-lg bg-red-950/60 px-3 py-2 text-sm text-red-300">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-violet-600 px-4 py-2 font-bold text-white transition-colors hover:bg-violet-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 disabled:opacity-50"
        >
          {loading ? "Enviando..." : "Enviar mensaje"}
        </button>
      </form>
    </section>
  );
}
