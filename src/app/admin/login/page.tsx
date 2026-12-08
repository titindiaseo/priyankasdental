import type { Metadata } from "next";
import { LoginForm } from "./LoginForm";
import { LogoMark } from "@/components/Logo";

export const metadata: Metadata = { title: "Admin Login | Dentaleze", robots: { index: false, follow: false } };

export default function LoginPage() {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-gradient-to-br from-aqua-800 via-aqua-900 to-[#123433] px-5">
      <div className="pointer-events-none absolute -left-20 -top-20 h-96 w-96 rounded-full bg-aqua-500/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-gold-500/20 blur-3xl" />
      <div className="relative w-full max-w-md rounded-[2rem] border border-white/15 bg-white/95 p-8 shadow-2xl backdrop-blur md:p-10">
        <LogoMark className="mx-auto h-14 w-14" />
        <h1 className="mt-4 text-center font-serif text-4xl font-semibold text-ink">Dentaleze Admin</h1>
        <p className="mt-1 text-center text-sm text-ink-muted">Sign in to manage leads and appointments</p>
        <LoginForm />
      </div>
    </main>
  );
}
