import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopClient } from "@/components/ShopClient";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore the complete Power Seven Canvas & Industrial product catalogue.",
};

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="wrap sec"><p className="b mut">Loading products...</p></div>}>
      <ShopClient />
    </Suspense>
  );
}
