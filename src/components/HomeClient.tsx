"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Icon } from "./Icon";
import { StampBadge } from "./StampBadge";
import { CompareSlider } from "./CompareSlider";
import { ProductCard } from "./ProductCard";
import { STATIC_PRODUCTS } from "@/lib/products";
import { BLOG_POSTS } from "@/data/blog";

const TAB_SLUGS = {
  featured: [
    "branded-tautliners",
    "safari-tents",
    "bakkie-and-smart-covers",
    "vaccination-tents",
  ],
  tents: ["safari-tents", "cottage-tents", "vaccination-tents", "branded-tents"],
  covers: [
    "branded-tautliners",
    "plain-tautliners",
    "boat-covers",
    "bakkie-and-smart-covers",
  ],
} as const;

type TabKey = keyof typeof TAB_SLUGS;

const QUOTES = [
  {
    text: "Exceptional quality and timely delivery, every time!",
    author: "John S, Gweru",
  },
  {
    text: "Power Seven's products never fail to impress with their durability.",
    author: "Sarah L, Bulawayo",
  },
  {
    text: "Reliable, professional, and a pleasure to work with!",
    author: "David M, Harare",
  },
];

const BIG_FIVE = [
  {
    num: "01",
    icon: "badge-check",
    title: "Branding",
    body: "Every product bears our LABEL stickers and embedded logo, a testament to our unwavering commitment to quality and brand integrity.",
  },
  {
    num: "02",
    icon: "truck",
    title: "Delivery",
    body: "We always aim to meet and exceed delivery expectations of our customers.",
  },
  {
    num: "03",
    icon: "heart",
    title: "Customer Satisfaction",
    body: "We prioritize ethical practices, respect, and customer satisfaction. Leveraging technology, we strive for excellence, creating enduring value.",
  },
  {
    num: "04",
    icon: "warehouse",
    title: "Distribution",
    body: "Ample stock in Harare and Bulawayo ensures swift turnaround. Orders to other areas dispatched overnight via trusted transport partners, while reliable agents handle exports.",
  },
  {
    num: "05",
    icon: "tag",
    title: "Price Promise",
    body: "We guarantee the best prices, continuously ensuring unbeatable value. If you happen to find a lower price elsewhere, we'll beat it.",
  },
];

