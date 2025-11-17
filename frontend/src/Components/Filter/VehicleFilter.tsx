import React from "react";
import { brandsWithModels } from "../../Types/FormTypes";

interface FilterProps {
  onChange: (field: string, value: string) => void;
  filters: {
    Brand: string;
    Color: string;
    City: string;
    subCategory: string;
    minPrice: string;
    maxPrice: string;
  };
}

const VehicleFilter: React.FC<FilterProps> = ({ onChange, filters }) => {
  return (
    <div className="flex justify-center w-full p-4">
      <div className="flex flex-wrap justify-center gap-4 w-full max-w-screen-lg">
        <div className="flex flex-col w-full sm:w-1/2 md:w-1/5 lg:w-1/6">
          <select
            className="select select-bordered w-full"
            value={filters.subCategory}
            onChange={(e) => onChange("subCategory", e.target.value)}
          >
            <option disabled value="">
              Sub-Category
            </option>
            <option value="Cars">Cars</option>
            <option value="Truck">Truck</option>
            <option value="Motos">Motos</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="flex flex-col w-full sm:w-1/2 md:w-1/5 lg:w-1/6">
          <select
            className="select select-bordered w-full"
            value={filters.Brand}
            onChange={(e) => onChange("Brand", e.target.value)}
          >
            <option disabled value="">
              Brand
            </option>
            {Object.keys(brandsWithModels).map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col w-full sm:w-1/2 md:w-1/5 lg:w-1/6">
          <select
            className="select select-bordered w-full"
            value={filters.Color}
            onChange={(e) => onChange("Color", e.target.value)}
          >
            <option disabled value="">
              Color
            </option>
            <option value="Blue">Blue</option>
            <option value="White">White</option>
            <option value="Black">Black</option>
            <option value="Red">Red</option>
            <option value="Green">Green</option>
            <option value="Other">Other</option>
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

        <div className="flex flex-col w-full sm:w-1/2 md:w-1/5 lg:w-1/6">
          <input
            type="number"
            className="input input-bordered w-full"
            placeholder="Min Price"
            value={filters.minPrice}
            onChange={(e) => onChange("minPrice", e.target.value)}
          />
        </div>

        <div className="flex flex-col w-full sm:w-1/2 md:w-1/5 lg:w-1/6">
          <input
            type="number"
            className="input input-bordered w-full"
            placeholder="Max Price"
            value={filters.maxPrice}
            onChange={(e) => onChange("maxPrice", e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

export default VehicleFilter;
