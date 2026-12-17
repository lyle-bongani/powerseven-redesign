import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { CompareSlider } from "@/components/CompareSlider";
import { ProductCard } from "@/components/ProductCard";
import { STATIC_PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Truck Branding",
  description:
    "Full wraps and branded tautliner curtains printed in-house on premium 900gsm PVC with UV glaze coating and defender mesh.",
};

export default function TruckBrandingPage() {
  const bySlug = new Map(STATIC_PRODUCTS.map((p) => [p.slug, p]));
  const transportProducts = [
    "branded-tautliners",
    "plain-tautliners",
    "tipper-covers",
    "pvc-tarpaulins",
  ]
    .map((s) => bySlug.get(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <section className="split-hero split-hero--short">
        <div className="split-hero__panel split-hero__panel--deep rv">
          <h1 className="d-lg">Truck branding</h1>
          <p className="b-lg mut" style={{ maxWidth: "40ch" }}>
            Boost brand visibility on the move. Full wraps and branded curtains printed on premium
            900gsm PVC, made to fit your fleet.
          </p>
          <div className="row">
            <Link
              className="ps-btn ps-btn--accent"
              href="/contact?subject=Request+a+Quote&product=Branded+Tautliners"
            >
              <Icon name="file-text" size={16} /> Get a quote
            </Link>
            <Link className="ps-btn ps-btn--ghost" href="/products/branded-tautliners">
              Branded Tautliners
            </Link>
          </div>
        </div>
        <div className="split-hero__p">
          <img
            src="/img/truck-full-wrap.jpg"
            alt="Truck with a full elephant wrap"
            loading="eager"
          />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="railhead">
            <h2 className="d-md" style={{ maxWidth: "16ch" }}>
              Drag to compare.
            </h2>
          </div>
          <CompareSlider wide showToggle />
          <div className="pts pts--3">
            <div className="pt rv">
              <Icon name="shield-check" size={24} />
              <h3 className="h-sm">Premium 900gsm PVC</h3>
              <p className="b-sm mut">
                Engineered for superior strength, durability, and long-term performance in
                demanding transport conditions.
              </p>
            </div>
            <div className="pt rv">
              <Icon name="sun" size={24} />
              <h3 className="h-sm">UV Glaze Coating</h3>
              <p className="b-sm mut">
                Prevents color fading, cracking, and material degradation, while keeping a
                professional branded appearance.
              </p>
            </div>
            <div className="pt rv">
              <Icon name="layers" size={24} />
              <h3 className="h-sm">Defender Mesh</h3>
              <p className="b-sm mut">
                Internal mesh reinforcement with heavy-duty buckles and tensioning systems to
                secure cargo throughout transit.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="ps-marquee" aria-hidden="true">
        <div className="ps-marquee__track">
          {[0, 1].map((dup) => (
            <div key={dup} style={{ display: "contents" }}>
              {["Full wraps", "Branded curtains", "900gsm PVC", "UV glaze coating", "Defender mesh"].map(
                (label) => (
                  <span key={`${dup}-${label}`} className="ps-marquee__item">
                    {label}
                    <span className="ps-marquee__dot" />
                  </span>
                )
              )}
            </div>
          ))}
        </div>
      </div>

      <section className="sec">
        <div className="wrap">
          <Link className="edimg rv" href="/contact" style={{ display: "block" }}>
            <img
              src="/img/large-format-print.jpg"
              alt="Large-format printer printing a banner"
              loading="lazy"
            />
            <span className="edimg__cap">
              Send us your artwork <Icon name="arrow-up-right" size={16} />
            </span>
          </Link>
          <div className="ed">
            <div className="ed__l rv">
              <h2 className="d-md caps">Your artwork, printed on premium PVC.</h2>
            </div>
            <div className="ed__r rv">
              <p className="b-lg mut">
                Elevate your brand presence with our custom Branded Tautliners. Crafted from
                premium PVC with a durable grammage of 900gsm to 1000gsm, these high-quality
                tautliners offer exceptional longevity and protection for transported goods.
              </p>
              <p className="b-lg mut">
                What sets our tautliners apart is the option for high-resolution digital graphics,
                ensuring your brand message stands out with a gloss varnish finish that lasts 5-8
                years. For added security, an anti-theft defender mesh wire is seamlessly
                integrated, safeguarding against any attempts of tampering during transit.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec paper">
        <div className="wrap">
          <div className="railhead">
            <h2 className="h-lg">Transport &amp; covering</h2>
            <Link className="lnk" href="/shop?cat=Transport+%26+Covering">
              View all <Icon name="arrow-right" size={16} />
            </Link>
          </div>
          <div className="tiles">
            {transportProducts.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
