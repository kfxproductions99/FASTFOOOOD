import OffersClient from "@/components/OffersClient";

export const metadata = {
  title: "Special Offers & Deals",
  description:
    "Check out exclusive limited-time deals and combo offers priced in PKR. Order online with Cash on Delivery.",
  openGraph: {
    title: "Special Offers & Deals",
    description: "Exclusive deals and limited-time food offers in PKR.",
  },
};

export default function Offers() {
  return <OffersClient />;
}
