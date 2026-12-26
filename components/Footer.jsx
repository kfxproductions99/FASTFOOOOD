"use client";

import Link from "next/link";
import { Banknote, MessageCircle, UtensilsCrossed } from "lucide-react";
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from "@/lib/currency";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8 md:mb-10">
          {/* Neutral Brand Placeholder */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center shadow-md">
                <UtensilsCrossed
                  className="w-5 h-5 text-white"
                  aria-hidden="true"
                />
              </div>
              <span className="text-lg font-bold text-white">
                Online Food Ordering
              </span>
            </div>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-xs">
              Freshly prepared fried chicken, burgers, wraps, sides, and drinks
              delivered hot with Cash on Delivery.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base sm:text-lg font-bold mb-3 md:mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-gray-400 hover:text-red-500 transition-colors text-xs sm:text-sm"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/menu"
                  className="text-gray-400 hover:text-red-500 transition-colors text-xs sm:text-sm"
                >
                  Menu
                </Link>
              </li>
              <li>
                <Link
                  href="/offers"
                  className="text-gray-400 hover:text-red-500 transition-colors text-xs sm:text-sm"
                >
                  Offers
                </Link>
              </li>
              <li>
                <Link
                  href="/cart"
                  className="text-gray-400 hover:text-red-500 transition-colors text-xs sm:text-sm"
                >
                  Cart
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-400 hover:text-red-500 transition-colors text-xs sm:text-sm"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* WhatsApp Ordering */}
          <div>
            <h4 className="text-base sm:text-lg font-bold mb-3 md:mb-4">
              Order via WhatsApp
            </h4>
            <p className="text-gray-400 text-xs sm:text-sm mb-4">
              Need help with your order? Reach us directly on WhatsApp.
            </p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="light-sweep-btn inline-flex items-center gap-2 px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white font-bold text-sm rounded-lg transition-colors shadow-lg"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              {WHATSAPP_DISPLAY}
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-gray-400">
          <p>© {currentYear} All rights reserved.</p>
          <div className="inline-flex items-center gap-2 text-gray-300 font-semibold">
            <Banknote className="w-4 h-4 text-green-500" aria-hidden="true" />
            <span>Cash on Delivery (COD)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
