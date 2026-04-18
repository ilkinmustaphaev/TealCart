import Navbar from "./components/Navbar";
import ProductGrid from "./components/ProductGrid";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <section className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
            TealCart Storefront
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
            Shop Modern Essentials
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            Discover curated products with clean design, transparent pricing, and quick stock updates.
          </p>
        </section>

        <ProductGrid />
      </main>
      <Footer />
    </div>
  );
}

export default App;
