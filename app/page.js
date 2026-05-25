import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";

export default function Home() {
  const products = [
    {
      id: 1,
      name: "Luxury Black Watch",
      price: "$120",
      image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49"
    },
    {
      id: 2,
      name: "Silver Premium Watch",
      price: "$180",
      image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa"
    },
    {
      id: 3,
      name: "Classic Gold Watch",
      price: "$220",
      image: "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56"
    }
  ];

  return (
    <main className="bg-black min-h-screen text-white">
      <Navbar />
      <Hero />

      <section className="p-8">
        <h2 className="text-3xl font-bold mb-8">
          Trending Watches
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
