import CheckoutClient from "@/components/CheckoutClient";

export const metadata = {
  title: "Checkout - Cash on Delivery",
  description:
    "Enter your delivery details and confirm your Cash on Delivery order on WhatsApp.",
  openGraph: {
    title: "Checkout - Cash on Delivery",
    description: "Complete your order and send it via WhatsApp.",
  },
};

export default function Checkout() {
  return <CheckoutClient />;
}
