"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "./Icon";
import { BLOG_POSTS, type BlogPost } from "@/data/blog";
import { fetchLiveBlogPosts } from "@/lib/products";

const CATS = ["all", "Manufacturing", "Guides", "Community"] as const;

export function BlogClient() {
  const [posts, setPosts] = useState<BlogPost[]>(BLOG_POSTS);
  const [cat, setCat] = useState<string>("all");

  useEffect(() => {
    let active = true;
    fetchLiveBlogPosts().then((live) => {
      if (active && live.length > 0) setPosts(live);
    });
    return () => {
      active = false;
    };
  }, []);

  const visible = posts.filter((p) => cat === "all" || p.category === cat);
  const lead = visible[0];
  const rest = visible.slice(1);

  return (
    <>
      <section className="sec" style={{ paddingTop: "clamp(32px, 4cqi, 64px)" }}>
        <div className="wrap">
          <div className="jr rv">
            <div className="jr__top">
              <h1 className="d-lg">Journal</h1>
              <div className="jr__cats">
                {CATS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className="chip"
                    aria-pressed={cat === c}
                    onClick={() => setCat(c)}
                  >
                    {c === "all" ? "All" : c}
                  </button>
                ))}
              </div>
            </div>

            {lead && (
              <div className="jr__body">
                <Link className="jr__main" href={`/blog/${lead.slug}`}>
                  <div className="stack">
                    <p className="cap mut">
                      {lead.category} · {lead.date} · {lead.readTime}
                    </p>
                    <h2 className="h-lg">{lead.title}</h2>
                    <p className="b mut">{lead.excerpt}</p>
                  </div>
                  <span className="more">
                    Read more <Icon name="arrow-right" size={16} />
                  </span>
                </Link>
                <Link className="jr__img" href={`/blog/${lead.slug}`}>
                  <img src={lead.image} alt={lead.title} loading="lazy" />
                </Link>
                <div className="jr__list">
                  {rest.map((post) => (
                    <Link key={post.slug} className="ji" href={`/blog/${post.slug}`}>
                      <div>
                        <p className="cap mut">
                          {post.category} · {post.date}
                        </p>
                        <h3 className="ji__t">{post.title}</h3>
                        <span className="more">
                          Read more <Icon name="arrow-right" size={16} />
                        </span>
                      </div>
                      <div className="ji__img">
                        <img src={post.image} alt={post.title} loading="lazy" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="sec--s" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="banner rv">
            <img src="/img/bakkie-awning.webp" alt="Pickup with canvas canopy" loading="lazy" />
            <div className="banner__txt">
              <h2 className="d-md">Questions about a product?</h2>
              <p className="b-lg">Our team in Harare and Bulawayo is happy to help you choose.</p>
              <div className="row">
                <Link className="ps-btn ps-btn--light" href="/contact">
                  Get in touch <Icon name="arrow-right" size={16} />
                </Link>
                <a
                  className="ps-btn ps-btn--ghost"
                  href="https://wa.me/263783836348"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="message-circle" size={16} /> WhatsApp us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
