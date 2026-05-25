"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";

export default function AdminPage() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const handleAdd = () => {
    alert(`Product Added: ${name}`);
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-black text-white p-10">
        <h1 className="text-4xl font-bold mb-8">
          Vibemaster Admin Panel
        </h1>

        <div className="max-w-md space-y-5">
          <input
            type="text"
            placeholder="Product Name"
            className="w-full p-4 bg-zinc-900 rounded-xl border border-zinc-800 focus:border-orange-500 outline-none"
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Price"
            className="w-full p-4 bg-zinc-900 rounded-xl border border-zinc-800 focus:border-orange-500 outline-none"
            onChange={(e) => setPrice(e.target.value)}
          />

          <button
            onClick={handleAdd}
            className="bg-orange-500 px-8 py-3 rounded-xl font-bold hover:bg-orange-600 transition"
          >
            Add Product
          </button>
        </div>
      </div>
    </>
  );
}
