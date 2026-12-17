import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopClient } from "@/components/ShopClient";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Browse Power Seven Canvas & Industrial products: tents, branded tautliners, tarpaulins, bakkie covers, boat covers, farming and mining protection.",
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="wrap sec"><p className="b mut">Loading products...</p></div>}>
      <ShopClient />
    </Suspense>
  );
}
