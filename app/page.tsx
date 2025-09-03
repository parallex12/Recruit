import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FutureSection from "@/components/FutureSection";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-6">
        <div className="text-center max-w-2xl space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold">
            Recruiting Without Limits.
          </h1>
          <h2 className="text-xl md:text-2xl text-gray-600">
            Speed and Scale.
          </h2>
          <p className="text-gray-700 leading-relaxed">
            We’re building a new model for recruitment. One that combines
            revenue sharing, a marketing engine, a competitive broker community,
            and an AI-driven learning platform. This is recruitment rewritten
            for the modern era.
          </p>
        </div>
      </main>

      <FutureSection />
      <Footer />
    </div>
  );
}
