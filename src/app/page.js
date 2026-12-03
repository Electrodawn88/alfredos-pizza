import Link from "next/link";

const menu = [
  {
    name: "Pizza Freddy",
    description: "Pepperoni, mozzarella y un toque de salsa picante secreta.",
    price: "$12.99",
    emoji: "🍕",
  },
  {
    name: "Pizza Bonnie",
    description: "Champiñones, cebolla morada, pimiento y queso azul.",
    price: "$13.99",
    emoji: "🫐",
  },
  {
    name: "Pizza Chica",
    description: "Cuatro quesos, albahaca fresca y un crujiente borde dorado.",
    price: "$11.99",
    emoji: "🧀",
  },
];

const highlights = [
  {
    title: "Horno artesanal",
    text: "Masa fermentada 48 horas y horneada a la leña cada noche.",
    icon: "🔥",
  },
  {
    title: "Zona arcade",
    text: "Máquinas retro, luces neón y música de los ochenta.",
    icon: "🕹️",
  },
  {
    title: "Misterio de medianoche",
    text: "Un ambiente inspirado en la vieja oficina de seguridad.",
    icon: "🌙",
  },
];

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-zinc-800 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.25),_transparent_55%),radial-gradient(circle_at_bottom_right,_rgba(220,38,38,0.18),_transparent_50%)]">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-4 py-20 text-center sm:px-6 lg:py-28">
          <span className="rounded-full border border-violet-700/60 bg-violet-950/40 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-violet-300">
            Abierto hasta tarde
          </span>
          <h1 className="max-w-3xl bg-gradient-to-r from-violet-300 via-zinc-50 to-amber-200 bg-clip-text text-5xl font-black tracking-tight text-transparent sm:text-6xl lg:text-7xl">
            Alfredo&apos;s Pizza
          </h1>
          <p className="max-w-2xl text-lg text-zinc-300 sm:text-xl">
            Pizzas artesanales, arcade y misterio. Bienvenido a la pizzería donde
            la noche nunca termina.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/product"
              className="rounded-xl bg-violet-600 px-6 py-3 font-bold text-white shadow-lg shadow-violet-900/40 transition-colors hover:bg-violet-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
            >
              Ver menú
            </Link>
            <Link
              href="/contact"
              className="rounded-xl border border-zinc-700 px-6 py-3 font-bold text-zinc-100 transition-colors hover:border-violet-500 hover:bg-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
            >
              Contáctanos
            </Link>
          </div>
        </div>
      </section>

      {/* Menú */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-zinc-50">Nuestro menú</h2>
          <p className="mt-2 text-sm text-zinc-400">
            Tres clásicos de la casa, horneados al momento.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {menu.map((item) => (
            <article
              key={item.name}
              className="flex flex-col rounded-2xl border border-zinc-800 bg-zinc-950/70 p-6 shadow-lg transition-shadow hover:shadow-violet-900/30"
            >
              <span className="text-4xl" aria-hidden="true">
                {item.emoji}
              </span>
              <h3 className="mt-3 text-xl font-bold text-zinc-50">{item.name}</h3>
              <p className="mt-2 flex-1 text-sm text-zinc-400">{item.description}</p>
              <p className="mt-4 text-lg font-bold text-amber-400">{item.price}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Experiencia */}
      <section className="border-y border-zinc-800 bg-zinc-900/40">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-zinc-50">La experiencia</h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-zinc-400">
              Un rincón de la vieja pizzería: luces parpadeantes, máquinas
              arcade y el zumbido lejano de los animatrónicos.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-6"
              >
                <span className="text-3xl" aria-hidden="true">
                  {item.icon}
                </span>
                <h3 className="mt-3 text-lg font-bold text-zinc-50">{item.title}</h3>
                <p className="mt-2 text-sm text-zinc-400">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Horario y ubicación */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-6">
            <h2 className="text-xl font-bold text-zinc-50">Horario</h2>
            <ul className="mt-3 space-y-1 text-sm text-zinc-400">
              <li>Lunes a jueves: 6:00 PM – 2:00 AM</li>
              <li>Viernes y sábado: 6:00 PM – 4:00 AM</li>
              <li>Domingo: 4:00 PM – 12:00 AM</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-6">
            <h2 className="text-xl font-bold text-zinc-50">Ubicación</h2>
            <p className="mt-3 text-sm text-zinc-400">
              Calle del Animatrónico 1987, barrio antiguo. Busca el cartel de neón
              violeta y el olor a masa recién horneada.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-800 bg-zinc-950">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-zinc-500 sm:flex-row sm:px-6 lg:px-8">
          <span>Alfredo&apos;s Pizza</span>
          <span>© {new Date().getFullYear()} — Todos los derechos reservados.</span>
        </div>
      </footer>
    </main>
  );
}
