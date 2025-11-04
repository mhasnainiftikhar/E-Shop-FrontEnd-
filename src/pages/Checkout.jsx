import React, { useState } from "react";
import { useSelector } from "react-redux";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const cart = useSelector((state) => state.cart);
  const navigate = useNavigate();

  const [showShipping, setShowShipping] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [shipping, setShipping] = useState({ name: "", address: "" });
  const [paymentType, setPaymentType] = useState("");
  const [cardDetails, setCardDetails] = useState({
    number: "",
    name: "",
    cvv: "",
  });

  const totalAmount = cart.products.reduce(
    (total, product) => total + product.price * product.quantity,
    0
  );

  const totalQuantity = cart.products.reduce(
    (sum, product) => sum + product.quantity,
    0
  );

  const handleConfirmOrder = () => {
    if (cart.products.length === 0) {
      alert("Your cart is empty. Please add items before placing an order.");
      return;
    }

    if (!shipping.name || !shipping.address) {
      alert("Please fill in your shipping details.");
      return;
    }

    if (
      paymentType === "card" &&
      (!cardDetails.number || !cardDetails.name || !cardDetails.cvv)
    ) {
      alert("Please fill in all card details.");
      return;
    }

   
    navigate("/order-confirmation", {
      state: {
        shipping,
        paymentType,
        totalAmount,
        totalQuantity,
        items: cart.products,
      },
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6 md:px-20">
      <h2 className="text-3xl font-semibold mb-8 text-center">Checkout Page</h2>

      <div className="grid md:grid-cols-3 gap-10">     
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white shadow-md rounded-xl p-6">
            <div
              className="flex justify-between items-center cursor-pointer"
              onClick={() => setShowShipping(!showShipping)}
            >
              <h3 className="text-lg font-semibold text-gray-800">
                Shipping Information
              </h3>
              {showShipping ? <FaAngleUp /> : <FaAngleDown />}
            </div>

            {showShipping && (
              <div className="mt-4 space-y-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={shipping.name}
                  onChange={(e) =>
                    setShipping({ ...shipping, name: e.target.value })
                  }
                  className="w-full border rounded-lg p-2"
                />
                <textarea
                  rows="3"
                  placeholder="Address"
                  value={shipping.address}
                  onChange={(e) =>
                    setShipping({ ...shipping, address: e.target.value })
                  }
                  className="w-full border rounded-lg p-2"
                ></textarea>
              </div>
            )}
          </div>

          {/* Payment Section */}
          <div className="bg-white shadow-md rounded-xl p-6">
            <div
              className="flex justify-between items-center cursor-pointer"
              onClick={() => setShowPayment(!showPayment)}
            >
              <h3 className="text-lg font-semibold text-gray-800">
                Payment Method
              </h3>
              {showPayment ? <FaAngleUp /> : <FaAngleDown />}
            </div>

            {showPayment && (
              <div className="mt-4 space-y-4">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentType === "cod"}
                    onChange={() => setPaymentType("cod")}
                  />
                  Cash on Delivery
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentType === "card"}
                    onChange={() => setPaymentType("card")}
                  />
                  Card Payment
                </label>

                {paymentType === "card" && (
                  <div className="mt-3 space-y-3">
                    <input
                      type="text"
                      placeholder="Card Number"
                      value={cardDetails.number}
                      onChange={(e) =>
                        setCardDetails({
                          ...cardDetails,
                          number: e.target.value,
                        })
                      }
                      className="w-full border rounded-lg p-2"
                    />
                    <input
                      type="text"
                      placeholder="Card Holder Name"
                      value={cardDetails.name}
                      onChange={(e) =>
                        setCardDetails({
                          ...cardDetails,
                          name: e.target.value,
                        })
                      }
                      className="w-full border rounded-lg p-2"
                    />
                    <input
                      type="password"
                      placeholder="CVV"
                      value={cardDetails.cvv}
                      onChange={(e) =>
                        setCardDetails({
                          ...cardDetails,
                          cvv: e.target.value,
                        })
                      }
                      className="w-full border rounded-lg p-2"
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT — Order Summary */}
        <div className="bg-white shadow-md rounded-xl p-6 space-y-6 h-fit">
          <h3 className="text-xl font-semibold border-b pb-2">
            Order Summary
          </h3>

          {cart.products.length > 0 ? (
            <div className="space-y-3">
              {cart.products.map((product) => (
                <div
                  key={product.id}
                  className="flex justify-between items-center text-gray-700"
                >
                  <p className="truncate w-40">{product.name}</p>
                  <p className="font-medium">
                    x{product.quantity} — ${(product.price * product.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-sm">No items in your cart.</p>
          )}

          <hr />

          <div className="flex justify-between text-gray-700">
            <p>Total Items:</p>
            <p className="font-medium">{totalQuantity}</p>
          </div>

          <div className="flex justify-between text-gray-700">
            <p>Total Price:</p>
            <p className="font-semibold">${totalAmount.toFixed(2)}</p>
          </div>

          <button
            onClick={handleConfirmOrder}
            disabled={cart.products.length === 0}
            className={`w-full py-3 rounded-lg font-semibold transition ${
              cart.products.length === 0
                ? "bg-gray-400 text-white cursor-not-allowed"
                : "bg-green-600 text-white hover:bg-green-700"
            }`}
          >
            {cart.products.length === 0 ? "Cart is Empty" : "Confirm Order"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
