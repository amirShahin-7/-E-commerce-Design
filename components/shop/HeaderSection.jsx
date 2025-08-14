import {
  ChevronRight,
  GalleryVertical,
  LayoutGrid,
  SlidersHorizontal,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const HeaderSection = () => {
  return (
    <div className="relative">
      {/* Section bg */}
      <div className="h-[316px] relative ">
        <Image
          src="/images/shop/background.png"
          alt="FuniroFurniture"
          fill
          className="object-cover size-dvw opacity-50 blur-xs"
          loading="lazy"
        />
        <div className="flex flex-col items-center h-full justify-center">
          <div className="absolute">
            <h1 className=" font-medium text-5xl pb-4">Shop</h1>
            <div className="relative flex gap-2">
              <Link href="/" className="font-medium">
                Home
              </Link>
              <ChevronRight />

              <Link href="/shop" className="font-light">
                Shop
              </Link>
            </div>
          </div>
        </div>
      </div>
      {/* Section 2 */}
      <div className="h-[100px] bg-[#F9F1E7] ">
        <div className="flex items-center justify-around h-full">
          <div className="flex gap-8">
            <span className="flex gap-2 justify-around">
              <SlidersHorizontal />
              Filter
            </span>
            <LayoutGrid />
            <GalleryVertical />
            <div className="border-l-2 border-[#9F9F9F] ">
              <p className="pl-8.5">Showing 1–16 of 32 results</p>
            </div>
          </div>
          <div className="flex justify-center items-center text-center text-[20px] gap-4">
            <div className="flex items-center  gap-4">
              <span className="">Show</span>
              <div className="text-[#9F9F9F] bg-white px-4 py-3 flex text-center">
                16
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="">Short by</span>
              <div className="text-[#9F9F9F] bg-white py-3 pl-8 pr-23">
                Default
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderSection;
