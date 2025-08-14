import Image from 'next/image';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Premium Footwear Collection',
  description: 'Discover the perfect blend of style and comfort. Premium footwear for every occasion with cutting-edge performance technology and bold, modern design.',
  openGraph: {
    title: 'Premium Footwear Collection',
    description: 'Discover the perfect blend of style and comfort. Premium footwear for every occasion.',
  },
};

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <Image
          src="/images/1.jpg"
          alt="Premium Footwear Hero"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4">
            Welcome to{" "}
            <span className="text-blue-400">Premium Footwear</span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-200 mb-8">
            Discover the perfect blend of style and comfort
          </p>
          <Link
            href="/collections"
            className="inline-block px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold text-lg rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            Explore Collection
          </Link>
        </div>
      </section>

      {/* About Us Section */}
      <section className="bg-gradient-to-br from-[#0a0a23] via-[#1a2233] to-[#232b3b] py-20 text-white">
        <div className="container-responsive">
          <div className="text-center">
            <h2 className="text-4xl font-bold mb-6">About Us</h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              We believe every person deserves footwear that matches their ambition.
              We craft premium shoes that seamlessly blend cutting-edge performance
              technology with bold, modern design.
            </p>
          </div>
        </div>
      </section>

      {/* Collections Preview */}
      <section className="bg-gradient-to-br from-[#1a2233] to-[#232b3b] py-20 text-white">
        <div className="container-responsive">
          <h2 className="text-4xl font-bold text-center mb-12">
            Our Collections
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Link href="/shop/sneakers" className="group">
              <div className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-colors">
                <h3 className="text-xl font-bold mb-2">Sneakers</h3>
                <p className="text-gray-300">
                  Bold, innovative, and built for the street.
                </p>
              </div>
            </Link>
            <Link href="/shop/sports" className="group">
              <div className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-colors">
                <h3 className="text-xl font-bold mb-2">Sports</h3>
                <p className="text-gray-300">
                  Performance-driven kicks for every athlete.
                </p>
              </div>
            </Link>
            <Link href="/shop/casual" className="group">
              <div className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-colors">
                <h3 className="text-xl font-bold mb-2">Casual</h3>
                <p className="text-gray-300">
                  Effortless comfort for everyday adventures.
                </p>
              </div>
            </Link>
            <Link href="/shop/formal" className="group">
              <div className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-colors">
                <h3 className="text-xl font-bold mb-2">Formal</h3>
                <p className="text-gray-300">
                  Sophisticated style for every occasion.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-gradient-to-br from-[#232b3b] to-[#0a0a23] py-20 text-white">
        <div className="container-responsive">
          <div className="text-center">
            <h2 className="text-4xl font-bold mb-6">Get In Touch</h2>
            <p className="text-lg text-gray-300 mb-8">
              Ready to find your perfect pair? Contact us today.
            </p>
            <Link
              href="/contact-us"
              className="inline-block px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold text-lg rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
