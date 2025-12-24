import { useNavigate } from "react-router-dom";

export default function ProductCard({
  id,
  title,
  price,
  image,
}) {
  const navigate = useNavigate();

  return (
    <div className="w-100 h-100 bg-white rounded-2xl shadow-sm hover:shadow-lg hover:scale-105 transition duration-300 overflow-hidden">

      {/* Image */}
      <div
        onClick={() => navigate(`/product/${id}`)}
        className="cursor-pointer overflow-hidden"
      >
        <img
          src={image}
          alt={title}
          className="object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-4 space-y-2">
        <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">
          {title}
        </h3>

        <p className="text-xl font-bold text-gray-900">
          ₹{price}
        </p>

        <button
          className="w-full mt-2 py-2 bg-gray-900 text-white rounded-lg hover:bg-black transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
