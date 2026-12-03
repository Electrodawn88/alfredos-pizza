import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getUser } from "../../../actions/auth.actions";
import { getProductById } from "../../../actions/products.actions";
import { ProductForm } from "../../../components/ProductForm";

export const metadata = {
  title: "Editar producto | Alfredo's Pizza",
};

export default async function EditProductPage({ params }) {
  const user = await getUser();
  if (!user) redirect("/login");

  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <section className="relative flex flex-1 flex-col items-center gap-6 px-4 py-12">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(231,162,59,0.10),transparent_55%)]" />
      <Link
        href="/product"
        className="relative self-center text-sm text-dough transition-colors hover:text-crust focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crust"
      >
        Volver al menú
      </Link>
      <div className="relative w-full max-w-xl">
        <ProductForm mode="edit" product={product} />
      </div>
    </section>
  );
}
