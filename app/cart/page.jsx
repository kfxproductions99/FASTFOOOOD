import CartClient from "@/components/CartClient";

export const metadata = {
  title: "Shopping Cart",
  description:
    "Review and manage your order items, adjust quantities, and proceed to checkout.",
  openGraph: {
    title: "Your Cart",
    description: "Review your selected dishes and proceed to checkout.",
  },
};

export default function Cart() {
  return <CartClient />;
}
