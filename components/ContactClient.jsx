"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from "@/lib/currency";

export default function ContactClient() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Your name is required";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Your phone number is required";
    } else if (formData.phone.replace(/\D/g, "").length < 10) {
      newErrors.phone = "Please enter a valid phone number";
    }

    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
      setFormData({ name: "", phone: "", email: "", message: "" });
      setTimeout(() => setSubmitted(false), 6000);
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header Banner */}
      <section className="bg-gradient-to-r from-red-600 to-red-700 text-white py-12 md:py-16 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mb-3">
            Contact Us
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-red-100">
            Have a question or feedback? Send us a message or reach out directly
            on WhatsApp.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-10 md:py-16 px-4 md:px-8">
        <div className="max-w-3xl mx-auto space-y-8">
          {/* Contact Form Card */}
          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-10 border border-gray-100">
            <h2 className="text-2xl sm:text-3xl font-black text-black mb-2">
              Send a <span className="text-red-600">Message</span>
            </h2>
            <p className="text-gray-600 text-sm sm:text-base mb-6">
              Fill out the form below and we will get back to you as soon as
              possible.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-black font-bold mb-1.5 text-sm md:text-base"
                >
                  Your Name *
                </label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className={`w-full px-4 py-3 rounded-lg border-2 transition-all text-black focus:outline-none text-sm md:text-base ${
                    errors.name
                      ? "border-red-600 bg-red-50"
                      : "border-gray-300 focus:border-red-600 bg-gray-50 focus:bg-white"
                  }`}
                />
                {errors.name && (
                  <p className="text-red-600 text-xs md:text-sm mt-1 font-semibold">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-black font-bold mb-1.5 text-sm md:text-base"
                >
                  Your Phone Number *
                </label>
                <input
                  type="tel"
                  id="contact-phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="03XX XXXXXXX"
                  className={`w-full px-4 py-3 rounded-lg border-2 transition-all text-black focus:outline-none text-sm md:text-base ${
                    errors.phone
                      ? "border-red-600 bg-red-50"
                      : "border-gray-300 focus:border-red-600 bg-gray-50 focus:bg-white"
                  }`}
                />
                {errors.phone && (
                  <p className="text-red-600 text-xs md:text-sm mt-1 font-semibold">
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* Email (optional) */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-black font-bold mb-1.5 text-sm md:text-base"
                >
                  Your Email{" "}
                  <span className="text-gray-500 font-normal text-xs">
                    (optional)
                  </span>
                </label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  className={`w-full px-4 py-3 rounded-lg border-2 transition-all text-black focus:outline-none text-sm md:text-base ${
                    errors.email
                      ? "border-red-600 bg-red-50"
                      : "border-gray-300 focus:border-red-600 bg-gray-50 focus:bg-white"
                  }`}
                />
                {errors.email && (
                  <p className="text-red-600 text-xs md:text-sm mt-1 font-semibold">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-black font-bold mb-1.5 text-sm md:text-base"
                >
                  Your Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows="5"
                  className={`w-full px-4 py-3 rounded-lg border-2 transition-all text-black focus:outline-none resize-none text-sm md:text-base ${
                    errors.message
                      ? "border-red-600 bg-red-50"
                      : "border-gray-300 focus:border-red-600 bg-gray-50 focus:bg-white"
                  }`}
                />
                {errors.message && (
                  <p className="text-red-600 text-xs md:text-sm mt-1 font-semibold">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="light-sweep-btn w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-3.5 rounded-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg text-sm md:text-base flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                Send Message
              </button>

              {submitted && (
                <div
                  className="flex items-start gap-2.5 bg-green-50 border-2 border-green-500 text-green-800 px-4 py-3.5 rounded-xl font-semibold text-xs sm:text-sm"
                  role="status"
                >
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-green-600 mt-0.5" />
                  <span>
                    Thank you! Your message has been received. You can also
                    reach us directly on WhatsApp for a faster response.
                  </span>
                </div>
              )}
            </form>
          </div>

          {/* Direct WhatsApp Contact Card */}
          <div className="bg-black text-white rounded-2xl p-6 sm:p-8 text-center shadow-xl light-sweep-auto">
            <h3 className="text-xl sm:text-2xl font-black mb-2">
              Chat With Us on WhatsApp
            </h3>
            <p className="text-gray-300 text-sm sm:text-base mb-5 max-w-md mx-auto">
              Prefer instant messaging? Contact us directly on WhatsApp for
              orders, questions, or feedback.
            </p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="light-sweep-btn inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-green-600 hover:bg-green-700 text-white font-bold text-base rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              WhatsApp {WHATSAPP_DISPLAY}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
