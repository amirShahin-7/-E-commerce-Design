import { ChevronRight } from "lucide-react";
import Image from "next/image";

const BeautifulRoomSection = () => {
  return (
    <div className="bg-[#FCF8F3]  flex ">
      <div className="pl-20 flex">
        <div className=" w-[23%] flex flex-col justify-center mr-10">
          <div className="flex flex-col justify-between">
            <h2 className="text-[#3A3A3A] font-bold text-[40px]">
              50+ Beautiful rooms inspiration
            </h2>
            <p className="text-[#616161]">
              Our designer already made a lot of beautiful prototipe of rooms
              that inspire you
            </p>
          </div>
          <div>
            <button className="bg-[#B88E2F] text-white px-10.5 py-3 mt-4 ">
              Explore More
            </button>
          </div>
        </div>
        <div className="relative py-10 flex gap-5  overflow-x-hidden">
          <div className="w-[404px]">
            <Image
              src="/images/room-1.png"
              alt="BeautifulRooms"
              width={404}
              height={582}
              className="w-auto"
              loading="lazy"
            />
          </div>
          <div className="w-[378px] relative">
            <div className="w-10 h-10 bg-white text-[#B88E2F] rounded-full flex justify-center items-center absolute right-0 top-2/4 ">
              <ChevronRight />
            </div>
            <Image
              src="/images/room-2.png"
              alt="BeautifulRooms"
              width={378}
              height={486}
              className="w-auto"
              loading="lazy"
            />
            <div className="flex gap-2 pt-5">
              <input
                type="radio"
                name=""
                className="w-6 h-6 accent-[#B88E2F]"
                checked
                readOnly
              />
              <input type="radio" name="" disabled />
              <input type="radio" name="" disabled />
              <input type="radio" name="" disabled />
            </div>
          </div>
          <div className="w-[378px] relative -right-[20%]">
            <Image
              src="/images/room-3.png"
              alt="BeautifulRooms"
              width={378}
              height={486}
              className="w-auto "
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BeautifulRoomSection;
