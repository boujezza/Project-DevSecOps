import { HiX } from "react-icons/hi";
import Links from "./Components/Links";

import UserRoutes from "../../../../Routes/UserRoutes";
import { Link } from "react-router-dom";
import logo5 from "../../../../img/logo5.png"

const Sidebar = (props: {
  open: boolean;
  onClose: React.MouseEventHandler<HTMLSpanElement>;
}) => {
  const { open, onClose } = props;
  return (
    <div
      className={`sm:none duration-175 linear fixed !z-50 flex min-h-full flex-col bg-white pb-10 shadow-2xl shadow-white/5 transition-all  md:!z-50 lg:!z-50 xl:!z-0 ${
        open ? "translate-x-0" : "-translate-x-96"
      }`}
    >
      <span
        className="absolute right-4 top-4 block cursor-pointer xl:hidden"
        onClick={onClose}
      >
        <HiX />
      </span>

      <div className={`mx-[56px] my-4 flex items-center`}>
        <Link
          to="/"
          className="ml-1 mt-1 h-2.5 font-poppins text-[30px] font-bold  text-yellow-500 "
        >
          <div className="flex flex-row items-center justify-center gap-2 py-1">
            <img src={logo5} alt="logo" className="w-full h-16 " />
            {/* <p className="text-2xl font-bold text-yellow-500">RVTraiding</p> */}
          </div>
        </Link>
      </div>
      <div className="mb-7 mt-[58px] h-px bg-gray-300 " />
      {/* Nav item */}
      <ul className="flex flex-col  gap-y-6">
        <Links routes={UserRoutes} />
      </ul>
    </div>
  );
};

export default Sidebar;
