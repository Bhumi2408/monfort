import AboutHero from "@/sections/AboutHero";
import AboutStory from "@/sections/AboutStory";
import AboutValues from "@/sections/AboutValues";
import AboutJourney from "@/sections/AboutJourney";
import AboutCTA from "@/sections/AboutCTA";

export const metadata = {
  title: "About Monfort | Kitchen Sink Manufacturer Since 2000",
  description:
    "Monfort has made kitchen sinks and bathroom accessories at its Bawana, Delhi unit since 2000, supplying 6,000+ dealers across India. Know our story.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutStory />
      <AboutValues />
      <AboutJourney />
      <AboutCTA />
    </>
  );
}
