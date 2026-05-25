import Navbar from "@/components/Navbar";

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-black text-white p-10">
        <h1 className="text-4xl font-bold mb-8">
          All Products
        </h1>
        <p className="text-zinc-400">
          Coming soon - Product catalog will be displayed here.
        </p>
      </div>
    </>
  );
}
