import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-10">
        <h1 className="text-2xl font-bold">Revision Dashboard</h1>
        <p className="mt-2 text-neutral-600">
          Skeleton view for Due Soon, In Sprint, and Done revision cards.
        </p>
      </main>
      <Footer />
    </div>
  );
}