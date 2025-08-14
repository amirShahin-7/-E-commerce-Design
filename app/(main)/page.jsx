import BeautifulRoomSection from "@/components/home/BeautifulRoomSection";
import BrowseRangeSection from "@/components/home/BrowseRangeSection";
import FuniroFurnitureSection from "@/components/home/FuniroFurnitureSection";
import HeroSection from "@/components/home/HeroSection";
import ProductSection from "@/components/products/ProductSection";

const HomePage = () => {
  return (
    <div className="flex flex-col gap-12">
      <HeroSection />
      <BrowseRangeSection />
      <h2 className="font-bold text-[40px] flex flex-col items-center text-[#3A3A3A]">
        Our Products
      </h2>
      <ProductSection />
      <div className="flex flex-col items-center">
        <button className="text-[#B88E2F] font-semibold bg-white border-[#B88E2F] border-1 py-3 px-20">
          Show More
        </button>
      </div>
      <BeautifulRoomSection />
      <FuniroFurnitureSection />
    </div>
  );
};

export default HomePage;
