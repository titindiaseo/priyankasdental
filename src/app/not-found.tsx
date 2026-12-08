import Link from "next/link";
import { LogoMark } from "@/components/Logo";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-gradient-to-br from-aqua-50 via-mist-50 to-ivory-50 px-6 text-center">
      <div>
        <LogoMark className="mx-auto h-16 w-16" />
        <h1 className="mt-6 font-serif text-5xl font-semibold text-ink">Page not found</h1>
        <p className="mt-3 text-ink-soft">The page you're looking for doesn't exist or has moved.</p>
        <Link href="/" className="btn-primary mt-8">Back to home</Link>
      </div>
    </main>
  );
}
