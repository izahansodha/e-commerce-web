import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import Cart from "../pages/Cart";
import { useState } from "react";

export default function ProductCard({ id, title, price, image }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { cart } = useCart();
  const { increaseQty } = useCart();
  const { decreaseQty } = useCart();
  const isInCart = cart.some((item) => item.id === id);
  const cartitem = cart.find((item) => item.id === id);
  
  const addToCartHandler = () => {
    addToCart({
      id,
      title,
      price,
      image,
    });
  };
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg hover:scale-105 transition duration-300 overflow-hidden">
    
      {/* Image */}
      <div
        onClick={() => navigate(`/product/${id}`)}
        className="cursor-pointer"
      >
        <img src={image} alt={title} className="object-cover" />
      </div>

      {/* Content */}
      <div className="p-4 space-y-2">
        <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">
          {title}
        </h3>

        <p className="text-xl font-bold text-gray-900">₹{price}</p>
      <div>
           {!isInCart ? (
          <button
            onClick={() => addToCart({ id, title, price, image })}
            className="w-full py-2 bg-gray-900 text-white rounded-lg"
          >
            Add to Cart
          </button>
        ) : (
          <div className="flex items-center justify-between border rounded-lg px-3 py-2">
            <button
              onClick={() => decreaseQty(id)}
              className="text-xl font-bold"
            >
              −
            </button>
            <span className="font-semibold">
              {cartitem.qty}
            </span>
            <button
              onClick={() => increaseQty(id)}
              className="text-xl font-bold"
            >
              +
            </button>
          </div>
        )}
      </div>
        </div>
      </div>
  );
}
