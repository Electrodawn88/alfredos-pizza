import Link from "next/link";
import { ProductForm } from "../../components/ProductForm";

export const metadata = {
  title: "Nuevo producto | Alfredo's Pizza",
};

export default function NewProductPage() {
  return (
    <section className="flex flex-1 flex-col items-center gap-6 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.15),_transparent_60%)] px-4 py-10">
      <Link href="/product" className="self-center text-sm text-zinc-400 hover:text-violet-300">
        ← Volver al catálogo
      </Link>
      <ProductForm mode="create" />
    </section>
  );
}
