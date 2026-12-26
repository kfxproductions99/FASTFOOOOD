"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import {
  FREE_DELIVERY_THRESHOLD,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
  formatPKR,
} from "@/lib/currency";

export default function CallToAction() {
  return (
    <section className="py-20 px-4 bg-black overflow-hidden">
      <div className="max-w-5xl mx-auto">
        {/* Main CTA Container */}
        <div className="relative rounded-3xl overflow-hidden bg-linear-to-r from-red-600 to-red-700 p-8 sm:p-12 md:p-16 light-sweep-auto">
          {/* Decorative Elements */}
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-red-500 rounded-full opacity-20" />
          <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-yellow-400 rounded-full opacity-20" />

          {/* Content */}
          <div className="relative z-10 text-center text-white">
            {/* Main Heading */}
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black mb-4 leading-tight">
              Ready for Fresh & Crispy Food?
            </h2>

            {/* Subtitle */}
            <p className="text-base sm:text-lg md:text-xl text-red-100 mb-8 max-w-2xl mx-auto">
              Order now and get your meal delivered hot and fresh. Pay easily
              with Cash on Delivery!
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Link
                href="/menu"
                className="light-sweep-btn px-8 py-4 bg-white text-red-600 font-bold text-base sm:text-lg rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg"
              >
                Browse Menu
              </Link>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="light-sweep-btn inline-flex items-center justify-center gap-2 px-8 py-4 bg-yellow-400 text-black font-bold text-base sm:text-lg rounded-lg hover:bg-yellow-300 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
            </div>

            {/* Trust Badges */}
            <div className="mt-8 flex flex-wrap justify-center gap-4 sm:gap-6 text-xs sm:text-sm font-semibold">
              <span className="bg-white/15 px-4 py-2 rounded-full">
                Free Delivery Over {formatPKR(FREE_DELIVERY_THRESHOLD)}
              </span>
              <span className="bg-white/15 px-4 py-2 rounded-full">
                Fast Delivery
              </span>
              <span className="bg-white/15 px-4 py-2 rounded-full">
                Cash on Delivery
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
