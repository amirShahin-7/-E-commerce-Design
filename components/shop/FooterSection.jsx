import { BadgeCheck, Gift, Headset, Trophy } from "lucide-react";

const FooterSection = () => {
  return (
    <div className="h-[270px] bg-[#FAF3EA] flex items-center justify-around gap-6">
      <div className="flex">
        <Trophy size={60} />
        <div className="">
          <h3 className="font-semibold text-2xl">High Quality</h3>
          <span className="font-medium text-[#898989] text-[20px] ">
            crafted from top materials
          </span>
        </div>
      </div>
      <div className="flex">
        <BadgeCheck size={60} />
        <div className="">
          <h3 className="font-semibold text-2xl">Warranty Protection</h3>
          <span className="font-medium text-[#898989] text-[20px] ">
            Over 2 years
          </span>
        </div>
      </div>
      <div className="flex">
        <Gift size={60} />
        <div className="">
          <h3 className="font-semibold text-2xl">Free Shipping</h3>
          <span className="font-medium text-[#898989] text-[20px] ">
            Order over 150 $
          </span>
        </div>
      </div>
      <div className="flex">
        <Headset size={60} />
        <div className="">
          <h3 className="font-semibold text-2xl">24 / 7 Support</h3>
          <span className="font-medium text-[#898989] text-[20px] ">
            Dedicated support
          </span>
        </div>
      </div>
    </div>
  );
};

export default FooterSection;
