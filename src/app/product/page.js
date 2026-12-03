import Link from "next/link";
import { getUser } from "../actions/auth.actions";
import { getProducts } from "../actions/products.actions";
import { CardProduct } from "../components/CardProduct";
import Logo from "../components/Logo";

export const metadata = {
  title: "Menú | Alfredo's Pizza",
  description: "Consulta la carta de pizzas artesanales de Alfredo's Pizza.",
};

export default async function ProductPage() {
  const user = await getUser();
  const canManage = Boolean(user);

  const products = await getProducts();

  return (
    <section className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold text-crust">
            {canManage ? "Consola de inventario" : "Carta de la casa"}
          </p>
          <h1 className="mt-2 font-display text-4xl text-paper sm:text-5xl">
            {canManage ? "Catálogo" : "Nuestro menú"}
          </h1>
          <p className="mt-2 text-sm text-dough/70">
            {products.length === 0
              ? canManage
                ? "Sin productos registrados."
                : "El menú se está preparando."
              : canManage
                ? `${products.length} ${products.length === 1 ? "producto" : "productos"} en la cocina.`
                : `${products.length} ${products.length === 1 ? "pizza disponible" : "pizzas disponibles"} esta noche.`}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {canManage ? (
            <>
              <span className="hidden items-center gap-2 text-xs text-muted sm:flex">
                <span className="size-1.5 rounded-full bg-sage" />
                Sesión activa
              </span>
              <Link
                href="/product/new"
                className="rounded-[3px] bg-crust px-4 py-2 text-sm font-bold text-ink transition-colors hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crust"
              >
                Nuevo producto
              </Link>
            </>
          ) : (
            <Link
              href="/contact"
              className="rounded-[3px] border border-line-strong px-4 py-2 text-sm font-bold text-dough transition-colors hover:border-crust hover:text-crust focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crust"
            >
              Hacer un pedido
            </Link>
          )}
        </div>
      </div>

      {products.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center gap-4 border border-dashed border-line-strong bg-panel/50 px-6 py-16 text-center">
          <Logo className="size-16 opacity-80" />
          <p className="font-display text-2xl text-paper">
            {canManage ? "El menú está vacío" : "El menú se está preparando"}
          </p>
          <p className="max-w-sm text-sm text-dough/70">
            {canManage
              ? "Todavía no hay productos en el catálogo. Crea la primera pizza para empezar a llenar la carta."
              : "Aún no hay pizzas publicadas. Vuelve pronto o contáctanos para consultar la disponibilidad."}
          </p>
          {canManage ? (
            <Link
              href="/product/new"
              className="mt-2 rounded-[3px] bg-crust px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-paper"
            >
              Crear el primero
            </Link>
          ) : (
            <Link
              href="/contact"
              className="mt-2 rounded-[3px] border border-line-strong px-5 py-2.5 text-sm font-bold text-dough transition-colors hover:border-crust hover:text-crust"
            >
              Contactar
            </Link>
          )}
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <CardProduct
              key={product.id}
              product={product}
              canManage={canManage}
            />
          ))}
        </div>
      )}
    </section>
  );
}
