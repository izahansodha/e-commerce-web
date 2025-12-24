import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart } = useCart();

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="w-full h-screen p-6 bg-white flex flex-col items-center justify-center">
      <div>
        <div className="w-[500px] h-[500px] flex flex-col justify-center">
          <div className="bg-white rounded-2xl border shadow-sm hover:shadow-lg hover:scale-105 transition duration-300 overflow-hidden p-5">
            <h1 className="text-2xl font-bold mb-4 text-center">Your Cart</h1>

            {cart.length === 0 && <p>Cart is empty</p>}

            {cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center border-b py-3"
              >
                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p>Qty: {item.qty}</p>
                  <p>Price : {item.price} </p>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500"
                >
                  Remove
                </button>
              </div>
            ))}

            <h2 className="text-xl font-bold mt-4 text-center">
              Total: ₹{total}
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
}
