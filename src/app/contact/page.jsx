import ContactHero from "@/sections/ContactHero";
import Contact from "@/sections/ContactUs";

export const metadata = {
  title: "Contact Monfort | Sink Manufacturer in Bawana, Delhi",
  description:
    "Call or WhatsApp Monfort for kitchen sink enquiries, bulk orders and dealer partnerships. Visit us at Sector-3, Bawana Industrial Area, Delhi.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <Contact />
    </>
  );
}
