import React from "react";
import MultiSelect from "../Util/MultiSelect";

interface FilterProps {
  onChange: (field: string, value: string | number | string[]) => void;
  filters: {
    address: {
      city: string;
      street: string;
      postal_code: string;
    };
    subCategory: string;
    minSpace: string;
    maxSpace: string;
    minPrice: string;
    maxPrice: string;
    tags: string[];
  };
}

const RealEstateFilter: React.FC<FilterProps> = ({ onChange, filters }) => {
    console.log("Current city selected:", filters.address.city);

  return (
    <div className="flex justify-center w-full p-4">
      <div className="flex flex-wrap justify-center gap-4 w-full">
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
            value={filters.address.city} 
            onChange={(e) => onChange("address.city", e.target.value)} 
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
            ].map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col w-full sm:w-1/2 md:w-1/5 lg:w-1/6">
          <div className="relative">
            <input
              type="number"
              className="input input-bordered w-full pr-10"
              placeholder="Min Space"
              value={filters.minSpace}
              onChange={(e) => onChange("minSpace", e.target.value)}
            />
            <span className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500">
              m²
            </span>
          </div>
        </div>

        <div className="flex flex-col w-full sm:w-1/2 md:w-1/5 lg:w-1/6">
          <div className="relative">
            <input
              type="number"
              className="input input-bordered w-full pr-10"
              placeholder="Max Space"
              value={filters.maxSpace}
              onChange={(e) => onChange("maxSpace", e.target.value)}
            />
            <span className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500">
              m²
            </span>
          </div>
        </div>

        <div className="flex flex-col w-full sm:w-1/2 md:w-1/5 lg:w-1/6">
          <MultiSelect
            onChange={(selectedOptions) => onChange("tags", selectedOptions)}
            value={filters.tags}
          />
        </div>

        <div className="flex flex-col w-full sm:w-1/2 md:w-1/5 lg:w-1/6">
          <div className="relative">
            <input
              type="number"
              className="input input-bordered w-full pr-10"
              placeholder="Min Price"
              value={filters.minPrice}
              onChange={(e) => onChange("minPrice", e.target.value)}
            />
            <span className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500">
              TND
            </span>
          </div>
        </div>

        <div className="flex flex-col w-full sm:w-1/2 md:w-1/5 lg:w-1/6">
          <div className="relative">
            <input
              type="number"
              className="input input-bordered w-full pr-10"
              placeholder="Max Price"
              value={filters.maxPrice}
              onChange={(e) => onChange("maxPrice", e.target.value)}
            />
            <span className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500">
              TND
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RealEstateFilter;
