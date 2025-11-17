import React from "react";
import { Statistics } from "../../../../../services/admin/StaticService";
import group from "../../../../../../img/group.png"
import { FaUsers } from "react-icons/fa";
import { BsPostcardHeart } from "react-icons/bs";
import { FaCarSide } from "react-icons/fa6";
import { FaHome } from "react-icons/fa";





const Static: React.FC<Statistics> = ({
  postCount,
  postForRentCount,
  postForSellCount,
  realEstateCount,
  userCount,
  vehicleCount,
}) => {
  return (
    <div className="p-2 ">
      <h1 className="text-2xl font-bold mb-4">Dashboard Statistics</h1>
      <div>
        <div className="grid grid-cols-1 items-center justify-center sm:grid-cols-2 lg:grid-cols-4 gap-2">
          <div className="flex flex-row gap-x-20 shadow-lg rounded-lg p-4  h-24">
            <div>
              <FaUsers className="w-10 h-10 text-custom-green" />
            </div>
            <div>
              <h2 className="text-xl pt-1 font-semibold">Users</h2>
              <p className="text-2xl">{userCount}</p>
            </div>
          </div>
          <div className="flex flex-row gap-x-10 shadow-lg rounded-lg p-4  h-24">
            <div>
              <BsPostcardHeart className="w-10 h-10 text-custom-blue" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">Total Posts</h2>
              <p className="text-2xl px-8">{postCount}</p>
            </div>
          </div>
          <div className="flex flex-row gap-x-10 shadow-lg rounded-lg p-4  h-24">
            <div>
              <FaCarSide className="w-10 h-10 text-custom-pink" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">Vehicle Count</h2>
              <p className="text-2xl px-8">{vehicleCount}</p>
            </div>
          </div>
          <div className="flex flex-row gap-x-10 shadow-lg rounded-lg p-4  h-24">
            <div>
              <FaHome className="w-10 h-10 text-custom-yellow" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">Real Estate Count</h2>
              <p className="text-2xl px-10">{realEstateCount}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Static;
