import Image from "next/image";

const FuniroFurnitureSection = () => {
  return (
    <div>
      {/* Heading */}
      <div className="flex flex-col justify-center items-center">
        <p className="text-[#616161] text-xl font-semibold">
          Share your setup with
        </p>
        <h2 className="font-bold text-[40px] text-[#3A3A3A] ">
          #FuniroFurniture
        </h2>
      </div>

      {/* Images */}
      {/* Images Left */}

      <div className="relative bottom-7 grid grid-cols-5  pb-8  overflow-hidden">
        <div className="relative right-45 grid grid-cols-1 gap-4">
          <div className="w-[274px] relative ">
            <Image
              src="/images/funiro-furniture/image-1.png"
              alt="FuniroFurniture"
              width={274}
              height={382}
              className="w-auto"
              loading="lazy"
            />
          </div>
          <div className="w-[381px] relative">
            <Image
              src="/images/funiro-furniture/image-3.png"
              alt="FuniroFurniture"
              width={381}
              height={323}
              className="w-auto "
              loading="lazy"
            />
          </div>
        </div>
        <div className="relative right-40 bottom-1 grid grid-cols-1 gap-4">
          <div className="w-[451px] relative right-26 grid  items-end ">
            <Image
              src="/images/funiro-furniture/image-2.png"
              alt="FuniroFurniture"
              width={451}
              height={312}
              className="w-auto "
              loading="lazy"
            />
          </div>
          <div className="w-[344px] relative ">
            <Image
              src="/images/funiro-furniture/image-4.png"
              alt="FuniroFurniture"
              width={344}
              height={242}
              className="w-auto "
              loading="lazy"
            />
          </div>
        </div>

        {/* Image center */}

        <div className="absolute top-[25%] right-[45%]">
          <div className="w-[295px] relative -right-[20%]">
            <Image
              src="/images/funiro-furniture/image-5.png"
              alt="FuniroFurniture"
              width={295}
              height={392}
              className="w-auto "
              loading="lazy"
            />
          </div>
        </div>

        {/* Images Right */}

        <div className="absolute -right-40 grid grid-rows-2 grid-cols-2 gap-4">
          <div className="w-[290px] relative left-32 grid items-end">
            <Image
              src="/images/funiro-furniture/image-7.png"
              alt="FuniroFurniture"
              width={290}
              height={348}
              className="w-auto "
              loading="lazy"
            />
          </div>
          <div className="w-[425px] relative">
            <Image
              src="/images/funiro-furniture/image-6.png"
              alt="FuniroFurniture"
              width={425}
              height={433}
              className="w-auto "
              loading="lazy"
            />
          </div>
          <div className="w-[178px] relative left-32 grid ">
            <Image
              src="/images/funiro-furniture/image-9.png"
              alt="FuniroFurniture"
              width={178}
              height={242}
              className="w-auto "
              loading="lazy"
            />
          </div>
          <div className="w-[258px] relative right-30">
            <Image
              src="/images/funiro-furniture/image-8.png"
              alt="FuniroFurniture"
              width={258}
              height={196}
              className="w-auto "
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FuniroFurnitureSection;