export function HomeClient() {
  const [tab, setTab] = useState<TabKey>("featured");
  const [quoteIdx, setQuoteIdx] = useState(0);
  const quotesRef = useRef<HTMLDivElement>(null);

  const bySlug = new Map(STATIC_PRODUCTS.map((p) => [p.slug, p]));
  const activeProducts = TAB_SLUGS[tab]
    .map((s) => bySlug.get(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const goQuote = (next: number) => {
    const idx = (next + QUOTES.length) % QUOTES.length;
    setQuoteIdx(idx);
    const box = quotesRef.current;
    if (box) {
      const items = box.querySelectorAll<HTMLElement>(".q");
      if (items[idx] && items[0]) {
        box.scrollTo({
          left: items[idx].offsetLeft - items[0].offsetLeft,
          behavior: "smooth",
        });
      }
    }
  };

  const leadPost = BLOG_POSTS[0];
  const sidePosts = BLOG_POSTS.slice(1);

  return (
    <>
      <section className="split-hero">
        <Link className="split-hero__p split-hero__p--txt" href="/truck-branding">
          <img
            src="/img/truck-full-wrap.jpg"
            alt="Truck and trailers with a full elephant wrap"
            loading="eager"
          />
        </Link>
        <div className="split-hero__txt split-hero__txt--half rv">
          <h1 className="d-xl">Power in every product. Built to last.</h1>
          <p className="b-lg">
            From tents and covers to industrial solutions. Strength and durability you can count on.
          </p>
          <div className="row">
            <Link className="ps-btn ps-btn--light" href="/shop">
              Shop now <Icon name="arrow-right" size={16} />
            </Link>
            <Link className="ps-btn ps-btn--ghost" href="/contact">
              Request a quote
            </Link>
          </div>
        </div>
        <Link className="split-hero__p split-hero__p--side" href="/products/safari-tents">
          <img
            src="/img/safari-tent-savanna.jpg"
            alt="Safari tent on open grassland"
            loading="eager"
          />
          <span className="split-hero__cap">
            Safari Tents <Icon name="arrow-up-right" size={16} />
          </span>
        </Link>
        <div className="split-hero__stamp">
          <StampBadge />
        </div>
      </section>

      <div className="ps-marquee" aria-hidden="true">
        <div className="ps-marquee__track">
          {[0, 1].map((dup) => (
            <div key={dup} style={{ display: "contents" }}>
              <span className="ps-marquee__item">
                Built to last<span className="ps-marquee__dot" />
              </span>
              <span className="ps-marquee__item">
                Canvas &amp; PVC since 2002<span className="ps-marquee__dot" />
              </span>
              <span className="ps-marquee__item">
                Made in Bulawayo &amp; Harare<span className="ps-marquee__dot" />
              </span>
              <span className="ps-marquee__item">
                Ample stock, swift turnaround<span className="ps-marquee__dot" />
              </span>
              <span className="ps-marquee__item">
                We&apos;ll beat any lower price<span className="ps-marquee__dot" />
              </span>
            </div>
          ))}
        </div>
      </div>

      <section className="sec">
        <div className="wrap">
          <div className="railhead">
            <div className="tabs" role="tablist" aria-label="Product sets">
              {(["featured", "tents", "covers"] as TabKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  className="tab"
                  role="tab"
                  aria-selected={tab === key}
                  onClick={() => setTab(key)}
                >
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </button>
              ))}
            </div>
            <Link className="lnk" href="/shop">
              Shop all {STATIC_PRODUCTS.length} products <Icon name="arrow-right" size={16} />
            </Link>
          </div>
          <div className="tiles" role="tabpanel">
            {activeProducts.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      <div className="panels">
        <Link className="panel rv" href="/shop?cat=Tents">
          <img src="/img/safari-tent-savanna.jpg" alt="Safari tents" loading="lazy" />
          <span className="panel__v">tents</span>
          <span className="panel__b">
            <span className="ps-btn ps-btn--light ps-btn--sm">Shop tents</span>
            <span className="panel__n">8 products</span>
          </span>
        </Link>
        <Link className="panel rv" href="/shop?cat=Transport+%26+Covering">
          <img src="/img/truck-plain-tautliner.webp" alt="Transport covers" loading="lazy" />
          <span className="panel__v">covers</span>
          <span className="panel__b">
            <span className="ps-btn ps-btn--light ps-btn--sm">Shop covers</span>
            <span className="panel__n">7 products</span>
          </span>
        </Link>
        <Link className="panel rv" href="/shop?cat=Outdoor+%26+Leisure">
          <img src="/img/camping-tent-dusk.webp" alt="Outdoor camping gear" loading="lazy" />
          <span className="panel__v">outdoor</span>
          <span className="panel__b">
            <span className="ps-btn ps-btn--light ps-btn--sm">Shop outdoor</span>
            <span className="panel__n">11 products</span>
          </span>
        </Link>
      </div>
      <div className="wrap panels__more">
        <span className="b-sm mut">Also in the range:</span>
        <Link className="lnk" href="/shop?cat=Farming">
          Farming (4) <Icon name="arrow-right" size={16} />
        </Link>
        <Link className="lnk" href="/shop?cat=Mining+%26+Industrial">
          Mining &amp; Industrial (4) <Icon name="arrow-right" size={16} />
        </Link>
      </div>

      <section className="sec">
        <div className="wrap">
          <Link className="edimg rv" href="/truck-branding" style={{ display: "block" }}>
            <img
              src="/img/large-format-print.jpg"
              alt="Large-format printer printing a banner"
              loading="lazy"
            />
            <span className="edimg__cap">
              Printed in house for Branded Tautliners <Icon name="arrow-up-right" size={16} />
            </span>
          </Link>
          <div className="ed">
            <div className="ed__l rv">
              <h2 className="d-md caps">Zimbabwe&apos;s go-to source for canvas and PVC.</h2>
              <Link className="lnk" href="/about" style={{ justifySelf: "start" }}>
                About Power Seven <Icon name="arrow-right" size={16} />
              </Link>
            </div>
            <div className="ed__r rv">
              <p className="b-lg mut">
                For over two decades, Power Seven Canvas and Industrial has been Zimbabwe&apos;s
                go-to source for high-quality canvas and PVC. We offer durable tents,
                weather-resistant tarpaulins, custom bakkie covers, shaft sinking suits, and more
                for events, industry, and everyday use.
              </p>
              <p className="b-lg mut">
                We serve both businesses and individuals with ISO-certified quality from our
                advanced factories.
              </p>
              <p className="b-lg mut">
                Power Seven Investments was first established in Bulawayo in 2002 and opened a
                second factory unit in Harare in 2012.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="feat">
        <div className="feat__l rv">
          <CompareSlider />
        </div>
        <div className="feat__r rv">
          <div className="feat__stamp">
            <StampBadge light />
          </div>
          <h2 className="d-md" style={{ maxWidth: "10ch" }}>
            Branded Tautliners
          </h2>
          <p className="b-lg mut" style={{ maxWidth: "40ch" }}>
            Drag across the photo to see a plain curtain become a full wrap. Your artwork, printed
            on premium PVC.
          </p>
          <div className="acc">
            <details open>
              <summary>
                <span>
                  <Icon name="shield-check" size={18} />
                  Premium 900gsm PVC
                </span>
                <Icon name="plus" className="ps-icon pm" size={18} />
              </summary>
              <p>
                Engineered for superior strength, durability, and long-term performance in
                demanding transport conditions.
              </p>
            </details>
            <details>
              <summary>
                <span>
                  <Icon name="sun" size={18} />
                  UV Glaze Coating
                </span>
                <Icon name="plus" className="ps-icon pm" size={18} />
              </summary>
              <p>
                Prevents color fading, cracking, and material degradation, while keeping a
                professional branded appearance.
              </p>
            </details>
            <details>
              <summary>
                <span>
                  <Icon name="layers" size={18} />
                  Defender Mesh
                </span>
                <Icon name="plus" className="ps-icon pm" size={18} />
              </summary>
              <p>
                Internal mesh reinforcement with heavy-duty buckles and tensioning systems to
                secure cargo throughout transit.
              </p>
            </details>
          </div>
          <div className="row">
            <Link className="ps-btn ps-btn--accent" href="/contact?subject=Request+a+Quote&product=Branded+Tautliners">
              <Icon name="file-text" size={16} /> Get a quote
            </Link>
            <Link className="ps-btn ps-btn--light" href="/truck-branding">
              See truck branding <Icon name="arrow-right" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <div className="ps-marquee ps-marquee--light" aria-hidden="true">
        <div className="ps-marquee__track">
          {[0, 1].map((dup) => (
            <div key={dup} style={{ display: "contents" }}>
              {[
                "Tautliners",
                "Bakkie & tonneau covers",
                "Relief tents",
                "Safari tents",
                "PVC tarpaulins",
                "Boat covers",
                "Shaft sinking suits",
                "Truck branding",
              ].map((label) => (
                <span key={`${dup}-${label}`} className="ps-marquee__item">
                  {label}
                  <span className="ps-marquee__dot" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="sec">
        <div className="wrap">
          <div className="sechead">
            <h2 className="d-md">The Big 5</h2>
            <p className="b-lg mut">
              What every Power Seven order comes with, from the first quote to the day it arrives.
            </p>
          </div>
          <div className="pts">
            {BIG_FIVE.map((item) => (
              <div key={item.num} className="pt rv">
                <span className="pt__n" aria-hidden="true">
                  {item.num}
                </span>
                <Icon name={item.icon} size={24} />
                <h3 className="h-sm">{item.title}</h3>
                <p className="b-sm mut">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec--s" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="banner rv">
            <img src="/img/relief-tent-olive.jpg" alt="Olive relief tent" loading="lazy" />
            <div className="banner__txt">
              <h2 className="d-md">Relief &amp; emergency tents</h2>
              <p className="b-lg">
                Trusted by humanitarian organizations across Africa, for disaster response, refugee
                camps, and emergency situations.
              </p>
              <div className="row">
                <Link className="ps-btn ps-btn--light" href="/relief-tents">
                  View relief tents <Icon name="arrow-right" size={16} />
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

      <section className="sec paper">
        <div className="wrap">
          <div ref={quotesRef} className="quotes" tabIndex={0} aria-label="What clients say">
            {QUOTES.map((q, i) => (
              <figure key={i} className="q" style={{ margin: 0 }}>
                <Icon name="quote" size={28} />
                <blockquote>{q.text}</blockquote>
                <figcaption className="b-sm mut">{q.author}</figcaption>
              </figure>
            ))}
          </div>
          <div className="qnav">
            <div className="arrows">
              <button type="button" aria-label="Previous quote" onClick={() => goQuote(quoteIdx - 1)}>
                <Icon name="chevron-left" size={18} />
              </button>
            </div>
            <div className="qdots">
              {QUOTES.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Quote ${i + 1}`}
                  aria-current={quoteIdx === i ? "true" : undefined}
                  onClick={() => goQuote(i)}
                />
              ))}
            </div>
            <div className="arrows">
              <button type="button" aria-label="Next quote" onClick={() => goQuote(quoteIdx + 1)}>
                <Icon name="chevron-right" size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="jr rv">
            <div className="jr__top">
              <h2 className="h-lg">Power Seven Journal</h2>
              <div className="row">
                <div className="jr__cats">
                  <span className="chip">Manufacturing</span>
                  <span className="chip">Guides</span>
                  <span className="chip">Community</span>
                </div>
                <Link className="lnk" href="/blog">
                  Read all <Icon name="arrow-right" size={16} />
                </Link>
              </div>
            </div>
            <div className="jr__body">
              <Link className="jr__main" href={`/blog/${leadPost.slug}`}>
                <div className="stack">
                  <p className="cap mut">
                    {leadPost.category} · {leadPost.date} · {leadPost.readTime}
                  </p>
                  <h3 className="h-lg">{leadPost.title}</h3>
                  <p className="b mut">{leadPost.excerpt}</p>
                </div>
                <span className="more">
                  Read more <Icon name="arrow-right" size={16} />
                </span>
              </Link>
              <Link className="jr__img" href={`/blog/${leadPost.slug}`}>
                <img src={leadPost.image} alt={leadPost.title} loading="lazy" />
              </Link>
              <div className="jr__list">
                {sidePosts.map((post) => (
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
          </div>
        </div>
      </section>
    </>
  );
}
