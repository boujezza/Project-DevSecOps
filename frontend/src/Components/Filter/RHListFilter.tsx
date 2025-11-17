import React from "react";

interface FilterProps {
  onChange: (field: string, value: string) => void;
  filters: {
    action: string;
    City: string;
    subCategory: string;
  };
}

const RHListFilter: React.FC<FilterProps> = ({ onChange, filters }) => {

  return (
    <div className="flex justify-center w-full p-4">
      <div className="flex flex-wrap justify-center gap-4 w-full max-w-screen-lg">
        <div className="flex flex-col w-full sm:w-1/2 md:w-1/5 lg:w-1/6">
          <select
            className="select select-bordered w-full"
            value={filters.action}
            onChange={(e) => onChange("action", e.target.value)}
          >
            <option disabled value="">
              Action
            </option>
            <option value="Apartment">Sell</option>
            <option value="Villa">Rent</option>
          </select>
        </div>
        <div className="flex flex-col w-full sm:w-1/2 md:w-1/5 lg:w-1/6">
          <select
            className="select select-bordered w-full"
            value={filters.subCategory}
            onChange={(e) => onChange("subCategory", e.target.value)}
          >
            <option disabled value="">
              Sub-Category
            </option>
            <option value="Apartment">Apartment</option>
            <option value="Villa">Villa</option>
            <option value="Office">Office</option>
            <option value="Building">Building</option>
            <option value="Shop">Shop</option>
          </select>
        </div>

        <div className="flex flex-col w-full sm:w-1/2 md:w-1/5 lg:w-1/6">
          <select
            className="select select-bordered w-full"
            value={filters.City}
            onChange={(e) => onChange("City", e.target.value)}
          >
            <option disabled value="">
              City
            </option>
            {[
              "Ariana",
              "Beja",
              "Ben Arous",
              "Bizerte",
              "Gabes",
              "Gafsa",
              "Jendouba",
              "Kairouan",
              "Kasserine",
              "Kebili",
              "Kef",
              "Mahdia",
              "Manouba",
              "Medenine",
              "Monastir",
              "Nabeul",
              "Sfax",
              "Sidi Bouzid",
              "Siliana",
              "Sousse",
              "Tataouine",
              "Tozeur",
              "Tunis",
              "Zaghouan",
            ].map((City) => (
              <option key={City} value={City}>
                {City}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};
export default RHListFilter;
