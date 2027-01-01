import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-10">
        <h1 className="text-2xl font-bold">Sign In / Sign Up</h1>
        <p className="mt-2 text-neutral-600">
          Placeholder authentication shell for Week 2 skeleton review.
        </p>
      </main>
      <Footer />
    </div>
  );
}