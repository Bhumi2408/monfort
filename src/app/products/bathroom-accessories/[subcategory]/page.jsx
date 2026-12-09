import { notFound } from "next/navigation";
import { bathroomAccessories } from "@/data.js";
import AccessoryCategoryPage from "@/sections/AccessoryCategory";

const metadataBySlug = {
  "drainer-jaali": {
    title: "Drainer (Jaali) Manufacturer in Delhi | Monfort",
    description:
      "Bathroom and kitchen drainers (jaali) built for efficient water drainage and a clean finish. Buy from Monfort, Delhi; bulk and dealer orders welcome.",
  },
  "health-faucets": {
    title: "Health Faucet Manufacturer in Delhi | Monfort",
    description:
      "Durable health faucets for modern bathrooms, made by Monfort in Delhi. Wholesale, dealer and bulk orders with delivery across India.",
  },
  "jet-spray": {
    title: "Jet Spray Manufacturer in Delhi | Monfort",
    description:
      "Reliable bathroom jet sprays from Monfort, Delhi. Buy direct from the manufacturer for dealer, bulk and project requirements across India.",
  },
  "soap-dispenser": {
    title: "Soap Dispenser Manufacturer in Delhi | Monfort",
    description:
      "Stylish soap dispensers for homes, hotels and offices. Buy from Monfort, Delhi, with bulk orders and delivery across India.",
  },
  "overhead-shower": {
    title: "Overhead Shower Manufacturer in Delhi | Monfort",
    description:
      "Overhead showers for a comfortable everyday bath, made by Monfort in Delhi. Dealer, bulk and project orders with pan India delivery.",
  },
  "towel-ring-rack": {
    title: "Towel Ring, Rack & Rod Manufacturer | Monfort Delhi",
    description:
      "Towel rings, racks and rods for neat bathroom storage. Buy direct from Monfort, Delhi, for homes, dealers and bulk projects.",
  },
  "brass-taps": {
    title: "Brass Taps Manufacturer in Delhi | Monfort",
    description:
      "Long-lasting brass taps for kitchens and bathrooms, made by Monfort in Delhi. Wholesale and bulk orders with pan India delivery.",
  },
  "acrylic-accessories": {
    title: "Acrylic Bathroom Accessories Manufacturer | Monfort",
    description:
      "Acrylic bathroom accessories to match your bathroom style, from Monfort, Delhi. Buy direct for dealer, bulk and project requirements.",
  },
};

export function generateStaticParams() {
  return Object.keys(bathroomAccessories).map((subcategory) => ({
    subcategory,
  }));
}

export async function generateMetadata({ params }) {
  const { subcategory } = await params;
  return {
    ...metadataBySlug[subcategory],
    alternates: {
      canonical: `/products/bathroom-accessories/${subcategory}`,
    },
  };
}

export default async function BathroomAccessorySubcategoryPage({ params }) {
  const { subcategory } = await params;
  const selected = bathroomAccessories[subcategory];

  if (!selected) {
    notFound();
  }

  return (
    <AccessoryCategoryPage
      title={selected.title}
      description={selected.description}
      image={selected.image}
      items={selected.items}
      textOnly={selected.textOnly}
    />
  );
}
