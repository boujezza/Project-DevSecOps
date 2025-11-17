import { HiX } from "react-icons/hi";
import Links from "./components/Links";

import adminRoutes from "../../../../Routes/adminRoutes";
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
        className="absolute top-4 block cursor-pointer xl:hidden"
        onClick={onClose}
      >
        <HiX />
      </span>

      <div className={`mx-[56px] mt-[50px] flex items-center`}>
        <div className="flex flex-row items-center justify-center gap-2 py-1">
          <img src={logo5} alt="logo" className="w-full h-16 " />
          {/* <p className="text-2xl font-bold text-yellow-500">RVTraiding</p> */}
        </div>
      </div>
      <div className="mb-7 mt-[58px] h-px bg-gray-300 " />
      {/* Nav item */}
      <ul className="flex flex-col  gap-y-6">
        <Links routes={adminRoutes} />
      </ul>
    </div>
  );
};

export default Sidebar;
