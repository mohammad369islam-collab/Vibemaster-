export default function Navbar() {
  return (
    <nav className="flex items-center justify-between p-5 bg-zinc-950 border-b border-zinc-800">
      <h1 className="text-3xl font-bold text-orange-500">
        Vibemaster
      </h1>

      <div className="flex gap-6">
        <a href="/" className="hover:text-orange-500 transition">
          Home
        </a>
        <a href="/products" className="hover:text-orange-500 transition">
          Products
        </a>
        <a href="/admin" className="hover:text-orange-500 transition">
          Admin
        </a>
      </div>
    </nav>
  );
}
