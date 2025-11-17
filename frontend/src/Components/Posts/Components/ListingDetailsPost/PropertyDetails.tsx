import React from "react";
import { REPostDetails } from "../../../../Types/postsDataTypes";

const PropertyDetails: React.FC<REPostDetails> = ({
  Space,
  ConstructionYear,
  Piece,
  subCategory,
  Nbfloor,
  garden,
  swimmingPool,
  floorNum,
  PetsAllowed,
  BusinessType,
  BuildingType,
  officeCapacity,
  Furniture,
  action,
}) => {
  return (
    <div className="px-6 py-4">
      <h3 className="font-bold text-xl mb-2">Property Details</h3>
      <ul className="list-none my-4 text-lg">
        <li className="text-lg">📐 Space: {Space} sq m²</li>
        <li className="text-lg">📅 Year Built: {ConstructionYear}</li>
        {Piece && (
          <li>
            <span className="font-semibold text-red-600">Piece:</span>
            <ul>
              {Piece.map((item, index) => (
                <li key={index} className="text-lg">
                  {item.type}: {item.NbPiece}
                </li>
              ))}
            </ul>
          </li>
        )}
      </ul>

      {subCategory === "Villa" && (
        <ul className="list-none mb-4">
          <li className="text-lg">🏢 Number of Floors: {Nbfloor}</li>
          <li className="text-lg">🌳 Garden: {garden ? "Yes" : "No"}</li>
          <li className="text-lg">
            🏊 Swimming Pool: {swimmingPool ? "Yes" : "No"}
          </li>
        </ul>
      )}

      {subCategory === "Apartment" && (
        <ul className="list-none mb-4">
          <li className="text-lg">🏢 Floor Number: {floorNum}</li>
          <li className="text-lg">
            🐾 Pets Allowed: {PetsAllowed ? "Yes" : "No"}
          </li>
        </ul>
      )}

      {subCategory === "Shop" && (
        <ul className="list-none mb-4">
          <li className="text-lg">🏢 Floor Number: {floorNum}</li>
          <li className="text-lg">🏢 Business Type: {BusinessType}</li>
        </ul>
      )}

      {subCategory === "Building" && (
        <ul className="list-none mb-4">
          <li className="text-lg">🏢 Number of Floors: {Nbfloor}</li>
          <li className="text-lg">🏢 Building Type: {BuildingType}</li>
        </ul>
      )}

      {subCategory === "Office" && (
        <ul className="list-none mb-4">
          <li className="text-lg">🏢 Floor Number: {floorNum}</li>
          <li className="text-lg">🏢 Office Capacity: {officeCapacity}</li>
        </ul>
      )}

      {action === "rent" && Furniture && (
        <ul className="list-none mb-4">
          <h4 className="font-bold text-lg mb-2">Furniture</h4>
          <ul>
            {Furniture.map((item, index) => (
              <li key={index} className="text-lg">
                {item.type}: {item.NbFurniture}
              </li>
            ))}
          </ul>
        </ul>
      )}
    </div>
  );
};

export default PropertyDetails;
