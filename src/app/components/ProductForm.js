"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { createProduct, updateProduct } from "../actions/products.actions";

const inputClass =
  "mt-1 w-full rounded-[3px] border border-ink/25 bg-paper-2/50 px-3 py-2 text-ink outline-none transition-colors focus:border-sauce focus:ring-2 focus:ring-sauce/25";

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
      className="paper-grain w-full max-w-xl border border-ink/20 bg-paper p-6 text-ink shadow-[10px_10px_0_rgba(0,0,0,0.45)] sm:p-8"
    >
      <div className="mb-6 border-b border-ink/25 pb-4">
        <p className="text-xs font-semibold text-sauce">Ficha de producto</p>
        <h1 className="mt-1 font-display text-2xl">
          {mode === "edit" ? "Editar producto" : "Nuevo producto"}
        </h1>
      </div>

      <div className="flex flex-col gap-4">
        <div>
          <label htmlFor="name" className="text-sm font-semibold text-ink/80">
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
          <label htmlFor="description" className="text-sm font-semibold text-ink/80">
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
          <label htmlFor="price" className="text-sm font-semibold text-ink/80">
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
          <label htmlFor="image" className="text-sm font-semibold text-ink/80">
            Imagen {mode === "edit" ? "(opcional, reemplaza la actual)" : ""}
          </label>
          <input
            id="image"
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="mt-1 w-full cursor-pointer rounded-[3px] border border-ink/25 bg-paper-2/50 px-3 py-2 text-sm text-ink/75 file:mr-3 file:rounded-[3px] file:border-0 file:bg-ink file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-paper hover:file:bg-sauce"
          />
        </div>

        {(preview || (mode === "edit" && currentImage)) && (
          <div className="relative h-48 w-full overflow-hidden border border-ink/20">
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
          <p
            role="alert"
            className="border border-sauce/30 bg-sauce/10 px-3 py-2 text-sm text-sauce"
          >
            {error}
          </p>
        )}

        <div className="mt-2 flex flex-col gap-3 border-t border-dashed border-ink/25 pt-4 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => router.push("/product")}
            className="rounded-[3px] border border-ink/30 px-4 py-2 font-semibold text-ink/80 transition-colors hover:border-ink hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sauce"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={loading}
            className="rounded-[3px] bg-sauce px-4 py-2 font-bold text-paper transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sauce disabled:opacity-50"
          >
            {loading ? "Guardando..." : mode === "edit" ? "Guardar cambios" : "Crear producto"}
          </button>
        </div>
      </div>
    </form>
  );
}
