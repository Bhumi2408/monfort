import { notFound } from "next/navigation";
import { premiumAccessories } from "@/data.js";
import AccessoryCategoryPage from "@/sections/AccessoryCategory";

const metadataBySlug = {
  "brayston": {
    title: "Brayston Series Bathroom Accessories | Monfort",
    description:
      "Explore the Brayston series of premium stainless steel bathroom accessories from Monfort. Coordinated designs for a complete bathroom look.",
  },
  "technova": {
    title: "Technova Series Bathroom Accessories | Monfort",
    description:
      "Explore the Technova series of premium stainless steel bathroom accessories from Monfort. Modern designs for a coordinated bathroom.",
  },
};

export function generateStaticParams() {
  return Object.keys(premiumAccessories).map((series) => ({ series }));
}

export async function generateMetadata({ params }) {
  const { series } = await params;
  return {
    ...metadataBySlug[series],
    alternates: {
      canonical: `/products/premium-montfort-accessories/${series}`,
    },
  };
}

export default async function PremiumSeriesPage({ params }) {
  const { series } = await params;
  const selected = premiumAccessories[series];

  if (!selected) {
    notFound();
  }

  return (
    <AccessoryCategoryPage
      title={selected.title}
      description={selected.description}
      image={selected.image}
      items={selected.items}
      badge="Premium Montfort Accessories"
      backHref="/products/premium-montfort-accessories"
      backLabel="Back to Premium Accessories"
    />
  );
}
