import ProductCard from "../components/ProductCard";
import { useState } from "react";
const products = [
  {
    id: 1,
    title: "Wireless Headphone",
    price: 1999,
    image:
      "https://th.bing.com/th/id/OIP.JA8YTHyXaMNDHgjabg-7EAHaIO?w=158&h=180&c=7&r=0&o=7",
  },
  {
    id: 2,
    title: "Smart Watch",
    price: 2999,
    image: "https://www.bing.com/th?id=OPAC.kgVmG2BDtecIBg474C474&o=5&pid=21.1&w=128&h=148&rs=1&qlt=100&dpr=1.3&o=2&bw=6&bc=FFFFFF",
  },
  {
    id: 3,
    title: "Bluetooth Speaker",
    price: 1499,
    image: "https://www.bing.com/th?id=OPAC.MFe55xU8a6qQZg474C474&o=5&pid=21.1&w=140&h=140&rs=1&qlt=100&dpr=1.3&o=2&c=8",
  },
  {
    id: 4,
    title: "Gaming Mouse",
    price: 999,
    image: "https://th.bing.com/th/id/OPAC.8onusEYBIYUPog474C474?w=592&h=550&o=5&dpr=1.3&pid=21.1",
  },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div className="w-full min-h-screen bg-white">
      {/* Hero */}
      <div className="flex flex-col items-center py-10">
        <h1 className="font-extrabold text-2xl md:text-4xl">
          Shop Smart, Shop Fast
        </h1>
        <p className="text-gray-500 mt-2">Best products at the best prices</p>
        <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full max-w-md px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gray-900"
      />
      </div>
      

      {/* Products */}
      <section className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </section>
    </div>
  );
}
