import Footer from "@/components/Footer/Footer";
import Navbar from "@/components/header/Navbar";

const layout = ({ children }) => {
  return (
    <div>
      <Navbar />
      <div>{children}</div>
      <Footer />
    </div>
  );
};

export default layout;
