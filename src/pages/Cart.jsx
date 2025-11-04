import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { incrementQuantity, decrementQuantity, removeFromCart } from "../redux/cartSlice";
import ChangeAddress from "../components/ChangeAddress";

const Cart = () => {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [address, setAddress] = useState("123 Main Street, DHA Phase 6, Karachi, Pakistan");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const totalAmount = cart.products.reduce(
    (total, product) => total + product.price * product.quantity,
    0
  );

  const totalQuantity = cart.products.reduce(
    (sum, product) => sum + product.quantity,
    0
  );

  const handleProceed = () => {
    navigate("/checkout", {
      state: {
        cart: cart.products,
        totalAmount,
        totalQuantity,
        address,
      },
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6 md:px-20">
      <h2 className="text-3xl font-semibold mb-8 text-center">
        Shopping Cart
      </h2>

      {cart.products.length > 0 ? (
        <div className="grid md:grid-cols-3 gap-8">
          {/* LEFT SECTION — Cart Items */}
          <div className="md:col-span-2 space-y-6">
            {/* Header Row */}
            <div className="hidden md:grid grid-cols-5 bg-gray-200 p-3 rounded-lg font-semibold">
              <p className="col-span-2">Product</p>
              <p>Price</p>
              <p>Quantity</p>
              <p>Subtotal</p>
            </div>

            {/* Product List */}
            {cart.products.map((product) => (
              <div
                key={product.id}
                className="grid grid-cols-1 md:grid-cols-5 bg-white shadow rounded-lg p-4 items-center"
              >
                <div className="flex items-center gap-4 col-span-2">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <h3 className="font-medium">{product.name}</h3>
                </div>

                <p>${product.price}</p>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => dispatch(decrementQuantity(product.id))}
                    className="px-2 py-1 bg-gray-300 rounded hover:bg-gray-400"
                  >
                    -
                  </button>
                  <p>{product.quantity}</p>
                  <button
                    onClick={() => dispatch(incrementQuantity(product.id))}
                    className="px-2 py-1 bg-gray-300 rounded hover:bg-gray-400"
                  >
                    +
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <p className="font-semibold">
                    ${(product.price * product.quantity).toFixed(2)}
                  </p>
                  <button
                    onClick={() => dispatch(removeFromCart(product.id))}
                    className="text-red-500 hover:text-red-700"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT SECTION — Summary */}
          <div className="bg-white shadow-md rounded-xl p-6 space-y-6 h-fit">
            <h3 className="text-xl font-semibold border-b pb-2">Order Summary</h3>

            <div className="space-y-2">
              {cart.products.map((product) => (
                <div key={product.id} className="flex justify-between text-gray-700 text-sm">
                  <p className="truncate w-40">{product.name}</p>
                  <p className="font-medium">
                    x{product.quantity} — ${(product.price * product.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            <hr />

            <div className="flex justify-between text-gray-700">
              <p>Total Items:</p>
              <p className="font-medium">{totalQuantity}</p>
            </div>
            <div className="flex justify-between text-gray-700">
              <p>Total Price:</p>
              <p className="font-semibold">${totalAmount.toFixed(2)}</p>
            </div>

            <div className="border-t pt-4">
              <p className="font-medium mb-2">Address:</p>
              <p className="text-gray-600 text-sm">{address}</p>
              <button
                onClick={() => setIsModalOpen(true)}
                className="text-blue-600 hover:underline text-sm mt-2"
              >
                Change Address
              </button>
            </div>

            <button
              onClick={handleProceed}
              className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      ) : (
        <p className="text-center text-gray-500 text-lg">
          Your cart is empty.
        </p>
      )}

      {isModalOpen && (
        <ChangeAddress
          onClose={() => setIsModalOpen(false)}
          onSave={setAddress}
        />
      )}
    </div>
  );
};

export default Cart;
