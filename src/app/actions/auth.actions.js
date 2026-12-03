"use server";

import { createClient } from "@/app/database/server";
import { revalidatePath } from "next/cache";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function login(email, password) {
  const supabase = await createClient();

  const cleanEmail = typeof email === "string" ? email.trim() : "";
  const cleanPassword = typeof password === "string" ? password : "";

  if (!cleanEmail || !cleanPassword) {
    return { error: "Email y contraseña son obligatorios" };
  }

  const { error } = await supabase.auth.signInWithPassword({
    email: cleanEmail,
    password: cleanPassword,
  });

  if (error) {
    return { error: "Email o contraseña incorrectos" };
  }

  revalidatePath("/", "layout");
  return { error: null };
}

export async function register(email, password) {
  const cleanEmail = typeof email === "string" ? email.trim() : "";
  const cleanPassword = typeof password === "string" ? password : "";

  if (!EMAIL_REGEX.test(cleanEmail)) {
    return { error: "Introduce un email válido", needsConfirmation: false };
  }

  if (cleanPassword.length < 6) {
    return {
      error: "La contraseña debe tener al menos 6 caracteres",
      needsConfirmation: false,
    };
  }

  const supabase = await createClient();

  const { data, error } = await supabase.auth.signUp({
    email: cleanEmail,
    password: cleanPassword,
  });

  if (error) {
    return {
      error: "No se pudo crear la cuenta. Inténtalo de nuevo.",
      needsConfirmation: false,
    };
  }

  // Cuando el email ya está registrado, Supabase devuelve un usuario sin identidades.
  if (data?.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
    return {
      error: "Ya existe una cuenta con ese email",
      needsConfirmation: false,
    };
  }

  revalidatePath("/", "layout");

  return {
    error: null,
    needsConfirmation: !data?.session,
  };
}

export async function logout() {
  const supabase = await createClient();

  const { error } = await supabase.auth.signOut();

  if (error) {
    return { error: "No se pudo cerrar sesión" };
  }

  revalidatePath("/", "layout");
  return { error: null };
}

export async function getUser() {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.getUser();

  if (error) {
    return null;
  }

  return data.user ?? null;
}
