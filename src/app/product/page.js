import { redirect } from "next/navigation";
import Link from "next/link";
import { getUser } from "../actions/auth.actions";
import { getProducts } from "../actions/products.actions";
import { CardProduct } from "../components/CardProduct";

export const metadata = {
  title: "Catálogo | Alfredo's Pizza",
};

export default async function ProductPage() {
  const user = await getUser();
  if (!user) redirect("/login");

  const products = await getProducts();

  return (
    <section className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-zinc-50">Nuestro catálogo</h1>
          <p className="mt-1 text-sm text-zinc-400">
            Administra las pizzas disponibles en la pizzería.
          </p>
        </div>
        <Link
          href="/product/new"
          className="inline-flex items-center justify-center rounded-xl bg-violet-600 px-4 py-2 font-bold text-white transition-colors hover:bg-violet-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
        >
          Nuevo producto
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-zinc-700 bg-zinc-950/60 p-12 text-center">
          <p className="text-lg font-semibold text-zinc-200">
            Todavía no hay productos en el catálogo.
          </p>
          <p className="text-sm text-zinc-400">
            Crea tu primera pizza para empezar a llenar el menú.
          </p>
          <Link
            href="/product/new"
            className="rounded-xl bg-violet-600 px-4 py-2 font-bold text-white transition-colors hover:bg-violet-500"
          >
            Crear el primero
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <CardProduct key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
