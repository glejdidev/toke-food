import type { Product } from "../types/product";
import {
  ArrowRight,
  ArrowUpRight,
  Frown,
  CircleAlert,
  WheatOff,
  MilkOff,
  Milk,
} from "lucide-react";
import { span, type style } from "motion/react-client";
import { Link } from "react-router-dom";

type ProductCardProps = {
  product: Product;
};

const tagIcons = {
  "pa gluten": <WheatOff size={20} />,
  "pa laktoze": <MilkOff size={20} />,
  "me kefir lope": (
    <>
      <Milk size={20} /> <span>🐄</span>
    </>
  ),
  "me kefir dhie": (
    <>
      <Milk size={20} /> 🐐
    </>
  ),
  "me perime": <>🫑</>,
};

function ProductCard({ product }: ProductCardProps) {
  const startingPrice = product.variants[0]?.price;
  const isOutOfStock =
    product.variants.every((variant) => variant.stock <= 0) ||
    !product.isAvailable;
  const totalStock = product.variants.reduce(
    (accumulator, variant) => accumulator + variant.stock,
    0,
  );
  const isLowStock = totalStock > 0 && totalStock <= 10 && product.isAvailable;
  const badgeText = isOutOfStock
    ? "Nuk ka stok"
    : isLowStock
      ? "Pak ne gjëndje"
      : product.badge;
  const badgeStyle = isOutOfStock
    ? "bg-[#F8E4DF] text-[#A64B3C]"
    : isLowStock
      ? "bg-[#FFF3D9] text-[#96651F]"
      : "bg-white text-brand";

  const buttonStyle =
    "flex inline-flex gap-4 items-center justify-center rounded-full  h-[52px] w-[210px] px-6 text-sm font-semibold";

  // Destructuring (JavaScript): Nxjerr një ose disa properties
  // nga një objekt dhe i ruan në variabla me të njëjtët emra.
  // const { addToCart } = useCart();
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl">
      {/* Product Cover */}
      <Link to={`/products/${product.slug}`}>
        <div
          className="relative flex items-center justify-center rounded-3xl aspect-square overflow-hidden"
          style={{ backgroundColor: product.color }}
        >
          <div className="absolute w-[78%] h-[78%] bg-white/30 rounded-[52%_48%_54%_46%/45%_55%_45%_55%] rotate-6 z-0"></div>
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="z-10 h-[70%] w-[70%] rounded-[48%_52%_46%_54%/55%_45%_55%_45%] object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {badgeText && (
            <span
              className={`absolute flex items-center gap-2 left-3 top-3 rounded-full  px-4 py-2.5 text-xs font-bold ${badgeStyle}`}
            >
              {isOutOfStock && <Frown size={18} />}
              {isLowStock && <CircleAlert size={18} />} {badgeText}
            </span>
          )}
          <span className="absolute bottom-4 right-4 w-11 h-11 rounded-full bg-white text-brand flex items-center justify-center z-20">
            <ArrowUpRight size={20} />
          </span>
          <div className="absolute top-4 right-4 flex items-center gap-2   z-20">
            {product.tags.map((tag) => (
              <span key={tag} className=" rounded-full bg-white p-2 flex items-center justify-center gap-1 text-brand ">{tagIcons[tag as keyof typeof tagIcons]}</span>
            ))}
          </div>
        </div>
      </Link>
      {/* Product information */}
      <div className="flex flex-1 flex-col py-4">
        <span className="mb-1 text-xs font-extrabold uppercase tracking-[0.1em] text-[10px] text-[#86a18a]">
          {"Trahana " + product.tags.join(" · ")}
        </span>
        <Link to={`/products/${product.slug}`}>
          <h3 className="pb-1 font-heading tracking-normal text-[29px] font-bold text-brand">
            {product.name}
          </h3>
        </Link>
        <p className="pb-5 text-[13px] leading-relaxed text-gray-500">
          {product.description}
        </p>
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-[#e8eee8]">
          <div>
            <span className="block text-xs text-sage">Nga</span>{" "}
            <span className="text-brand text-[18px] font-extrabold">
              {startingPrice} Lek
            </span>
          </div>
          <div>
            {isOutOfStock ? (
              <button
                type="button"
                disabled
                className={`bg-[#E5E7E3] text-[#858585] disabled:cursor-not-allowed  ${buttonStyle}`}
              >
                {" "}
                I padisponueshem <ArrowRight size={18} />{" "}
              </button>
            ) : (
              <Link
                to={`/products/${product.slug}`}
                className={`bg-brand text-white hover:bg-brand-hover ${buttonStyle}`}
              >
                Zgjidh paketimin <ArrowRight size={18} />
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
