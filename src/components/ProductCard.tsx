import Link from "next/link";
import { Icon } from "./Icon";
import { getProductImageSrc, type Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  const imgSrc = getProductImageSrc(product);

  return (
    <Link className="tile pcard rv" href={`/products/${product.slug}`}>
      <div className="tile__img">
        {imgSrc ? (
          <img src={imgSrc} alt={product.name} loading="lazy" referrerPolicy="no-referrer" />
        ) : (
          <div className="ph">
            <Icon name={product.icon || "package"} className="ps-icon ph__i" size={32} />
            <span className="ph__t">Custom made to order</span>
          </div>
        )}
        {product.badge && (
          <span className={`ps-badge ps-badge--${product.badge[0]} ps-on-photo`}>
            <Icon name={product.badge[1]} size={14} />
            {product.badge[2]}
          </span>
        )}
      </div>
      <div className="tile__txt">
        <h3 className="tile__name">{product.name}</h3>
        <p className="tile__meta">{product.cats.join(" · ")}</p>
        <span className="tile__cta">
          Get a quote <Icon name="arrow-right" size={14} />
        </span>
      </div>
    </Link>
  );
}
