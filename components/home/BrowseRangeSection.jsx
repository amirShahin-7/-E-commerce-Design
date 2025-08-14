import Image from "next/image";

const browseItems = [
  {
    title: "Dining",
    image: "/images/dining.png",
    alt: "dining image",
  },
  {
    title: "Living",
    image: "/images/living-room.png",
    alt: "living-room image",
  },
  {
    title: "Bedroom",
    image: "/images/bedroom.png",
    alt: "bedroom image",
  },
];

const BrowseRangeSection = () => {
  return (
    <section className="container mx-auto flex flex-col items-center text-center">
      <div className="max-w-4/5">
        <h2 className="font-bold text-3xl text-[#333333]">Browse The Range</h2>
        <p className="text-lg pb-6 text-[#666666]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
        <div className="flex justify-center gap-6 py-6">
          {browseItems.map((item, index) => (
            <div key={index} className="flex flex-col items-center">
              <Image
                src={item.image}
                alt={item.alt}
                width={381}
                height={480}
                className="w-auto"
                loading="lazy"
              />
              <h3 className="font-semibold text-2xl pt-5">{item.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrowseRangeSection;
