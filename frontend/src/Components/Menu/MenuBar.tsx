import { useState } from "react";
import { AiOutlineClose, AiOutlineMenu } from 'react-icons/ai';
import SideBar from "./SideBar";
import Navbar from "./Navbar";
import TopBanner from "./TopBanner";

const MenuBar: React.FC = () => {
  const [nav, setNav] = useState(false);

  const handleNav = () => {
    setNav(!nav);
    // Disable body scroll when sidebar is open
    document.body.style.overflow = nav ? 'visible' : 'hidden';
  };

  const closeNav = () => {
    setNav(false);
    document.body.style.overflow = 'visible';
  };

  return (
    <div className="fixed w-full z-10 top-0 left-0 bg-white shadow-sm">
      <TopBanner />
      
      <div className="container mx-auto px-4 h-20 flex justify-between items-center">
        <Navbar />

        {/* <div onClick={handleNav} className="block md:hidden">
          {nav ? (
            <AiOutlineClose className="text-yellow-500" size={25} />
          ) : (
            <AiOutlineMenu className="text-yellow-500 font-bold	" size={25} />
          )}
        </div> */}

        {/* Mobile Sidebar Overlay */}
        {nav && (
          <>
            {/* Dark overlay background */}
            <div 
              className="fixed inset-0 bg-black bg-opacity-50 z-40"
              onClick={closeNav}
            />
            
            {/* Sidebar panel */}
            {/* <div className="fixed top-0 left-0 h-full w-3/4 max-w-sm bg-white z-50 shadow-xl transform transition-transform duration-300 ease-in-out">
              <SideBar closeNav={closeNav} />
            </div> */}
          </>
        )}
      </div>
    </div>
  );
};

export default MenuBar;