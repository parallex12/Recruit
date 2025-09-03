export default function FutureSection() {
  return (
    <section className="border-t border-gray-200 py-16 px-6">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left: Mockup Image */}
        <div className="w-full h-64 bg-gray-100 rounded-xl flex items-center justify-center">
          <span className="text-gray-400 text-sm">[ Mockup / Future UI ]</span>
        </div>

        {/* Right: Future Text */}
        <div className="space-y-4 text-center md:text-left">
          <h3 className="text-2xl font-semibold">Looking Ahead</h3>
          <p className="text-gray-600 leading-relaxed">
            Future versions will feature a{" "}
            <span className="font-medium">Community Hub</span> where recruiters
            connect, share insights, and build networks.
          </p>
        </div>
      </div>
    </section>
  );
}
