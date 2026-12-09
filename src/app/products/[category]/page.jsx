import { notFound } from "next/navigation";
import { productCategories } from "@/data.js";
import CategoryPage from "@/sections/Category";
import MetallicGraniteSeries from "@/sections/Metallic_Granite_Series";

const QUARTZ_SINK_SLUG = "quartz-sink";

const metadataBySlug = {
  "indian-sink": {
    title: "Indian Kitchen Sink Manufacturer in Delhi | Monfort",
    description:
      "Durable stainless steel Indian kitchen sinks with a glossy finish, in single and double bowl designs. Made in Delhi, supplied to dealers across India.",
  },
  "handmade": {
    title: "Handmade Kitchen Sink Manufacturer | Monfort Delhi",
    description:
      "Handmade stainless steel kitchen sinks in Matt, Nano Black, Gold, Mirror and Rose Gold finishes. Buy direct from the Delhi manufacturer.",
  },
  "waterfall": {
    title: "Waterfall Kitchen Sink Manufacturer in Delhi | Monfort",
    description:
      "Designer waterfall kitchen sinks for modern kitchens, made from premium stainless steel. Bulk and dealer orders with pan India delivery.",
  },
  "premium-handmade": {
    title: "Premium Handmade Kitchen Sinks | Monfort Delhi",
    description:
      "Premium handmade stainless steel sinks with fine detailing and designer finishes, for kitchens where the sink is meant to stand out.",
  },
  "quartz-sink": {
    title: "Quartz Kitchen Sink Manufacturer in Delhi | Monfort",
    description:
      "Quartz kitchen sinks with a granite-like look, a stylish alternative to steel. Buy from Monfort, Delhi, with bulk orders and pan India delivery.",
  },
  "ptmt-taps": {
    title: "PTMT Taps Manufacturer in Delhi | Monfort",
    description:
      "Strong, lightweight PTMT taps for kitchens and bathrooms. Buy from Monfort, Delhi, for bulk, dealer and distributor orders across India.",
  },
};

export function generateStaticParams() {
  return [
    ...Object.keys(productCategories).map((category) => ({ category })),
    { category: QUARTZ_SINK_SLUG },
  ];
}

export async function generateMetadata({ params }) {
  const { category } = await params;
  return {
    ...metadataBySlug[category],
    alternates: {
      canonical: `/products/${category}`,
    },
  };
}

export default async function ProductCategoryPage({ params }) {
  const { category } = await params;

  if (category === QUARTZ_SINK_SLUG) {
    return <MetallicGraniteSeries backHref="/products/kitchen-sinks-manufacturer" />;
  }

  const selected = productCategories[category];

  if (!selected) {
    notFound();
  }

  return (
    <CategoryPage
      title={selected.title}
      description={selected.description}
      image={selected.image}
      imageFolder={selected.imageFolder}
      data={selected.data}
      sizeSpecs={selected.sizeSpecs}
      backHref={selected.backHref}
    />
  );
}
