"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { createProduct, updateProduct } from "../actions/products.actions";

const inputClass =
  "mt-1 w-full rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-2 text-zinc-100 outline-none transition-colors focus:border-violet-500 focus:ring-2 focus:ring-violet-500/40";

export function ProductForm({ mode = "create", product = null }) {
  const router = useRouter();
  const fileInputRef = useRef(null);
  const [name, setName] = useState(product?.name ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [price, setPrice] = useState(product?.price ?? "");
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (preview) URL.revokeObjectURL(preview);

    if (!file) {
      setPreview(null);
      return;
    }

    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    const formData = new FormData();
    formData.set("name", name);
    formData.set("description", description);
    formData.set("price", price);

    const file = fileInputRef.current?.files?.[0];
    if (file) formData.set("image", file);

    setLoading(true);
    const result =
      mode === "edit"
        ? await updateProduct(product.id, formData)
        : await createProduct(formData);
    setLoading(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    router.push("/product");
    router.refresh();
  };

  const currentImage = product?.image_url ?? null;

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-xl rounded-2xl border border-zinc-800 bg-zinc-950/80 p-6 shadow-[0_0_40px_-12px_rgba(124,58,237,0.5)]"
    >
      <h1 className="mb-6 text-2xl font-bold text-zinc-50">
        {mode === "edit" ? "Editar producto" : "Nuevo producto"}
      </h1>

      <div className="flex flex-col gap-4">
        <div>
          <label htmlFor="name" className="text-sm font-semibold text-zinc-300">
            Nombre
          </label>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="description" className="text-sm font-semibold text-zinc-300">
            Descripción
          </label>
          <textarea
            id="description"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="price" className="text-sm font-semibold text-zinc-300">
            Precio
          </label>
          <input
            id="price"
            type="number"
            required
            min="0"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="image" className="text-sm font-semibold text-zinc-300">
            Imagen {mode === "edit" ? "(opcional, reemplaza la actual)" : ""}
          </label>
          <input
            id="image"
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="mt-1 w-full cursor-pointer rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-300 file:mr-3 file:rounded-lg file:border-0 file:bg-violet-600 file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-white hover:file:bg-violet-500"
          />
        </div>

        {(preview || (mode === "edit" && currentImage)) && (
          <div className="relative h-48 w-full overflow-hidden rounded-xl border border-zinc-800">
            {preview ? (
              <div
                role="img"
                aria-label="Vista previa de la imagen"
                className="h-full w-full bg-cover bg-center"
                style={{ backgroundImage: `url(${preview})` }}
              />
            ) : (
              <Image
                src={currentImage}
                alt={product.name}
                fill
                sizes="(max-width: 640px) 100vw, 576px"
                className="object-cover"
              />
            )}
          </div>
        )}

        {error && (
          <p role="alert" className="rounded-lg bg-red-950/60 px-3 py-2 text-sm text-red-300">
            {error}
          </p>
        )}

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => router.push("/product")}
            className="rounded-xl border border-zinc-700 px-4 py-2 font-semibold text-zinc-300 transition-colors hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={loading}
            className="rounded-xl bg-violet-600 px-4 py-2 font-bold text-white transition-colors hover:bg-violet-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 disabled:opacity-50"
          >
            {loading ? "Guardando..." : mode === "edit" ? "Guardar cambios" : "Crear producto"}
          </button>
        </div>
      </div>
    </form>
  );
}
