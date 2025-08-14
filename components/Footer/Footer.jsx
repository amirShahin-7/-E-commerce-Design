const Footer = () => (
  <footer className="">
    <div className="border-t border-[#D9D9D9] "></div>
    <div className="container px-34 py-12 ">
      <div className="grid grid-cols-4 gap-8">
        <div className="col-span-1">
          <h3 className="text-2xl font-bold mb-8">Funiro.</h3>
          <p className=" text-[#9F9F9F] ">
            400 University Drive Suite 200 Coral
            <span className="flex">Gables,</span>FL 33134 USA
          </p>
        </div>
        <div className="col-span-1">
          <h4 className="font-medium mb-6 text-[#9F9F9F] ">Links</h4>
          <nav className="flex flex-col gap-4">
            <span>Home</span>
            <span>Shop</span>
            <span>About</span>
            <span>Contact</span>
          </nav>
        </div>
        <div className="col-span-1">
          <h4 className="font-medium mb-6 text-[#9F9F9F] ">Help</h4>
          <nav className="flex flex-col gap-4">
            <span>Payment Options</span>
            <span>Returns</span>
            <span>Privacy Policies</span>
          </nav>
        </div>
        <div className="col-span-1">
          <h4 className="font-medium mb-6 text-[#9F9F9F] ">Newsletter</h4>
          <div className="flex gap-4">
            <div className="flex  gap-2 border-b">
              <input
                type="email"
                placeholder="Enter Your Email Address"
                className="pb-2 focus:outline-none"
              />
            </div>
            <button className="font-medium text-sm border-b-1">
              SUBSCRIBE
            </button>
          </div>
        </div>
      </div>
      <div className="mt-16 pt-8 border-t border-[#D9D9D9] ">
        <p>2023 Funiro. All rights reserved</p>
      </div>
    </div>
  </footer>
);

export default Footer;
