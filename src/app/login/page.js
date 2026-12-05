import { LoginForm } from "../components/LoginForm";
import { OfflineGuard } from "../components/OfflineGuard";

export const metadata = {
  title: "Iniciar sesión | Alfredo's Pizza",
};

export default function LoginPage() {
  return (
    <section className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-16">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(231,162,59,0.12),transparent_55%)]" />
      <div className="relative w-full max-w-md">
        <OfflineGuard description="El acceso del personal no está disponible sin conexión.">
          <LoginForm />
        </OfflineGuard>
      </div>
    </section>
  );
}
