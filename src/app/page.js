import Link from "next/link";
import { SecurityFeed } from "./components/SecurityFeed";
import { CameraScene } from "./components/CameraScene";

const menu = [
  {
    name: "Pizza Freddy",
    description: "Pepperoni, mozzarella y un toque de salsa picante secreta.",
    price: "$12.99",
  },
  {
    name: "Pizza Bonnie",
    description: "Champiñones, cebolla morada, pimiento y queso azul.",
    price: "$13.99",
  },
  {
    name: "Pizza Chica",
    description: "Cuatro quesos, albahaca fresca y un crujiente borde dorado.",
    price: "$11.99",
  },
];

const highlights = [
  {
    variant: "horno",
    title: "Horno artesanal",
    text: "Masa fermentada 48 horas y horneada a la leña cada noche.",
  },
  {
    variant: "arcade",
    title: "Zona arcade",
    text: "Máquinas retro, luces neón y música de los ochenta.",
  },
  {
    variant: "escenario",
    title: "Misterio de medianoche",
    text: "Un ambiente inspirado en la vieja oficina de seguridad.",
  },
];

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <section className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_-10%,rgba(231,162,59,0.12),transparent_45%),radial-gradient(circle_at_92%_18%,rgba(147,49,43,0.14),transparent_42%)]" />

        <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 border border-line bg-panel px-3 py-1 text-xs font-semibold text-crust">
              <span className="size-1.5 rounded-full bg-sage" />
              Turno de noche abierto
            </p>

            <h1 className="mt-6 font-display text-6xl leading-[0.92] tracking-tight text-paper sm:text-7xl lg:text-8xl">
              Alfredo&apos;s
              <br />
              Pizza
            </h1>

            <p className="mt-6 max-w-md text-lg leading-relaxed text-dough/80">
              Pizzas artesanales, arcade y misterio. Bienvenido a la pizzería
              donde la noche nunca termina.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/product"
                className="rounded-[3px] bg-crust px-6 py-3 text-center font-bold text-ink transition-colors hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crust"
              >
                Ver menú
              </Link>
              <Link
                href="/contact"
                className="rounded-[3px] border border-line-strong px-6 py-3 text-center font-bold text-paper transition-colors hover:border-crust hover:text-crust focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crust"
              >
                Contáctanos
              </Link>
            </div>

            <p className="mt-8 border-t border-line pt-4 text-sm text-muted">
              Masa madre 48 horas, horno de leña y zona arcade.
            </p>
          </div>

          <div className="relative">
            <SecurityFeed />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16">
          <div className="lg:sticky lg:top-24">
            <h2 className="font-display text-4xl text-paper sm:text-5xl">
              Nuestro menú
            </h2>
            <p className="mt-4 max-w-sm leading-relaxed text-dough/75">
              Tres clásicos de la casa, horneados al momento sobre una base de
              fermentación lenta.
            </p>

            <dl className="mt-8 space-y-4 border-l border-line pl-4">
              <div>
                <dt className="text-sm text-muted">Masa</dt>
                <dd className="text-paper">Fermentación de 48 horas</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Horno</dt>
                <dd className="text-paper">Leña y piedra refractaria</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Servicio</dt>
                <dd className="text-paper">Hasta el cierre del turno</dd>
              </div>
            </dl>

            <Link
              href="/product"
              className="mt-8 inline-flex rounded-[3px] border border-line-strong px-5 py-2.5 text-sm font-bold text-paper transition-colors hover:border-crust hover:text-crust focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crust"
            >
              Ver menú completo
            </Link>
          </div>

          <div className="paper-grain relative border border-ink/20 bg-paper p-6 text-ink shadow-[10px_10px_0_rgba(0,0,0,0.45)] sm:p-8">
            <div className="flex items-end justify-between gap-4 border-b border-ink/25 pb-4">
              <span className="font-display text-2xl">Carta de la casa</span>
              <span className="text-xs font-semibold text-sauce">Horno en vivo</span>
            </div>

            <ul>
              {menu.map((item) => (
                <li
                  key={item.name}
                  className="border-b border-dashed border-ink/25 py-4 last:border-0"
                >
                  <div className="flex items-baseline gap-3">
                    <h3 className="font-display text-xl">{item.name}</h3>
                    <span
                      className="mb-1 flex-1 border-b border-dotted border-ink/40"
                      aria-hidden="true"
                    />
                    <span className="font-semibold tabular-nums">{item.price}</span>
                  </div>
                  <p className="mt-1 max-w-md text-sm text-ink/70">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-xs text-ink/60">
              Los precios incluyen impuestos. Servicio para llevar disponible
              hasta las 3:30 AM.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-panel/40">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-4xl text-paper sm:text-5xl">
                La experiencia
              </h2>
              <p className="mt-3 max-w-xl leading-relaxed text-dough/75">
                Un rincón de la vieja pizzería: luces parpadeantes, máquinas
                arcade y el zumbido lejano de los animatrónicos.
              </p>
            </div>
            <span className="text-sm text-muted">Tres cámaras activas</span>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {highlights.map((item, index) => (
              <article
                key={item.title}
                className="border border-line bg-night transition-colors hover:border-crust/50"
              >
                <div className="flex items-center justify-between border-b border-line px-3 py-2 text-[11px] font-semibold text-dough">
                  <span>CAM {String(index + 1).padStart(2, "0")}</span>
                  <span className="flex items-center gap-1.5 text-muted">
                    <span className="size-1.5 rounded-full bg-sage" />
                    En vivo
                  </span>
                </div>
                <div className="scanlines relative aspect-[4/3] bg-[#0b1310]">
                  <CameraScene variant={item.variant} />
                </div>
                <div className="p-4">
                  <h3 className="font-display text-xl text-paper">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-dough/70">
                    {item.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="paper-grain relative mx-auto max-w-4xl border border-ink/20 bg-paper p-8 text-ink shadow-[10px_10px_0_rgba(0,0,0,0.45)] sm:p-10">
          <div className="absolute -top-3 left-8 rotate-[-3deg] border border-ink/30 bg-paper-2 px-3 py-1 text-xs font-semibold text-ink/70">
            Aviso de la casa
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl">Horario</h2>
              <ul className="mt-4 space-y-2 text-sm text-ink/75">
                <li className="flex justify-between gap-4 border-b border-dashed border-ink/20 pb-2">
                  <span>Lunes a jueves</span>
                  <span className="font-semibold tabular-nums">6:00 PM – 2:00 AM</span>
                </li>
                <li className="flex justify-between gap-4 border-b border-dashed border-ink/20 pb-2">
                  <span>Viernes y sábado</span>
                  <span className="font-semibold tabular-nums">6:00 PM – 4:00 AM</span>
                </li>
                <li className="flex justify-between gap-4">
                  <span>Domingo</span>
                  <span className="font-semibold tabular-nums">4:00 PM – 12:00 AM</span>
                </li>
              </ul>
            </div>

            <div className="md:border-l md:border-dashed md:border-ink/25 md:pl-8">
              <h2 className="font-display text-2xl">Ubicación</h2>
              <p className="mt-4 text-sm leading-relaxed text-ink/75">
                Calle del Animatrónico 1987, barrio antiguo. Busca el cartel de
                neón ámbar y el olor a masa recién horneada.
              </p>
              <p className="mt-4 text-xs text-ink/60">
                Estacionamiento gratuito detrás del local. Entrada por la puerta
                lateral.
              </p>
            </div>
          </div>

          <span className="absolute bottom-6 right-6 hidden rotate-[-8deg] border-2 border-sauce/70 px-3 py-1 font-display text-sm font-bold text-sauce/80 sm:inline-block">
            Abierto hasta tarde
          </span>
        </div>
      </section>
    </main>
  );
}
