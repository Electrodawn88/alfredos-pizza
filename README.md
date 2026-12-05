# Alfredo's Pizza

Pizzería temática con estética de vieja oficina de seguridad, arcade retro y misterio de medianoche. Sitio web con catálogo público de pizzas, formulario de contacto, panel de inventario para el personal y soporte PWA.

## Capturas

| Inicio | Menú |
| --- | --- |
| ![Página de inicio](docs/screenshots/1.png) | ![Menú de pizzas](docs/screenshots/2.png) |

| Experiencia y horario | Iniciar sesión |
| --- | --- |
| ![Experiencia y horario](docs/screenshots/6.png) | ![Iniciar sesión](docs/screenshots/5.png) |

| Catálogo (personal) | Nuevo producto |
| --- | --- |
| ![Catálogo del personal](docs/screenshots/3.png) | ![Formulario de producto](docs/screenshots/4.png) |

## Características

- **Catálogo público** en `/product`: cualquier visitante puede consultar el menú sin iniciar sesión.
- **Panel de inventario** para usuarios autenticados: crear, editar y eliminar productos.
- **Autenticación con Supabase** (email y contraseña) y protección de rutas mediante middleware.
- **Imágenes de productos** subidas a Supabase Storage (bucket `upload-products`).
- **Formulario de contacto** que guarda los mensajes en la tabla `contact_messages`.
- **PWA**: manifest, service worker, caché de páginas visitadas, assets, fuentes, estilos e imágenes, y página offline.
- **Diseño responsive** con temática nocturna, tipografías Fraunces e IBM Plex Sans.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Server Actions, Turbopack)
- [React 19](https://react.dev)
- [Tailwind CSS 4](https://tailwindcss.com)
- [Supabase](https://supabase.com) (Auth, Postgres, Storage)
- JavaScript (sin TypeScript)

## Requisitos

- Node.js 20.9 o superior
- npm (el proyecto incluye `package-lock.json`)
- Un proyecto de Supabase

## Puesta en marcha

```bash
git clone https://github.com/Electrodawn88/alfredos-pizza.git
cd alfredos-pizza
npm install
```

Crea un archivo `.env.local` a partir de `.env.example`:

```bash
cp .env.example .env.local
```

Completa las variables con los datos de tu proyecto de Supabase:

```env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=tu_publishable_key
```

Inicia el servidor de desarrollo:

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Configuración de Supabase

El proyecto espera las siguientes tablas y recursos:

| Recurso | Uso |
| --- | --- |
| `products` | Catálogo de pizzas (`name`, `description`, `price`, `image_key`, `created_at`) |
| `contact_messages` | Mensajes enviados desde `/contact` |
| Bucket `upload-products` | Imágenes públicas de los productos (límite de 5 MB por imagen) |

Las escrituras sobre `products` están restringidas a usuarios autenticados. Para permitir que visitantes anónimos lean el catálogo, ejecuta el script [`supabase/public-catalog.sql`](supabase/public-catalog.sql) en el SQL Editor de Supabase.

Recuerda configurar también las políticas RLS correspondientes para `contact_messages` (inserción anónima) y para el bucket de Storage.

## Rutas

| Ruta | Acceso | Descripción |
| --- | --- | --- |
| `/` | Público | Inicio con productos destacados, experiencia y horario |
| `/product` | Público | Menú completo; muestra acciones de gestión si hay sesión |
| `/product/new` | Autenticado | Crear un producto |
| `/product/[id]/edit` | Autenticado | Editar un producto |
| `/contact` | Público | Formulario de contacto |
| `/login` | Público | Inicio de sesión del personal |
| `/register` | Público | Registro de cuenta |
| `/auth/callback` | Público | Callback de autenticación de Supabase |

## Scripts

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Build de producción
npm run start    # Servidor de producción
npm run lint     # ESLint
```

## Estructura del proyecto

```
src/
├── app/
│   ├── actions/          # Server Actions (auth, productos, contacto)
│   ├── components/       # Componentes de UI
│   ├── database/         # Cliente de Supabase para el servidor
│   ├── lib/              # Middleware de sesión
│   ├── login/            # Inicio de sesión
│   ├── register/         # Registro
│   ├── product/          # Catálogo y CRUD de productos
│   ├── contact/          # Formulario de contacto
│   ├── layout.js         # Layout raíz
│   └── page.js           # Página de inicio
├── proxy.js              # Punto de entrada del middleware
└── ...
public/                   # Manifest, service worker, iconos y offline
supabase/                 # Scripts SQL
docs/screenshots/         # Capturas para este README
```

## PWA

La aplicación incluye `manifest.webmanifest`, iconos, service worker y una página `offline.html`. El service worker cachea `/_next/static`, estilos, fuentes, imágenes de producto y los assets cargados por la página. Al visitar una página con productos se descargan todas sus imágenes, incluidas las que están fuera de pantalla.

Solo se guardan para uso offline las páginas públicas visitadas previamente: `/`, `/product` y `/contact`. El HTML se almacena en una versión anónima, sin cookies ni email de sesión. Las rutas autenticadas, Server Actions y peticiones RSC no se cachean. Al cerrar sesión se elimina la caché de páginas, pero se conservan las imágenes y los assets estáticos.

Si no hay conexión, `/login` y `/register` muestran una pantalla de “Fuera de servicio”, tanto al navegar a esas rutas como si la conexión se pierde mientras están abiertas.

## Despliegue

Puedes desplegar el proyecto en [Vercel](https://vercel.com/new) o en cualquier plataforma compatible con Next.js. Recuerda definir las variables de entorno `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` en el entorno de producción.
