import Image from "next/image";
import { Share2, Heart, ArrowRightLeft } from "lucide-react";
import { products } from "./Products";

const ProductSection = () => {
  return (
    <section className="container mx-auto flex flex-col items-center text-center">
      <div className="max-w-4/5">
        {/* First row of cards */}
        <div className="flex justify-center gap-8 py-8">
          {products.slice(0, 4).map((product, index) => (
            <div key={index} className="w-[285px] relative group">
              <div className="relative">
                <Image
                  src={product.image}
                  width={285}
                  height={301}
                  alt={product.alt}
                  className="w-full object-cover"
                  loading="lazy"
                />
                {product.label && (
                  <div
                    className="absolute top-6 right-6 w-12 h-12 rounded-full text-center flex items-center justify-center text-white"
                    style={{ backgroundColor: product.labelColor }}
                  >
                    <span>{product.label}</span>
                  </div>
                )}
                {index === 1 && (
                  <div className="absolute inset-0 bg-[#3A3A3A]/70 flex justify-center">
                    <div className="flex flex-col items-center justify-center gap-4">
                      <button className="bg-white text-[#B88E2F] font-semibold px-15.5 py-3.5">
                        Add to cart
                      </button>
                      <div className="flex items-center text-white font-semibold mx-auto gap-5">
                        <div className="flex items-center gap-2">
                          <Share2 size={16} />
                          <span>Share</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <ArrowRightLeft size={16} />
                          <span>Compare</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Heart size={16} />
                          <span>Like</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div className="p-4 text-left bg-[#F4F5F7]">
                <h3 className="text-2xl font-semibold text-[#3A3A3A]">
                  {product.name}
                </h3>
                <p className="text-[#898989] mt-1">{product.description}</p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="font-semibold text-lg">{product.price}</span>
                  {product.oldPrice && (
                    <span className="text-[#B0B0B0] line-through text-sm">
                      {product.oldPrice}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Second row of cards */}
        <div className="flex justify-center gap-8">
          {products.slice(4, 8).map((product, index) => (
            <div key={index} className="w-[285px] relative group">
              <div className="relative">
                <Image
                  src={product.image}
                  width={285}
                  height={301}
                  alt={product.alt}
                  className="w-full object-cover"
                  loading="lazy"
                />
                {product.label && (
                  <div
                    className="absolute top-6 right-6 w-12 h-12 rounded-full text-center flex items-center justify-center text-white"
                    style={{ backgroundColor: product.labelColor }}
                  >
                    <span>{product.label}</span>
                  </div>
                )}
              </div>
              <div className="p-4 text-left bg-[#F4F5F7]">
                <h3 className="text-2xl font-semibold text-[#3A3A3A]">
                  {product.name}
                </h3>
                <p className="text-[#898989] mt-1">{product.description}</p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="font-semibold text-lg">{product.price}</span>
                  {product.oldPrice && (
                    <span className="text-[#B0B0B0] line-through text-sm">
                      {product.oldPrice}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
