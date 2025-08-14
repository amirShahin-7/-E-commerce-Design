import Image from "next/image";

const HeroSection = () => {
  return (
    <section className="relative h-[calc(100vh-20vh)]">
      <Image
        src="/images/scandinavian-interior-mockup-wall-decal-background.png"
        width={1440}
        height={718}
        alt="hero background"
        className="w-full h-full object-center"
        loading="lazy"
      />
      <div className="absolute container w-[500px] h-[390px] right-10 bottom-1/6  bg-[#FFF3E3]">
        <div className="flex flex-col justify-center gap-3  pt-4 px-4 mx-auto w-[460px] ">
          <p className=" font-semibold text-shadow-lg bg-white w-fit">
            New Arrival
          </p>
          <h1 className="text-[52px] font-bold text-[#B88E2F]">
            Discover Our New Collection
          </h1>
          <p className="font-medium">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
            tellus, luctus nec ullamcorper mattis.
          </p>
          <div>
            <button className="mt-4 bg-[#B88E2F] text-white font-bold px-16 py-6">
              BUY NOW
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
