import Link from "next/link";
import { Heart, Search, ShoppingCart, UserCheck } from "lucide-react";
import Image from "next/image";

const Navbar = () => {
  return (
    <header className="bg-white drop-shadow-lg py-6 ">
      <div className="container mx-auto flex flex-wrap justify-between items-center">
        <div className="flex space-x-2">
          <Image
            src="/images/Meubel-House_Logos-05.png"
            alt="logo"
            width={50}
            height={32}
            loading="lazy"
            className="w-auto h-auto"
            sizes="(max-width: 20px) 100vw, (max-width: 50px) 50vw, 50vw"
          />
          <Image
            src="/images/SkinClinic.png"
            alt="logo"
            width={130}
            height={41}
            className="w-full object-cover"
            loading="lazy"
          />
        </div>
        <nav className="flex flex-wrap space-x-16">
          <Link href="/" className="hover:text-gray-600">
            Home
          </Link>
          <Link href="/shop" className="hover:text-gray-600">
            Shop
          </Link>
          <Link href="/" className="hover:text-gray-600">
            About
          </Link>
          <Link href="/" className="hover:text-gray-600">
            Contact
          </Link>
        </nav>
        <div className="flex flex-wrap space-x-14">
          <UserCheck className="w-6 h-6" />
          <Search className="w-6 h-6" />
          <Heart className="w-6 h-6" />
          <ShoppingCart className="w-6 h-6" />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
