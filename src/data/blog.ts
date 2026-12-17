export interface BlogPost {
  slug: string;
  title: string;
  category: "Manufacturing" | "Guides" | "Community";
  date: string;
  readTime: string;
  author: string;
  image: string;
  excerpt: string;
  paragraphs: string[];
  tags: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "art-of-canvas-manufacturing",
    title: "The Art of Canvas Manufacturing",
    category: "Manufacturing",
    date: "15 Jan 2025",
    readTime: "5 min read",
    author: "PSC Team",
    image: "/img/large-format-print.jpg",
    excerpt:
      "Discover the craftsmanship behind high-quality canvas products and what makes Power Seven Canvas stand out in the industry.",
    paragraphs: [
      "Discover the craftsmanship behind high-quality canvas products and what makes Power Seven Canvas stand out in the industry.",
      "At Power Seven Canvas & Industrial, we take pride in our meticulous manufacturing process. From selecting the finest materials to the final quality check, every step is designed to deliver excellence.",
      "Our team of skilled craftsmen bring decades of experience to each product, ensuring durability and reliability that our customers have come to expect.",
    ],
    tags: ["canvas", "manufacturing", "quality"],
  },
  {
    slug: "choosing-right-tarpaulin",
    title: "Choosing the Right Tarpaulin for Your Needs",
    category: "Guides",
    date: "10 Jan 2025",
    readTime: "7 min read",
    author: "PSC Team",
    image: "/img/truck-plain-tautliner.webp",
    excerpt:
      "A comprehensive guide to selecting the perfect tarpaulin for various applications, from transport covering to agricultural use.",
    paragraphs: [
      "A comprehensive guide to selecting the perfect tarpaulin for various applications, from transport covering to agricultural use.",
      "Selecting the right tarpaulin can make all the difference in protecting your valuable assets. In this guide, we explore the different types of tarpaulins and their ideal applications.",
      "Whether you need heavy-duty PVC for industrial use or breathable canvas for agricultural purposes, understanding the specifications helps you make an informed decision.",
    ],
    tags: ["tarpaulin", "guide", "tips"],
  },
  {
    slug: "relief-tents-supporting-communities",
    title: "Relief Tents: Supporting Communities in Times of Need",
    category: "Community",
    date: "5 Jan 2025",
    readTime: "6 min read",
    author: "PSC Team",
    image: "/img/relief-tent-white.jpg",
    excerpt:
      "Learn how Power Seven Canvas contributes to humanitarian efforts through our durable and reliable relief tent solutions.",
    paragraphs: [
      "Learn how Power Seven Canvas contributes to humanitarian efforts through our durable and reliable relief tent solutions.",
      "When disaster strikes, having reliable shelter can mean the difference between life and death. At Power Seven Canvas, we are committed to providing high-quality relief tents that meet international humanitarian standards.",
      "Our relief tents are designed for quick deployment, durability, and comfort, ensuring affected communities have safe shelter during their most challenging times.",
    ],
    tags: ["relief", "humanitarian", "tents"],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
