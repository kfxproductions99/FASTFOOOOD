import MenuClient from "@/components/MenuClient";

export const metadata = {
  title: "Menu - Online Food Ordering",
  description:
    "Browse our menu featuring crispy fried chicken, burgers, wraps, sides, and drinks priced in PKR.",
  openGraph: {
    title: "Menu - Online Food Ordering",
    description: "Explore our fresh menu and order with Cash on Delivery.",
  },
};

export default function Menu() {
  return <MenuClient />;
}
