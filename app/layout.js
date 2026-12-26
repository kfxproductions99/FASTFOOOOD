import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";

export const metadata = {
  title: "Restaurant Menu & Online Ordering",
  description:
    "Browse freshly prepared fried chicken, burgers, wraps, sides, and drinks. Order easily online with Cash on Delivery.",
  keywords:
    "fried chicken, chicken burgers, chicken wraps, fast food, online ordering, cash on delivery, restaurant menu",
  openGraph: {
    title: "Restaurant Menu & Online Ordering",
    description:
      "Freshly prepared fried chicken, burgers, wraps, sides, and drinks with Cash on Delivery.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Restaurant Menu & Online Ordering",
    description: "Browse the menu and order with Cash on Delivery.",
  },
  robots: "index, follow",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link
          rel="preload"
          as="image"
          href="/menu/Buffalo_chicken_burger_with_sauce_011a251f9a.jpeg"
        />
      </head>
      <body>
        <CartProvider>
          <Navbar />
          <main className="pt-[57px] sm:pt-[65px]">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
