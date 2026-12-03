"use server";

import { createClient } from "@/app/database/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_LENGTHS = {
  name: 120,
  email: 254,
  phone: 40,
  message: 2000,
  comments: 2000,
};

function clean(value) {
  return typeof value === "string" ? value.trim() : "";
}

export async function sendContactMessage(formData) {
  const name = clean(formData.get("name"));
  const email = clean(formData.get("email"));
  const phone = clean(formData.get("phone"));
  const message = clean(formData.get("message"));
  const comments = clean(formData.get("comments"));

  if (!name || !email || !message) {
    return { success: false, error: "Nombre, email y mensaje son obligatorios" };
  }

  if (!EMAIL_REGEX.test(email)) {
    return { success: false, error: "Introduce un email válido" };
  }

  if (
    name.length > MAX_LENGTHS.name ||
    email.length > MAX_LENGTHS.email ||
    phone.length > MAX_LENGTHS.phone ||
    message.length > MAX_LENGTHS.message ||
    comments.length > MAX_LENGTHS.comments
  ) {
    return { success: false, error: "Uno de los campos es demasiado largo" };
  }

  const supabase = await createClient();

  const { error } = await supabase.from("contact_messages").insert({
    name,
    email,
    phone: phone || null,
    message,
    comments: comments || null,
  });

  if (error) {
    return {
      success: false,
      error: "No se pudo enviar el mensaje. Inténtalo de nuevo.",
    };
  }

  return { success: true, error: null };
}
