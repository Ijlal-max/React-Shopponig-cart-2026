import React, { useState } from "react";

import { useCart } from "../context/cartcontext";
import OrderConfirmation from "./OrdeConfirmation";

import { Package, MapPin } from "lucide-react";

const Checkout = () => {

  const { cartTotal, clearCart, cart } = useCart();

  const [deliveryDetails, setDeliveryDetails] = useState({
    name: "",
    address: "",
    city: "",
    zip: "",
  });

  const [isConfirmed, setIsConfirmed] = useState(false);

  const handleChange = (e) => {

    const { name, value } = e.target;

    setDeliveryDetails((prev) => ({
      ...prev,
      [name]: value,
    }));

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if (cart.length === 0) return;

    clearCart();

    setIsConfirmed(true);

  };

  if (isConfirmed) {
    return (
      <OrderConfirmation deliveryDetails={deliveryDetails} />
    );
  }

  if (cart.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-3xl font-bold text-white mb-5">
          Your Cart is Empty!
        </h2>
        <a
          href="/"
          className="text-orange-400 font-bold"
        >
          Back to Store
        </a>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-8 pt-8">

      <h2 className="text-5xl font-extrabold text-white mb-10 tracking-tight">
        Finalize Order
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

        <div className="lg:col-span-2 p-8 bg-gray-900 rounded-2xl shadow-2xl border border-gray-800">

          <h3 className="text-3xl font-bold text-orange-400 mb-6 flex items-center space-x-3 border-b border-gray-700 pb-4">

            <MapPin className="w-7 h-7 text-orange-500" />

            <span>Shipping Information</span>

          </h3>

          <form className="space-y-6" onSubmit={handleSubmit}>

            {Object.keys(deliveryDetails).map((key) => (

              <div key={key}>

                <label
                  htmlFor={key}
                  className="block text-sm font-semibold text-gray-300 capitalize mb-1"
                >
                  {key === "zip" ? "Pin Code" : key}
                </label>

                <input
                  type="text"
                  id={key}
                  name={key}
                  value={deliveryDetails[key]}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full px-5 py-3 border border-gray-700 rounded-xl text-white bg-gray-800 placeholder-gray-500"
                />

              </div>

            ))}

            <div className="pt-6">

              <button
                type="submit"
                className="w-full py-4 bg-orange-600 text-white font-extrabold text-xl rounded-full shadow-lg hover:bg-orange-700 transition duration-300 uppercase tracking-wider"
              >
                Pay and Confirm Order (₹{cartTotal.toFixed(2)})
              </button>

            </div>

          </form>

        </div>

        <div className="lg:col-span-1 p-8 bg-gray-900 rounded-2xl shadow-2xl sticky top-20 h-fit border border-gray-800">

          <h3 className="text-3xl font-bold text-white mb-5 border-b border-gray-700 pb-3 flex items-center space-x-2">

            <Package className="w-6 h-6 text-orange-400" />

            <span>Summary</span>

          </h3>

          <div className="space-y-4 text-gray-400">

            {cart.map((item) => (

              <div
                key={item.id}
                className="flex justify-between text-base border-b border-gray-800 pb-2"
              >

                <span className="truncate text-gray-300">
                  {item.name} × {item.quantity}
                </span>

                <span className="font-medium text-orange-300">
                  ₹{(Number(item.price) * item.quantity).toFixed(2)}
                </span>

              </div>

            ))}

            <div className="flex justify-between text-xl">
              <span>Subtotal:</span>

              <span className="font-semibold text-white">
                ₹{cartTotal.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between text-xl">
              <span>Shipping:</span>

              <span className="font-semibold text-green-400">
                Free
              </span>
            </div>

            <div className="flex justify-between text-2xl font-bold border-t border-gray-700 pt-4">

              <span className="text-white">Total:</span>

              <span className="text-orange-400">
                ₹{cartTotal.toFixed(2)}
              </span>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Checkout;