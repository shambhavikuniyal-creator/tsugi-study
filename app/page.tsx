import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Card from "@/components/Card";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <Navbar />
      <main>
        <Hero />
        <section className="mx-auto grid max-w-5xl gap-4 px-4 sm:grid-cols-2">
          <Card
            tag="Regular Mode"
            title="Concept Sequencing"
            description="Move through syllabus units step by step without burnout."
          />
          <Card
            tag="Exam Mode"
            title="Weightage Triage"
            description="Prioritize high-impact topics and 15-minute micro-sprints."
          />
        </section>
      </main>
      <Footer />
    </div>
  );
}