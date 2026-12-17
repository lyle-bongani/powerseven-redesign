import type { Metadata } from "next";
import { BlogClient } from "@/components/BlogClient";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Manufacturing insights, tarpaulin buying guides, and humanitarian relief tent stories from Power Seven Canvas & Industrial.",
};

export default function BlogPage() {
  return <BlogClient />;
}
