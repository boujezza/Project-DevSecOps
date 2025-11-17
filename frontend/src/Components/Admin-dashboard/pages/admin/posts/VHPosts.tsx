import React, { useState } from "react";
import VHCards from './Components/VHCards'

const VHPosts = () => {
     const [filters, setFilters] = useState({
       action: "",
     });
  return (
    <div>
      <h1 className="text-center text-black text-2xl font-semibold pb-10">
        {" "}
        All Vehicle Posts for Sale and Rent
      </h1>

      <VHCards filters={filters} />
    </div>
  );
}

export default VHPosts  

