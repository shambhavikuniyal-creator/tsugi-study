import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-semibold text-neutral-900">
          Tsugi
        </Link>
        <nav className="flex items-center gap-4 text-sm text-neutral-700">
          <Link href="/" className="hover:text-neutral-950">Home</Link>
          <Link href="/dashboard" className="hover:text-neutral-950">Dashboard</Link>
          <Link href="/about" className="hover:text-neutral-950">About</Link>
          <Link href="/login" className="hover:text-neutral-950">Login</Link>
        </nav>
      </div>
    </header>
  );
}