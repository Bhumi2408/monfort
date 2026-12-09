import Products from "@/sections/Product";

export const metadata = {
  title: "Kitchen Sinks & Bathroom Accessories | Monfort",
  description:
    "Browse Monfort's full range of stainless steel kitchen sinks, taps, drainers, showers and premium bathroom accessories. Bulk orders and pan India delivery.",
  alternates: {
    canonical: "/products",
  },
};

export default function ProductsPage() {
  return <Products standalone />;
}
