import ProductSection from "@/components/products/ProductSection";
import FooterSection from "@/components/shop/FooterSection";
import HeaderSection from "@/components/shop/HeaderSection";

const shop = () => {
  return (
    <div>
      <HeaderSection />
      <ProductSection />
      <ProductSection />
      <div className="flex justify-center items-center text-center gap-4 py-10">
        <button className="bg-[#B88E2F] font-light text-[20px] py-4 px-6 rounded-lg">
          1
        </button>
        <button className="bg-[#F9F1E7] font-light text-[20px] py-4 px-6 rounded-lg">
          2
        </button>
        <button className="bg-[#F9F1E7] font-light text-[20px] py-4 px-6 rounded-lg">
          3
        </button>
        <button className="bg-[#F9F1E7] font-light text-[20px] py-4 px-7.5 rounded-lg">
          Next
        </button>
      </div>
      <FooterSection />
    </div>
  );
};

export default shop;
