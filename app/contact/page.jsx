import ContactClient from "@/components/ContactClient";

export const metadata = {
  title: "Contact Us",
  description:
    "Send us a message or reach out directly on WhatsApp for inquiries and feedback.",
  openGraph: {
    title: "Contact Us",
    description: "Reach out to us for inquiries and feedback.",
  },
};

export default function Contact() {
  return <ContactClient />;
}
