import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { ProductCard } from "@/components/ProductCard";
import { STATIC_PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Relief & Emergency Tents",
  description:
    "Humanitarian and emergency relief tents manufactured by Power Seven Canvas & Industrial for disaster response across Africa.",
};

export default function ReliefTentsPage() {
  const bySlug = new Map(STATIC_PRODUCTS.map((p) => [p.slug, p]));
  const tentProducts = [
    "vaccination-tents",
    "branded-tents",
    "safari-tents",
    "cottage-tents",
  ]
    .map((s) => bySlug.get(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <section className="img-hero">
        <img src="/img/relief-tent-blue.webp" alt="Blue humanitarian aid tent" loading="eager" />
        <div className="img-hero__txt rv">
          <h1 className="d-xl">Relief &amp; emergency tents</h1>
          <p className="b-lg">
            Trusted by humanitarian organizations across Africa. Durable shelter for disaster
            response, refugee camps, and emergency situations.
          </p>
          <div className="row" style={{ justifyContent: "center" }}>
            <Link
              className="ps-btn ps-btn--light"
              href="/contact?subject=Request+a+Quote&product=Relief+Tents"
            >
              Request a quote <Icon name="arrow-right" size={16} />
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
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="ed" style={{ paddingTop: 0 }}>
            <div className="ed__l rv">
              <h2 className="d-md caps">Shelter when it matters most.</h2>
              <Link
                className="lnk"
                href="/blog/relief-tents-supporting-communities"
                style={{ justifySelf: "start" }}
              >
                Read the full article <Icon name="arrow-right" size={16} />
              </Link>
            </div>
            <div className="ed__r rv">
              <p className="b-lg mut">
                When disaster strikes, having reliable shelter can mean the difference between life
                and death. At Power Seven Canvas, we are committed to providing high-quality relief
                tents that meet international humanitarian standards.
              </p>
              <p className="b-lg mut">
                Our relief tents are designed for quick deployment, durability, and comfort,
                ensuring affected communities have safe shelter during their most challenging
                times.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec--s" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="mosaic rv">
            <figure>
              <img src="/img/relief-tent-olive.jpg" alt="Emergency Relief Tent" loading="lazy" />
              <figcaption>Emergency Relief Tent</figcaption>
            </figure>
            <figure>
              <img src="/img/relief-tent-white.jpg" alt="Disaster Response Shelter" loading="lazy" />
              <figcaption>Disaster Response Shelter</figcaption>
            </figure>
            <figure>
              <img src="/img/relief-tent-blue.webp" alt="Humanitarian Aid Tent" loading="lazy" />
              <figcaption>Humanitarian Aid Tent</figcaption>
            </figure>
            <figure>
              <img src="/img/relief-tent-khaki.webp" alt="Field Hospital Tent" loading="lazy" />
              <figcaption>Field Hospital Tent</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="sec paper">
        <div className="wrap">
          <div className="railhead">
            <h2 className="h-lg">Tents for field and event use</h2>
            <Link className="lnk" href="/shop?cat=Tents">
              View all tents <Icon name="arrow-right" size={16} />
            </Link>
          </div>
          <div className="tiles">
            {tentProducts.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="sec--s">
        <div className="wrap">
          <div className="banner rv">
            <img src="/img/relief-tent-khaki.webp" alt="Field relief tent" loading="lazy" />
            <div className="banner__txt">
              <h2 className="d-md">Planning a response?</h2>
              <p className="b-lg">
                Tell us how many tents you need, where, and by when. Ample stock in Harare and
                Bulawayo ensures swift turnaround.
              </p>
              <div className="row">
                <Link
                  className="ps-btn ps-btn--light"
                  href="/contact?subject=Request+a+Quote&product=Relief+Tents"
                >
                  Request a quote <Icon name="arrow-right" size={16} />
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
