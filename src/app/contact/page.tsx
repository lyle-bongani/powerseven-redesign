import { Suspense } from "react";
import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Request a quote or visit Power Seven Canvas & Industrial in Harare (Mt Hampden) and Bulawayo (Belmont).",
};

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="wrap sec"><p className="b mut">Loading contact form...</p></div>}>
      <ContactClient />
    </Suspense>
  );
}
