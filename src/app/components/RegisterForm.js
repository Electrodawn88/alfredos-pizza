"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Logo from "./Logo";
import { register } from "../actions/auth.actions";

const inputClass =
  "mt-1 w-full rounded-[3px] border border-ink/25 bg-paper-2/50 px-3 py-2 text-ink outline-none transition-colors placeholder:text-ink/40 focus:border-sauce focus:ring-2 focus:ring-sauce/25";

function EyeIcon({ open }) {
  return open ? (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
    >
      <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
      <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
      <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
      <path d="m2 2 20 20" />
    </svg>
  ) : (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
    >
      <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function RegisterForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState(null);
  const [notice, setNotice] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setNotice(null);

    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    setLoading(true);
    const result = await register(email, password);
    setLoading(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    if (result.needsConfirmation) {
      setNotice("Revisa tu correo para confirmar tu cuenta");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      return;
    }

    setEmail("");
    setPassword("");
    setConfirmPassword("");
    router.push("/");
    router.refresh();
  };

  return (
    <div className="paper-grain relative w-full border border-ink/20 bg-paper p-6 text-ink shadow-[10px_10px_0_rgba(0,0,0,0.45)] sm:p-8">
      <div className="mb-6 flex items-center gap-3 border-b border-ink/25 pb-5">
        <Logo className="size-11" />
        <div>
          <p className="text-xs font-semibold text-sauce">Alta de personal</p>
          <h1 className="font-display text-2xl">Crear cuenta</h1>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label htmlFor="email" className="text-sm font-semibold text-ink/80">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="password" className="text-sm font-semibold text-ink/80">
            Contraseña
          </label>
          <div className="relative mt-1">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              required
              minLength={6}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`${inputClass} mt-0 pr-10`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Ocultar contraseña" : "Ver contraseña"}
              className="absolute inset-y-0 right-0 flex items-center px-3 text-ink/60 transition-colors hover:text-ink"
            >
              <EyeIcon open={showPassword} />
            </button>
          </div>
        </div>

        <div>
          <label htmlFor="confirmPassword" className="text-sm font-semibold text-ink/80">
            Confirmar contraseña
          </label>
          <div className="relative mt-1">
            <input
              id="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              required
              minLength={6}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={`${inputClass} mt-0 pr-10`}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              aria-label={
                showConfirmPassword ? "Ocultar contraseña" : "Ver contraseña"
              }
              className="absolute inset-y-0 right-0 flex items-center px-3 text-ink/60 transition-colors hover:text-ink"
            >
              <EyeIcon open={showConfirmPassword} />
            </button>
          </div>
        </div>

        {error && (
          <p
            role="alert"
            className="border border-sauce/30 bg-sauce/10 px-3 py-2 text-sm text-sauce"
          >
            {error}
          </p>
        )}

        {notice && (
          <p
            role="status"
            className="border border-ink/20 bg-sage/20 px-3 py-2 text-sm text-ink"
          >
            {notice}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-[3px] bg-sauce px-4 py-2.5 font-bold text-paper transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sauce disabled:opacity-50"
        >
          {loading ? "Creando cuenta..." : "Registrarme"}
        </button>
      </form>

      <p className="mt-6 border-t border-dashed border-ink/25 pt-4 text-center text-sm text-ink/70">
        ¿Ya tienes cuenta?{" "}
        <Link href="/login" className="font-semibold text-sauce hover:text-ink">
          Inicia sesión
        </Link>
      </p>
    </div>
  );
}