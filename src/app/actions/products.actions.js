"use server";

import { createClient } from "@/app/database/server";
import { revalidatePath } from "next/cache";

const BUCKET = "upload-products";
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

function withImageUrl(supabase, row) {
  let image_url = null;

  if (row.image_key) {
    const { data } = supabase.storage.from(BUCKET).getPublicUrl(row.image_key);
    image_url = data?.publicUrl ?? null;
  }

  return {
    id: row.id,
    name: row.name,
    description: row.description,
    price: Number(row.price),
    image_key: row.image_key,
    image_url,
    created_at: row.created_at,
  };
}

async function requireUser(supabase) {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) return null;
  return user;
}

function validateImage(image) {
  if (!image || typeof image === "string" || image.size === 0) {
    return { error: null, image: null };
  }

  if (!image.type?.startsWith("image/")) {
    return { error: "El archivo debe ser una imagen" };
  }

  if (image.size > MAX_IMAGE_SIZE) {
    return { error: "La imagen no puede superar los 5 MB" };
  }

  const ext = (image.name?.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
  return { error: null, image, ext: ext || "jpg" };
}

function parseNamePrice(formData) {
  const name = (formData.get("name") || "").toString().trim();
  const descriptionRaw = formData.get("description");
  const description =
    descriptionRaw === null ? null : descriptionRaw.toString().trim() || null;
  const price = Number(formData.get("price"));

  if (!name) {
    return { error: "El nombre es obligatorio" };
  }

  if (!Number.isFinite(price) || price < 0) {
    return { error: "El precio debe ser un número mayor o igual a 0" };
  }

  return { error: null, name, description, price };
}

export async function getProducts(limit) {
  const supabase = await createClient();

  let query = supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (Number.isInteger(limit) && limit > 0) {
    query = query.limit(limit);
  }

  const { data, error } = await query;

  if (error) {
    return [];
  }

  return (data ?? []).map((row) => withImageUrl(supabase, row));
}

export async function getProductById(id) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error || !data) {
    return null;
  }

  return withImageUrl(supabase, data);
}

export async function createProduct(formData) {
  const supabase = await createClient();
  const user = await requireUser(supabase);

  if (!user) {
    return { error: "No autorizado" };
  }

  const parsed = parseNamePrice(formData);
  if (parsed.error) return { error: parsed.error };

  const imageCheck = validateImage(formData.get("image"));
  if (imageCheck.error) return { error: imageCheck.error };

  let image_key = null;

  if (imageCheck.image) {
    const path = `pizzas/${crypto.randomUUID()}.${imageCheck.ext}`;
    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(path, imageCheck.image, {
        contentType: imageCheck.image.type,
        upsert: false,
      });

    if (uploadError) {
      return { error: "No se pudo subir la imagen" };
    }

    image_key = path;
  }

  const { error } = await supabase.from("products").insert({
    name: parsed.name,
    description: parsed.description,
    price: parsed.price,
    image_key,
  });

  if (error) {
    if (image_key) {
      await supabase.storage.from(BUCKET).remove([image_key]);
    }
    return { error: "No se pudo crear el producto" };
  }

  revalidatePath("/product");
  return { error: null };
}

export async function updateProduct(id, formData) {
  const supabase = await createClient();
  const user = await requireUser(supabase);

  if (!user) {
    return { error: "No autorizado" };
  }

  const parsed = parseNamePrice(formData);
  if (parsed.error) return { error: parsed.error };

  const imageCheck = validateImage(formData.get("image"));
  if (imageCheck.error) return { error: imageCheck.error };

  const { data: current, error: currentError } = await supabase
    .from("products")
    .select("image_key")
    .eq("id", id)
    .maybeSingle();

  if (currentError || !current) {
    return { error: "Producto no encontrado" };
  }

  let image_key = current.image_key;
  let newImageKey = null;

  if (imageCheck.image) {
    const path = `pizzas/${crypto.randomUUID()}.${imageCheck.ext}`;
    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(path, imageCheck.image, {
        contentType: imageCheck.image.type,
        upsert: false,
      });

    if (uploadError) {
      return { error: "No se pudo subir la imagen" };
    }

    newImageKey = path;
    image_key = path;
  }

  const { error } = await supabase
    .from("products")
    .update({
      name: parsed.name,
      description: parsed.description,
      price: parsed.price,
      image_key,
    })
    .eq("id", id);

  if (error) {
    if (newImageKey) {
      await supabase.storage.from(BUCKET).remove([newImageKey]);
    }
    return { error: "No se pudo actualizar el producto" };
  }

  if (newImageKey && current.image_key) {
    await supabase.storage.from(BUCKET).remove([current.image_key]);
  }

  revalidatePath("/product");
  revalidatePath(`/product/${id}/edit`);
  return { error: null };
}

export async function deleteProduct(id) {
  const supabase = await createClient();
  const user = await requireUser(supabase);

  if (!user) {
    return { error: "No autorizado" };
  }

  const { data: current, error: currentError } = await supabase
    .from("products")
    .select("image_key")
    .eq("id", id)
    .maybeSingle();

  if (currentError || !current) {
    return { error: "Producto no encontrado" };
  }

  const { error } = await supabase.from("products").delete().eq("id", id);

  if (error) {
    return { error: "No se pudo eliminar el producto" };
  }

  if (current.image_key) {
    await supabase.storage.from(BUCKET).remove([current.image_key]);
  }

  revalidatePath("/product");
  return { error: null };
}
