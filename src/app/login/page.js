import { LoginForm } from "../components/LoginForm";

export const metadata = {
  title: "Iniciar sesión | Alfredo's Pizza",
};

export default function LoginPage() {
  return (
    <section className="flex flex-1 items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.18),_transparent_60%)] p-6">
      <LoginForm />
    </section>
  );
}
