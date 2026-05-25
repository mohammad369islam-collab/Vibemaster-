export default function ProductCard({ product }) {
  return (
    <div className="bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 hover:border-orange-500 transition">
      <img
        src={product.image}
        alt={product.name}
        className="h-72 w-full object-cover"
      />

      <div className="p-5">
        <h3 className="text-2xl font-bold">
          {product.name}
        </h3>

        <p className="text-orange-400 mt-2">
          {product.price}
        </p>

        <button className="mt-4 w-full bg-orange-500 py-3 rounded-xl font-bold hover:bg-orange-600 transition">
          Add To Cart
        </button>
      </div>
    </div>
  );
}
