import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "About",
  description:
    "Over 21 years of canvas and PVC manufacturing excellence across Bulawayo (since 2002) and Harare (since 2012).",
};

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

export default function AboutPage() {
  return (
    <>
      <section className="split-hero split-hero--short">
        <div className="split-hero__p">
          <img src="/img/boat-cover.webp" alt="Grey boat cover on a trailer" loading="eager" />
        </div>
        <div className="split-hero__panel rv">
          <h1 className="d-lg">About Power Seven</h1>
          <p className="b-lg mut" style={{ maxWidth: "44ch" }}>
            Powerseven has over 21 years of hands-on experience in the manufacturing of
            high-quality canvas and PVC products. Our expertise spans industrial, commercial,
            transport, and relief solutions, built on durability, precision workmanship, and
            consistent performance.
          </p>
          <div className="row">
            <Link className="ps-btn ps-btn--ink" href="/shop">
              Browse products <Icon name="arrow-right" size={16} />
            </Link>
            <Link className="ps-btn ps-btn--line" href="/contact">
              Contact us
            </Link>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="ed" style={{ paddingTop: 0 }}>
            <div className="ed__l rv">
              <h2 className="d-md caps">Company overview</h2>
            </div>
            <div className="ed__r rv">
              <p className="b-lg mut">
                Power Seven Investments now trading as Power Seven Canvas and Industrial was first
                established in Bulawayo 2002 and started manufacturing Canvas and PVC products in
                2005 after successfully setting up the factory in Bulawayo.
              </p>
              <p className="b-lg mut">
                The Company set up another factory unit in Harare 2012, a move that has placed
                Power Seven in a strong position to achieve its vision of becoming the preferred
                partner in all sectors of the economy locally and regionally.
              </p>
              <p className="b-lg mut">
                We have a very reliable, qualified and dedicated team. We operate a 5 day working
                week from 7:30am to 4pm. The directors and senior staff of the company are actively
                involved in the business at both strategic and day to day level.
              </p>
            </div>
          </div>

          <div className="tl" style={{ marginTop: "clamp(48px, 6cqi, 96px)" }}>
            <div className="tl__i rv">
              <span className="tl__y">2002</span>
              <span className="b-sm mut">Established in Bulawayo</span>
            </div>
            <div className="tl__i rv">
              <span className="tl__y">2005</span>
              <span className="b-sm mut">
                Canvas and PVC manufacturing starts at the Bulawayo factory
              </span>
            </div>
            <div className="tl__i rv">
              <span className="tl__y">2012</span>
              <span className="b-sm mut">Second factory unit opens in Harare</span>
            </div>
            <div className="tl__i rv">
              <span className="tl__y">21+</span>
              <span className="b-sm mut">Years of manufacturing excellence</span>
            </div>
          </div>
        </div>
      </section>

      <div className="ps-marquee ps-marquee--light" aria-hidden="true">
        <div className="ps-marquee__track">
          {[0, 1].map((dup) => (
            <div key={dup} style={{ display: "contents" }}>
              {[
                "Built to last",
                "Canvas & PVC since 2002",
                "Made in Bulawayo & Harare",
                "Ample stock, swift turnaround",
                "We'll beat any lower price",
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

      <section className="sec paper">
        <div className="wrap">
          <div className="sechead">
            <h2 className="d-md">Vision, mission &amp; values</h2>
            <p className="b-lg mut">What drives the team in Bulawayo and Harare.</p>
          </div>
          <div className="cols3">
            <div className="vm rv">
              <Icon name="mountain" size={24} />
              <h3 className="h-md">Vision</h3>
              <p className="b mut">
                We intend to be leaders in innovation and maintain number one position in all our
                markets and areas of activity. Increasing market share while maintaining margins.
                Equity in the workplace through focused empowerment initiatives.
              </p>
            </div>
            <div className="vm rv">
              <Icon name="factory" size={24} />
              <h3 className="h-md">Mission</h3>
              <p className="b mut">
                We are committed to design, manufacture and supply quality products and services
                which deliver ultimate satisfaction to end users.
              </p>
            </div>
            <div className="vm rv">
              <Icon name="shield-check" size={24} />
              <h3 className="h-md">Values</h3>
              <ul>
                <li>
                  We respect every member of staff and empower each one to carry out specific
                  tasks.
                </li>
                <li>
                  We value customer&apos;s feedback as the key element for sustained growth and
                  profitability.
                </li>
                <li>We respect the country and the community which we operate from.</li>
                <li>Great innovation, excellent workmanship and efficiency.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sechead">
            <h2 className="d-md">The Big 5</h2>
            <p className="b-lg mut">What every Power Seven order comes with.</p>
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
            <img src="/img/cottage-tent.jpg" alt="Cottage tent" loading="lazy" />
            <div className="banner__txt">
              <img
                src="/img/sango-tough-white.png"
                alt="Sango Tough — Built to Endure. Made for Adventure."
                style={{ height: 72, width: "auto", marginBottom: 8 }}
              />
              <h2 className="d-md">Start your project today.</h2>
              <p className="b-lg">
                Whether you need tarpaulins, tents, or custom canvas solutions, our team is ready
                to help bring your vision to life.
              </p>
              <div className="row">
                <Link className="ps-btn ps-btn--light" href="/contact">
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
