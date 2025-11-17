import React from 'react';
import { Link } from 'react-router-dom';

import voitureMusclee from '../../../img/voitureMusclee.png';
import moto from "../../../img/moto.png";
import livraison from "../../../img/livraison.png";
import truck from "../../../img/truck.png";

type PropertyType = {
  id: number;
  name: string;
  icon: string;
  path: string;
};

const propertyTypes: PropertyType[] = [
  {
    id: 1,
    name: "Voitures",
    icon: voitureMusclee,
    path: "/property/vehicle/type/Voitures",
  },
  {
    id: 2,
    name: "Motos",
    icon: moto,
    path: "/property/vehicle/type/Motos",
  },
  {
    id: 3,
    name: "Camions",
    icon: livraison,
    path: "/property/vehicle/type/Camions",
  },
  {
    id: 4,
    name: "Autres",
    icon: truck,
    path: "/property/vehicle/type/Autres",
  },
];

const VehiculeType: React.FC = () => {
  return (
    <div className="bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Explorez Nos Véhicules
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Des voitures économiques aux camions utilitaires, trouvez votre véhicule idéal.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {propertyTypes.map(({ id, name, icon, path }) => (
            <Link
              key={id}
              to={path}
              className="w-full group block overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div className="p-8 flex flex-col items-center text-center">
                <div className="mb-6">
                  <div className="flex items-center justify-center w-24 h-24 rounded-full bg-amber-50 group-hover:bg-amber-100 transition-colors duration-300">
                    <img
                      src={icon}
                      alt={name}
                      className="w-14 h-14 object-contain"
                    />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 group-hover:text-amber-600 transition-colors duration-300">
                  {name}
                </h3>
              </div>
              <div className="h-1 w-full bg-transparent group-hover:bg-amber-400 transition-all duration-300"></div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VehiculeType;
