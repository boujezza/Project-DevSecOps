import React from 'react'
import Banner from './Components/Banner'
import UserInfo from './Components/UserInfo'
import CnxAndSecurity from './Components/CnxAndSecurity';


const Profile = () => {
  return (
    <div className="flex  flex-col gap-5 mx-6 md:mx-16">
      <div className="w-ful mt-3 flex h-fit flex-col gap-5 lg:grid lg:grid-cols-2">
        <div className="col-span-1 lg:!mb-0">
          <Banner />
        </div>

        <div className="col-span-1 lg:!mb-0">
          <UserInfo />
        </div>
        <div className="col-span-1 lg:col-span-1 lg:mb-0 ">
          <CnxAndSecurity/>
        </div>
      </div>
    </div>
  );
};


export default Profile