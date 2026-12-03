"use client";

import { useState } from "react";
import { sendContactMessage } from "../actions/contact.actions";

const inputClass =
  "mt-1 w-full rounded-[3px] border border-ink/25 bg-paper-2/50 px-3 py-2 text-ink outline-none transition-colors placeholder:text-ink/40 focus:border-sauce focus:ring-2 focus:ring-sauce/25";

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
    <section className="relative mx-auto w-full max-w-4xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(231,162,59,0.10),transparent_50%)]" />

      <div className="relative">
        <div className="mb-8 max-w-xl">
          <p className="text-xs font-semibold text-crust">Atención al cliente</p>
          <h1 className="mt-2 font-display text-4xl text-paper sm:text-5xl">
            Contáctanos
          </h1>
          <p className="mt-3 leading-relaxed text-dough/75">
            Cuéntanos qué necesitas. El personal de la pizzería te responderá
            antes de que termine el turno.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="paper-grain border border-ink/20 bg-paper p-6 text-ink shadow-[10px_10px_0_rgba(0,0,0,0.45)] sm:p-8"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="text-sm font-semibold text-ink/80">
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
              <label htmlFor="email" className="text-sm font-semibold text-ink/80">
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
              <label htmlFor="phone" className="text-sm font-semibold text-ink/80">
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
              <label htmlFor="message" className="text-sm font-semibold text-ink/80">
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
              <label htmlFor="comments" className="text-sm font-semibold text-ink/80">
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
            <p
              role="status"
              className="mt-4 border border-sage/40 bg-sage/20 px-3 py-2 text-sm text-ink"
            >
              {status}
            </p>
          )}

          {error && (
            <p
              role="alert"
              className="mt-4 border border-sauce/30 bg-sauce/10 px-3 py-2 text-sm text-sauce"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-6 w-full rounded-[3px] bg-sauce px-4 py-2.5 font-bold text-paper transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sauce disabled:opacity-50 sm:w-auto sm:px-8"
          >
            {loading ? "Enviando..." : "Enviar mensaje"}
          </button>
        </form>
      </div>
    </section>
  );
}
