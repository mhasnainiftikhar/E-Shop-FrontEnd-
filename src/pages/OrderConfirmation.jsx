import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const OrderConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const orderData = location.state;

  if (!orderData) {
    return (
      <div className="flex flex-col justify-center items-center h-screen">
        <p className="text-gray-600 mb-4">No order data found.</p>
        <button
          onClick={() => navigate("/shop")}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg"
        >
          Go to Shop
        </button>
      </div>
    );
  }

  const { shipping, paymentType, totalAmount, totalQuantity, items } = orderData;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-6">
      <div className="bg-white shadow-md rounded-xl p-8 max-w-2xl w-full text-center">
        <h2 className="text-3xl font-semibold text-green-600 mb-4">
          🎉 Order Confirmed!
        </h2>
        <p className="text-gray-700 mb-6">
          Thank you for your purchase, <span className="font-semibold">{shipping.name}</span>!
        </p>

        <div className="text-left space-y-3 border-t pt-4 mb-6">
          <p><strong>Shipping Address:</strong> {shipping.address}</p>
          <p><strong>Payment Method:</strong> {paymentType === "cod" ? "Cash on Delivery" : "Card Payment"}</p>
          <p><strong>Total Items:</strong> {totalQuantity}</p>
          <p><strong>Total Price:</strong> ${totalAmount.toFixed(2)}</p>
        </div>

        <div className="space-y-2 mb-8">
          <h4 className="font-semibold border-b pb-2">Ordered Items</h4>
          {items.map((item) => (
            <p key={item.id} className="text-gray-700 text-sm">
              {item.name} × {item.quantity} — ${(item.price * item.quantity).toFixed(2)}
            </p>
          ))}
        </div>
        <div className="flex justify-center gap-4">
          <button
            onClick={() =>
              alert("📦 Your order has been received and will be dispatched soon!")
            }
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-2 rounded-lg transition"
          >
            Track Order
          </button>

          <button
            onClick={() => navigate("/shop")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
