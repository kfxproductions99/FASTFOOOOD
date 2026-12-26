import Hero from "@/components/Hero";
import BestSellers from "@/components/BestSellers";
import WhyChooseUs from "@/components/WhyChooseUs";
import SpecialOffer from "@/components/SpecialOffer";
import CustomerReviews from "@/components/CustomerReviews";
import CallToAction from "@/components/CallToAction";

export const metadata = {
  title: "Home - Restaurant Menu & Online Ordering",
  description:
    "Enjoy crispy fried chicken, burgers, wraps, sides, and drinks made fresh daily. Order online with Cash on Delivery.",
  openGraph: {
    title: "Restaurant Menu & Online Ordering",
    description:
      "Fresh, crispy, and delicious food delivered to your door. Cash on Delivery available.",
    type: "website",
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <BestSellers />
      <WhyChooseUs />
      <SpecialOffer />
      <CustomerReviews />
      <CallToAction />
    </>
  );
}
