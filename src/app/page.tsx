// src/app/page.tsx
export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* Navbar */}
      <header className="navbar bg-white shadow-md px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Home Decor</h1>
        <nav className="space-x-4">
          <a href="#" className="hover:text-blue-600">Home</a>
          <a href="#" className="hover:text-blue-600">About</a>
          <a href="#" className="hover:text-blue-600">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="text-center py-16 bg-gray-100">
        <h2 className="text-4xl font-bold mb-4">Welcome to Home Decor</h2>
        <p className="text-lg text-gray-600 mb-6">
          Transform your living space with elegant and modern designs
        </p>
        <button className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
          Explore Now
        </button>
      </section>

      {/* Featured Section */}
      <section className="grid grid-cols-1 md:grid-cols-1 gap-2 px-2 py-6">
        <div className="bg-white shadow rounded-xl p-4">
          <img src="/decor1.jpg" alt="Decor 1" className="rounded-0g mb-2" />width:-60%; height: auto;
          <h3 className="text-xl font-semibold">Modern Sofa</h3>
          <p className="text-gray-200">Elegant sofa designs to beautify your home.</p>
        </div>
        <div className="bg-white shadow rounded-xl p-4">
          <img src="/sweet home.jpg" alt="Decor 2" className="rounded-lg mb-4" />
          <h3 className="text-xl font-semibold">Luxury Lighting</h3>
          <p className="text-gray-600">Brighten your rooms with stylish lights.</p>
        </div>
        <div className="bg-white shadow rounded-xl p-4">
          <img src="/decor3.jpg" alt="Decor 3" className="rounded-lg mb-4" />
          <h3 className="text-xl font-semibold">Wall Art</h3>
          <p className="text-gray-600">Add personality with beautiful wall art.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer bg-gray-900 text-gray-200 py-6 text-center">
        <p>© 2025 Home Decor. All Rights Reserved.</p>
      </footer>
    </main>
  );
}
