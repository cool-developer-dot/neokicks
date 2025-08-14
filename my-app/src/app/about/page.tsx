export default function AboutPage() {
  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">About Us</h1>
        
        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4 text-blue-400">Our Mission</h2>
            <p className="text-lg leading-relaxed">
              We believe every person deserves footwear that matches their ambition. 
              We craft premium shoes that seamlessly blend cutting-edge performance 
              technology with bold, modern design.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-blue-400">Our Story</h2>
            <p className="text-lg leading-relaxed">
              Born from a relentless pursuit of excellence, we were founded by athletes 
              and creators who refused to compromise. We saw a gap—shoes that looked 
              good but couldn&apos;t keep up, or performed well but lacked style. We set out 
              to build a collection where grit meets innovation, and every step is a 
              testament to performance and design.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-blue-400">Why Choose Us?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-2">Engineered Comfort</h3>
                <p>Advanced materials and ergonomic design for all-day support and energy.</p>
              </div>
              <div className="bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-2">Modern Edge</h3>
                <p>Bold lines, strong silhouettes, and a look that commands respect.</p>
              </div>
              <div className="bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-2">Future-Driven Design</h3>
                <p>Innovative tech and style, built for the next generation.</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-blue-400">Core Values</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gray-800 p-4 rounded-lg text-center font-bold">Precision</div>
              <div className="bg-gray-800 p-4 rounded-lg text-center font-bold">Boldness</div>
              <div className="bg-gray-800 p-4 rounded-lg text-center font-bold">Resilience</div>
              <div className="bg-gray-800 p-4 rounded-lg text-center font-bold">Progress</div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-blue-400">Meet the Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-800 p-6 rounded-lg text-center">
                <div className="w-20 h-20 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-xl">
                  M
                </div>
                <h4 className="font-bold text-lg mb-2">Muhammad Daniyal Ayub</h4>
                <p className="text-blue-400">Founder & CEO</p>
              </div>
              <div className="bg-gray-800 p-6 rounded-lg text-center">
                <div className="w-20 h-20 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-xl">
                  M
                </div>
                <h4 className="font-bold text-lg mb-2">Muhammad Haziq</h4>
                <p className="text-blue-400">Head of Design</p>
              </div>
            </div>
          </section>

          <section className="text-center">
            <a
              href="/collections"
              className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-8 rounded-lg transition-colors"
            >
              Explore Our Collection
            </a>
          </section>
        </div>
      </div>
    </div>
  );
}
