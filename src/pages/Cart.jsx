import React from "react";
import useCartStore from "../store/cartStore";

function Cart() {
  const {
    cartitems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCartStore();

  // total price
  const totalPrice = cartitems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (cartitems.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-xl font-semibold">Your cart is empty 🛒</h2>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">My Cart</h1>

      {/* Cart Items */}
      <div className="space-y-4">
        {cartitems.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between bg-white shadow rounded-lg p-4"
          >
            {/* Left */}
            <div className="flex items-center gap-4">
              <img
                src={item.image}
                alt={item.title}
                className="w-20 h-20 object-contain"
              />

              <div>
                <h3 className="font-medium">{item.title}</h3>
                <p className="text-sm text-gray-600">
                  ₹{item.price.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Right actions (FAR RIGHT) */}
         <div className="flex items-center gap-4 ml-auto">
            {/* Quantity */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => decreaseQuantity(item.id)}
                className="px-3 py-1 border rounded"
              >
                -
              </button>

              <span>{item.quantity}</span>

              <button
                onClick={() => increaseQuantity(item.id)}
                className="px-3 py-1 border rounded"
              >
                +
              </button>
            </div>

            {/* Remove */}
            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-600 text-sm"
            >
              Remove
            </button>
            </div>
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="mt-6 flex justify-between items-center border-t pt-4">
        <h2 className="text-xl font-semibold">
          Total: ₹{totalPrice.toLocaleString()}
        </h2>

        <button className="bg-[#0c5273] text-white px-6 py-2 rounded-lg">
          Checkout
        </button>
      </div>
    </div>
  );
}

export default Cart;
