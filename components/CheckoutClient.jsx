"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Banknote,
  CheckCircle2,
  ClipboardList,
  MessageCircle,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import {
  WHATSAPP_DISPLAY,
  buildWhatsAppOrderMessage,
  formatPKR,
  getDeliveryFee,
  getWhatsAppUrl,
} from "@/lib/currency";

export default function CheckoutClient() {
  const { cart, getTotalPrice, clearCart } = useCart();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    whatsapp: "",
    address: "",
    area: "",
    instructions: "",
  });
  const [errors, setErrors] = useState({});
  const [receipt, setReceipt] = useState(null);
  const [whatsappOpened, setWhatsappOpened] = useState(false);

  const subtotal = getTotalPrice();
  const deliveryFee = getDeliveryFee(subtotal);
  const total = subtotal + deliveryFee;

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Full name is required";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (formData.phone.replace(/\D/g, "").length < 10) {
      newErrors.phone = "Please enter a valid phone number";
    }
    if (
      formData.whatsapp.trim() &&
      formData.whatsapp.replace(/\D/g, "").length < 10
    ) {
      newErrors.whatsapp = "Please enter a valid WhatsApp number";
    }
    if (!formData.address.trim()) {
      newErrors.address = "Complete delivery address is required";
    }
    if (!formData.area.trim()) {
      newErrors.area = "Area or city is required";
    }
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const itemsSnapshot = cart.map((item) => ({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity || 1,
    }));

    const message = buildWhatsAppOrderMessage({
      customer: formData,
      items: itemsSnapshot,
      subtotal,
      deliveryFee,
      total,
    });

    setReceipt({
      customer: { ...formData },
      items: itemsSnapshot,
      subtotal,
      deliveryFee,
      total,
      whatsappUrl: getWhatsAppUrl(message),
    });
    setWhatsappOpened(false);

    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleConfirmWhatsApp = () => {
    if (!receipt) return;
    window.open(receipt.whatsappUrl, "_blank", "noopener,noreferrer");
    setWhatsappOpened(true);
  };

  const handleStartNewOrder = () => {
    clearCart();
    setReceipt(null);
    setWhatsappOpened(false);
  };

  // Order Receipt / Confirmation View (Before Sending on WhatsApp)
  if (receipt) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-8 md:py-12 px-4 md:px-8">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-red-600 to-red-700 text-white p-6 md:p-8 text-center">
              <ClipboardList
                className="w-12 h-12 mx-auto mb-3"
                aria-hidden="true"
              />
              <h1 className="text-2xl sm:text-3xl font-black mb-2">
                Order Receipt
              </h1>
              <p className="text-sm text-red-100">
                Please review your order details and send it on WhatsApp to
                complete your request.
              </p>
            </div>

            {/* Pending Notice */}
            <div className="mx-6 md:mx-8 mt-6 p-4 rounded-xl bg-yellow-50 border border-yellow-300 text-yellow-900 text-xs sm:text-sm">
              <strong>Important:</strong> Your order is{" "}
              <strong>not yet confirmed</strong> by the restaurant. Tap{" "}
              <strong>&ldquo;Confirm Order on WhatsApp&rdquo;</strong> below and
              send the pre-filled message. Your order will only be confirmed
              after the restaurant accepts it on WhatsApp.
            </div>

            <div className="p-6 md:p-8 space-y-6">
              {/* Customer Info */}
              <div>
                <h2 className="text-base font-black text-black mb-3 uppercase tracking-wide">
                  Customer Information
                </h2>
                <div className="bg-gray-50 rounded-xl p-4 space-y-2 text-sm text-gray-700">
                  <p>
                    <span className="font-bold text-black">Name:</span>{" "}
                    {receipt.customer.name}
                  </p>
                  <p>
                    <span className="font-bold text-black">Phone:</span>{" "}
                    {receipt.customer.phone}
                  </p>
                  <p>
                    <span className="font-bold text-black">WhatsApp:</span>{" "}
                    {receipt.customer.whatsapp?.trim() ||
                      receipt.customer.phone}
                  </p>
                  <p>
                    <span className="font-bold text-black">
                      Delivery Address:
                    </span>{" "}
                    {receipt.customer.address}
                  </p>
                  <p>
                    <span className="font-bold text-black">Area / City:</span>{" "}
                    {receipt.customer.area}
                  </p>
                  {receipt.customer.instructions?.trim() && (
                    <p>
                      <span className="font-bold text-black">
                        Instructions:
                      </span>{" "}
                      {receipt.customer.instructions}
                    </p>
                  )}
                </div>
              </div>

              {/* Ordered Dishes */}
              <div>
                <h2 className="text-base font-black text-black mb-3 uppercase tracking-wide">
                  Ordered Dishes
                </h2>
                <div className="border border-gray-200 rounded-xl divide-y divide-gray-200">
                  {receipt.items.map((item, idx) => (
                    <div
                      key={item.id ?? idx}
                      className="flex items-center justify-between gap-4 p-4 text-sm"
                    >
                      <div>
                        <p className="font-bold text-black">{item.name}</p>
                        <p className="text-gray-600 text-xs">
                          Qty: {item.quantity} × {formatPKR(item.price)}
                        </p>
                      </div>
                      <p className="font-bold text-red-600 flex-shrink-0">
                        {formatPKR(item.price * item.quantity)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Totals */}
              <div className="bg-gray-50 rounded-xl p-4 space-y-2 text-sm">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span className="font-bold">
                    {formatPKR(receipt.subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Delivery Charges</span>
                  <span className="font-bold">
                    {receipt.deliveryFee === 0
                      ? "Free"
                      : formatPKR(receipt.deliveryFee)}
                  </span>
                </div>
                <div className="flex justify-between text-gray-700 pt-2 border-t border-gray-200">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <Banknote className="w-4 h-4 text-green-600" />
                    Payment Method
                  </span>
                  <span className="font-bold text-black">Cash on Delivery</span>
                </div>
                <div className="flex justify-between items-center pt-3 border-t-2 border-gray-300">
                  <span className="text-base font-black text-black">
                    Grand Total
                  </span>
                  <span className="text-2xl font-black text-red-600 light-sweep-price px-1 rounded">
                    {formatPKR(receipt.total)}
                  </span>
                </div>
              </div>

              {whatsappOpened && (
                <div className="flex items-start gap-2.5 p-4 rounded-xl bg-green-50 border border-green-300 text-green-800 text-xs sm:text-sm">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5 text-green-600" />
                  <div>
                    WhatsApp has been opened with your order message. Please
                    press <strong>Send</strong> in WhatsApp ({WHATSAPP_DISPLAY})
                    so the restaurant can confirm and prepare your order.
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="space-y-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={handleConfirmWhatsApp}
                  className="light-sweep-btn w-full py-4 bg-green-600 hover:bg-green-700 text-white font-bold text-base sm:text-lg rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  Confirm Order on WhatsApp
                </motion.button>

                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="w-full py-3 bg-gray-100 hover:bg-gray-200 text-black font-semibold text-sm rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  Edit Delivery Details
                </button>

                {whatsappOpened && (
                  <Link href="/menu" onClick={handleStartNewOrder}>
                    <button
                      type="button"
                      className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-sm rounded-xl transition-colors cursor-pointer"
                    >
                      Clear Cart & Back to Menu
                    </button>
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // Empty Cart State
  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white flex items-center justify-center py-12 px-4">
        <div className="text-center">
          <h1 className="text-3xl font-black text-gray-800 mb-4">
            No Items in Cart
          </h1>
          <p className="text-gray-600 mb-8">
            Add items to your cart before checking out.
          </p>
          <Link href="/menu">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="light-sweep-btn px-8 py-4 bg-red-600 text-white font-bold rounded-lg shadow-lg"
            >
              Browse Menu
            </motion.button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-8 md:py-12 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 md:mb-12"
        >
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-black text-black mb-2">
            Checkout
          </h1>
          <p className="text-sm md:text-base text-gray-600">
            Enter your delivery details to place your Cash on Delivery order on
            WhatsApp.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Checkout Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
              {/* Customer Information */}
              <div className="bg-white rounded-lg md:rounded-2xl shadow-lg p-6 md:p-8">
                <h2 className="text-xl md:text-2xl font-black text-black mb-4 md:mb-6">
                  Customer Information
                </h2>
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="block text-sm md:text-base text-black font-bold mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className={`w-full px-3 md:px-4 py-2.5 md:py-3 rounded-lg border-2 transition-all text-black text-sm md:text-base focus:outline-none focus:border-red-600 ${
                        errors.name
                          ? "border-red-600 bg-red-50"
                          : "border-gray-300 bg-gray-50"
                      }`}
                    />
                    {errors.name && (
                      <p className="text-red-600 text-xs md:text-sm mt-1">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="checkout-phone"
                        className="block text-sm md:text-base text-black font-bold mb-2"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="checkout-phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="03XX XXXXXXX"
                        className={`w-full px-3 md:px-4 py-2.5 md:py-3 rounded-lg border-2 transition-all text-black text-sm md:text-base focus:outline-none focus:border-red-600 ${
                          errors.phone
                            ? "border-red-600 bg-red-50"
                            : "border-gray-300 bg-gray-50"
                        }`}
                      />
                      {errors.phone && (
                        <p className="text-red-600 text-xs md:text-sm mt-1">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-whatsapp"
                        className="block text-sm md:text-base text-black font-bold mb-2"
                      >
                        WhatsApp Number{" "}
                        <span className="text-gray-500 font-normal text-xs">
                          (Optional)
                        </span>
                      </label>
                      <input
                        id="checkout-whatsapp"
                        type="tel"
                        name="whatsapp"
                        value={formData.whatsapp}
                        onChange={handleChange}
                        placeholder="Same as phone if empty"
                        className={`w-full px-3 md:px-4 py-2.5 md:py-3 rounded-lg border-2 transition-all text-black text-sm md:text-base focus:outline-none focus:border-red-600 ${
                          errors.whatsapp
                            ? "border-red-600 bg-red-50"
                            : "border-gray-300 bg-gray-50"
                        }`}
                      />
                      {errors.whatsapp && (
                        <p className="text-red-600 text-xs md:text-sm mt-1">
                          {errors.whatsapp}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Delivery Address */}
              <div className="bg-white rounded-lg md:rounded-2xl shadow-lg p-6 md:p-8">
                <h2 className="text-xl md:text-2xl font-black text-black mb-4 md:mb-6">
                  Delivery Address
                </h2>
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="checkout-address"
                      className="block text-sm md:text-base text-black font-bold mb-2"
                    >
                      Complete Delivery Address *
                    </label>
                    <input
                      id="checkout-address"
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="House / Flat No., Street, Block, Landmark"
                      className={`w-full px-3 md:px-4 py-2.5 md:py-3 rounded-lg border-2 transition-all text-black text-sm md:text-base focus:outline-none focus:border-red-600 ${
                        errors.address
                          ? "border-red-600 bg-red-50"
                          : "border-gray-300 bg-gray-50"
                      }`}
                    />
                    {errors.address && (
                      <p className="text-red-600 text-xs md:text-sm mt-1">
                        {errors.address}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-area"
                      className="block text-sm md:text-base text-black font-bold mb-2"
                    >
                      Area or City *
                    </label>
                    <input
                      id="checkout-area"
                      type="text"
                      name="area"
                      value={formData.area}
                      onChange={handleChange}
                      placeholder="e.g., Gulberg, Lahore"
                      className={`w-full px-3 md:px-4 py-2.5 md:py-3 rounded-lg border-2 transition-all text-black text-sm md:text-base focus:outline-none focus:border-red-600 ${
                        errors.area
                          ? "border-red-600 bg-red-50"
                          : "border-gray-300 bg-gray-50"
                      }`}
                    />
                    {errors.area && (
                      <p className="text-red-600 text-xs md:text-sm mt-1">
                        {errors.area}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-instructions"
                      className="block text-sm md:text-base text-black font-bold mb-2"
                    >
                      Additional Delivery Instructions{" "}
                      <span className="text-gray-500 font-normal text-xs">
                        (Optional)
                      </span>
                    </label>
                    <textarea
                      id="checkout-instructions"
                      name="instructions"
                      value={formData.instructions}
                      onChange={handleChange}
                      rows="3"
                      placeholder="Any special notes for the rider or kitchen..."
                      className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-lg border-2 border-gray-300 bg-gray-50 text-black text-sm md:text-base focus:outline-none focus:border-red-600 resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method - COD Only */}
              <div className="bg-white rounded-lg md:rounded-2xl shadow-lg p-6 md:p-8">
                <h2 className="text-xl md:text-2xl font-black text-black mb-4">
                  Payment Method
                </h2>
                <div className="flex items-center gap-3 p-4 border-2 border-green-600 bg-green-50 rounded-xl">
                  <Banknote
                    className="w-6 h-6 text-green-700 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold text-black text-sm md:text-base">
                      Cash on Delivery (COD)
                    </p>
                    <p className="text-xs md:text-sm text-gray-600">
                      Pay in cash when your order arrives at your doorstep.
                    </p>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="light-sweep-btn w-full py-4 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold text-base md:text-lg rounded-xl transition-all duration-300 shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                Place Order on WhatsApp - {formatPKR(total)}
              </motion.button>
            </form>
          </motion.div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="sticky top-20 bg-white rounded-lg md:rounded-2xl shadow-lg md:shadow-xl p-6 md:p-8">
              <h2 className="text-lg md:text-2xl font-black text-black mb-4 md:mb-6">
                Order Summary
              </h2>

              {/* Items */}
              <div className="max-h-96 overflow-y-auto mb-4 md:mb-6 pb-4 md:pb-6 border-b-2 border-gray-200 space-y-3">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-start gap-2 text-sm md:text-base"
                  >
                    <div>
                      <p className="font-bold text-black">{item.name}</p>
                      <p className="text-xs md:text-sm text-gray-600">
                        Qty: {item.quantity || 1} × {formatPKR(item.price)}
                      </p>
                    </div>
                    <p className="font-bold text-red-600 flex-shrink-0">
                      {formatPKR(item.price * (item.quantity || 1))}
                    </p>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-2 md:space-y-3 mb-6">
                <div className="flex justify-between text-gray-700 text-sm md:text-base">
                  <span>Subtotal</span>
                  <span className="font-bold">{formatPKR(subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-700 text-sm md:text-base">
                  <span>Delivery Charges</span>
                  <span className="font-bold">
                    {deliveryFee === 0 ? (
                      <span className="text-green-600">Free</span>
                    ) : (
                      formatPKR(deliveryFee)
                    )}
                  </span>
                </div>
              </div>

              {/* Final Total */}
              <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-3 md:p-4">
                <div className="flex justify-between items-center gap-2">
                  <span className="text-sm md:text-lg font-black text-black">
                    Grand Total
                  </span>
                  <span className="text-2xl md:text-3xl font-black text-red-600 light-sweep-price px-1 rounded">
                    {formatPKR(total)}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
