import Link from "next/link";
import { ProductForm } from "../../components/ProductForm";

export const metadata = {
  title: "Nuevo producto | Alfredo's Pizza",
};

export default function NewProductPage() {
  return (
    <section className="relative flex flex-1 flex-col items-center gap-6 px-4 py-12">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(231,162,59,0.10),transparent_55%)]" />
      <Link
        href="/product"
        className="relative self-center text-sm text-dough transition-colors hover:text-crust focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crust"
      >
        Volver al catálogo
      </Link>
      <div className="relative w-full max-w-xl">
        <ProductForm mode="create" />
      </div>
    </section>
  );
}
