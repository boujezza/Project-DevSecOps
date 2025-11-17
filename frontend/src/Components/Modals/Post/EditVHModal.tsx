import React, { useState, useEffect, useRef } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {
  ColorEnum,
  ConditionEnum,
  TransmissionEnum,
  BodytypeEnum,
  FuelEnum,
  TruckTypesEnum,
  OtherTypeEnum,
  MotoEnum,
  VHproportyTypeEnum,
} from "../../../Types/FormTypes"
import { VHPostDetails } from "../../../Types/postsDataTypes";
 
import { brandsWithModels } from "../../../Types/FormTypes";

interface EditVHModalProps {
  isOpen: boolean;
  onClose: () => void;
  postDetails: VHPostDetails;
  onSave: (updatedPost: VHPostDetails) => void;
}

const VehicleDisplacementOptions: JSX.Element[] = [];
for (let i = 1.0; i <= 4.0; i += 0.1) {
  const value = i.toFixed(1);
  VehicleDisplacementOptions.push(
    <option key={value} value={value}>{`${value} L`}</option>
  );
}

 const MotodisplacementOptions: JSX.Element[] = [];
 for (let i = 50; i <= 2500; i += 50) {
   MotodisplacementOptions.push(
     <option key={i} value={i}>
       {i}
     </option>
   );
 }

const currentYear = new Date().getFullYear();
const yearOptions: number[] = [];
for (let year = 1980; year <= currentYear; year++) {
  yearOptions.push(year);
}

const EditVHModal: React.FC<EditVHModalProps> = ({
  isOpen,
  onClose,
  postDetails,
  onSave,
}) => {
  const [formData, setFormData] = useState<VHPostDetails>(postDetails);
  const [images, setImages] = useState<string[]>(postDetails.Image.path || []);
  const [primaryImage, setPrimaryImage] = useState<string>(
    postDetails.Image.primaryImage
  );
  // const [selectedDates, setSelectedDates] = useState<Date[]>(
  //   Array.isArray(postDetails.availableDate)
  //     ? postDetails.availableDate.map((date) => new Date(date))
  //     : []
  // );
   const [rentDuration, setRentDuration] = useState<string>(
     postDetails.rentDuration || ""
   );
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setFormData(postDetails);
    setImages(postDetails.Image.path || []);
    setPrimaryImage(postDetails.Image.primaryImage);
    // setSelectedDates(
    //   Array.isArray(postDetails.availableDate)
    //     ? postDetails.availableDate.map((date) => new Date(date))
    //     : []
    // );
  }, [postDetails]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    if (name === "city" || name === "street" || name === "postal_code") {
      setFormData({
        ...formData,
        Address: {
          ...formData.Address,
          [name]: value,
        },
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  // const handleDateChange = (date: Date | null) => {
  //   if (date) {
  //     setSelectedDates((prevDates) =>
  //       prevDates.some((d) => d.getTime() === date.getTime())
  //         ? prevDates.filter((d) => d.getTime() !== date.getTime())
  //         : [...prevDates, date]
  //     );
  //   } else {
  //     setSelectedDates([]);
  //   }
  // };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newImageUrls = Array.from(e.target.files).map((file) =>
        URL.createObjectURL(file)
      );
      setImages((prevImages) => [...prevImages, ...newImageUrls]);
    }
  };

  const handleImageDelete = (index: number) => {
    const updatedImages = images.filter((_, i) => i !== index);
    setImages(updatedImages);
    if (primaryImage === images[index]) {
      setPrimaryImage(updatedImages[0] || "");
    }
  };

  const handleSave = async () => {
    const updatedPost: VHPostDetails = {
      ...formData,
      Image: { path: images, primaryImage: primaryImage },
      // availableDate: selectedDates.map(
      //   (date) => date.toISOString().split("T")[0]
      // ),
    };

    onSave(updatedPost);
    onClose();
  };

  const handlePrimaryImageSelect = (image: string) => {
    setPrimaryImage(image);
  };

  const handleRentDurationChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setRentDuration(e.target.value);
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };




  const renderSubCategoryFields = () => {
    switch (formData.subCategory) {
      case VHproportyTypeEnum.Cars:
        return (
          <>
            <div className="mb-4">
              <label className="block pb-2">Brand:</label>
              <select
                name="Brand"
                value={formData.Brand}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Brand</option>
                {Object.keys(brandsWithModels).map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block pb-2">Model:</label>
              <select
                name="Model"
                value={formData.Model}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Model</option>
                {formData.Brand &&
                  brandsWithModels[formData.Brand].map((model) => (
                    <option key={model} value={model}>
                      {model}
                    </option>
                  ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block pb-2">Year:</label>
              <select
                name="Year"
                value={formData.Year}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Year</option>
                {yearOptions.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block pb-2">Color:</label>
              <select
                name="Color"
                value={formData.Color}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Color</option>
                {Object.values(ColorEnum).map((color) => (
                  <option key={color} value={color}>
                    {color}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block pb-2">Fuel:</label>
              <select
                name="Fuel"
                value={formData.Fuel}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Fuel</option>
                {Object.values(FuelEnum).map((fuel) => (
                  <option key={fuel} value={fuel}>
                    {fuel}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-4">
              <label className="block pb-2">Body Type:</label>
              <select
                name="BodyType"
                value={formData.BodyType}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Body Type</option>
                {Object.values(BodytypeEnum).map((bodyType) => (
                  <option key={bodyType} value={bodyType}>
                    {bodyType}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-4">
              <label className="block pb-2">Fiscal Power:</label>
              <input
                type="number"
                name="FiscalPower"
                value={formData.FiscalPower}
                onChange={handleChange}
                className="input input-bordered w-96"
              />
            </div>
            <div className="mb-4">
              <label className="block pb-2">Condition:</label>
              <select
                name="Condition"
                value={formData.Condition}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Condition</option>
                {Object.values(ConditionEnum).map((condition) => (
                  <option key={condition} value={condition}>
                    {condition}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block pb-2">Transmission:</label>
              <select
                name="Transmission"
                value={formData.Transmission}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Transmission</option>
                {Object.values(TransmissionEnum).map((transmission) => (
                  <option key={transmission} value={transmission}>
                    {transmission}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block pb-2">Displacement:</label>
              <select
                name="vehicleDisplacement"
                value={formData.Vehicledisplacement}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Displacement</option>
                {VehicleDisplacementOptions}
              </select>
            </div>
          </>
        );

      case VHproportyTypeEnum.Truck:
        return (
          <>
            <div className="mb-4">
              <label className="block pb-2">Truck Type:</label>
              <select
                name="TruckType"
                value={formData.TruckType}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Truck Type</option>
                {Object.values(TruckTypesEnum).map((truckType) => (
                  <option key={truckType} value={truckType}>
                    {truckType}
                  </option>
                ))}
              </select>
            </div>
             <div className="mb-4">
              <label className="block pb-2">Brand:</label>
              <select
                name="Brand"
                value={formData.Brand}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Brand</option>
                {Object.keys(brandsWithModels).map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block pb-2">Model:</label>
              <select
                name="Model"
                value={formData.Model}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Model</option>
                {formData.Brand &&
                  brandsWithModels[formData.Brand].map((model) => (
                    <option key={model} value={model}>
                      {model}
                    </option>
                  ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block pb-2">Year:</label>
              <select
                name="Year"
                value={formData.Year}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Year</option>
                {yearOptions.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block pb-2">Color:</label>
              <select
                name="Color"
                value={formData.Color}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Color</option>
                {Object.values(ColorEnum).map((color) => (
                  <option key={color} value={color}>
                    {color}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block pb-2">Fuel:</label>
              <select
                name="Fuel"
                value={formData.Fuel}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Fuel</option>
                {Object.values(FuelEnum).map((fuel) => (
                  <option key={fuel} value={fuel}>
                    {fuel}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block pb-2">Fiscal Power:</label>
              <input
                type="number"
                name="FiscalPower"
                value={formData.FiscalPower}
                onChange={handleChange}
                className="input input-bordered w-96"
              />
            </div>
            <div className="mb-4">
              <label className="block pb-2">Condition:</label>
              <select
                name="Condition"
                value={formData.Condition}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Condition</option>
                {Object.values(ConditionEnum).map((condition) => (
                  <option key={condition} value={condition}>
                    {condition}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block pb-2">Transmission:</label>
              <select
                name="Transmission"
                value={formData.Transmission}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Transmission</option>
                {Object.values(TransmissionEnum).map((transmission) => (
                  <option key={transmission} value={transmission}>
                    {transmission}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block pb-2">Displacement:</label>
              <select
                name="vehicleDisplacement"
                value={formData.Vehicledisplacement}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Displacement</option>
                {VehicleDisplacementOptions}
              </select>
            </div>
          </>
        );

        case VHproportyTypeEnum.Other:
        return (
          <>
            <div className="mb-4">
              <label className="block pb-2">Other Type:</label>
              <input
                type="text"
                name="OtherType"
                value={formData.OtherType}
                readOnly
                className="input input-bordered w-96 bg-gray-100 cursor-not-allowed"
              />
            </div>

            <div className="mb-4">
              <label className="block pb-2">Brand:</label>
              <select
                name="Brand"
                value={formData.Brand}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Brand</option>
                {Object.keys(brandsWithModels).map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block pb-2">Model:</label>
              <select
                name="Model"
                value={formData.Model}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Model</option>
                {formData.Brand &&
                  brandsWithModels[formData.Brand].map((model) => (
                    <option key={model} value={model}>
                      {model}
                    </option>
                  ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block pb-2">Year:</label>
              <select
                name="Year"
                value={formData.Year}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Year</option>
                {yearOptions.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block pb-2">Color:</label>
              <select
                name="Color"
                value={formData.Color}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Color</option>
                {Object.values(ColorEnum).map((color) => (
                  <option key={color} value={color}>
                    {color}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block pb-2">Fuel:</label>
              <select
                name="Fuel"
                value={formData.Fuel}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Fuel</option>
                {Object.values(FuelEnum).map((fuel) => (
                  <option key={fuel} value={fuel}>
                    {fuel}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block pb-2">Fiscal Power:</label>
              <input
                type="number"
                name="FiscalPower"
                value={formData.FiscalPower}
                onChange={handleChange}
                className="input input-bordered w-96"
              />
            </div>
            <div className="mb-4">
              <label className="block pb-2">Condition:</label>
              <select
                name="Condition"
                value={formData.Condition}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Condition</option>
                {Object.values(ConditionEnum).map((condition) => (
                  <option key={condition} value={condition}>
                    {condition}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block pb-2">Transmission:</label>
              <select
                name="Transmission"
                value={formData.Transmission}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Transmission</option>
                {Object.values(TransmissionEnum).map((transmission) => (
                  <option key={transmission} value={transmission}>
                    {transmission}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block pb-2">Displacement:</label>
              <select
                name="vehicleDisplacement"
                value={formData.Vehicledisplacement}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Displacement</option>
                {VehicleDisplacementOptions}
              </select>
            </div>
          </>
        );
      case VHproportyTypeEnum.Motos:
        return (
          <>
            <div className="mb-4">
              <label className="block pb-2">Moto Type:</label>
              <input
                type="text"
                name="MotoSubType"
                value={formData.MotoSubType}
                readOnly
                className="input input-bordered w-96 bg-gray-100 cursor-not-allowed"
              />
            </div>
            <div className="mb-4">
              <label className="block pb-2">Color:</label>
              <select
                name="Color"
                value={formData.Color}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Color</option>
                {Object.values(ColorEnum).map((color) => (
                  <option key={color} value={color}>
                    {color}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block pb-2">Condition:</label>
              <select
                name="Condition"
                value={formData.Condition}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Condition</option>
                {Object.values(ConditionEnum).map((condition) => (
                  <option key={condition} value={condition}>
                    {condition}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block pb-2">Transmission:</label>
              <select
                name="Transmission"
                value={formData.Transmission}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Transmission</option>
                {Object.values(TransmissionEnum).map((transmission) => (
                  <option key={transmission} value={transmission}>
                    {transmission}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block pb-2">Mileage:</label>
              <input
                type="number"
                name="Mileage"
                value={formData.Mileage}
                onChange={handleChange}
                className="input input-bordered w-96"
              />
            </div>
            <div className="mb-4">
              <label className="block pb-2">Fuel:</label>
              <select
                name="Fuel"
                value={formData.Fuel}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Fuel</option>
                {Object.values(FuelEnum).map((fuel) => (
                  <option key={fuel} value={fuel}>
                    {fuel}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block pb-2">Brand:</label>
              <select
                name="Brand"
                value={formData.Brand}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Brand</option>
                {Object.keys(brandsWithModels).map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block pb-2">Model:</label>
              <select
                name="Model"
                value={formData.Model}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Model</option>
                {formData.Brand &&
                  brandsWithModels[formData.Brand].map((model) => (
                    <option key={model} value={model}>
                      {model}
                    </option>
                  ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block pb-2">Fiscal Power:</label>
              <input
                type="text"
                name="FiscalPower"
                value={formData.FiscalPower}
                onChange={handleChange}
                className="input input-bordered w-96"
              />
            </div>
            <div className="mb-4">
              <label className="block pb-2">Year:</label>
              <select
                name="Year"
                value={formData.Year}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Year</option>
                {yearOptions.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block pb-2">Displacement:</label>
              <select
                name="vehicleDisplacement"
                value={formData.displacementMoto}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Displacement</option>
                {MotodisplacementOptions}
              </select>
            </div>
          </>
        );

       
      default:
        return null;
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white px-6 py-10 pb-32 rounded-xl w-full max-w-2xl h-full max-h-[90vh] overflow-hidden">
        <h2 className="text-center text-2xl text-black font-semibold pb-4">
          Edit Vehicle Post
        </h2>
        <div className="overflow-auto h-full">
          {/* Image Grid Section */}
          <div className="mb-4 w-full">
            <label className="block pb-2">Images:</label>
            <p className="text-sm text-gray-600 pb-2">
              Click on the star icon (★) to select a primary image.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
              {images.map((image, index) => (
                <div key={index} className="relative">
                  <img
                    src={image}
                    alt={`Vehicle ${index}`}
                    className={`w-full h-24 object-cover border ${
                      primaryImage === image ? "border-lime-500" : ""
                    }`}
                    onClick={() => handlePrimaryImageSelect(image)}
                  />
                  <button
                    type="button"
                    className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full px-1"
                    onClick={() => handleImageDelete(index)}
                  >
                    X
                  </button>
                  <button
                    type="button"
                    className={`absolute bottom-0 left-0 -mb-1 text-xl rounded-full p-1 ${
                      primaryImage === image ? "text-yellow-500" : "text-white"
                    }`}
                    onClick={() => handlePrimaryImageSelect(image)}
                  >
                    ★
                  </button>
                </div>
              ))}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              onChange={handleImageUpload}
              className="hidden"
            />
            <div className="text-center">
              <button
                type="button"
                onClick={triggerFileInput}
                className="btn w-96 bg-yellow-500 text-white mt-2"
              >
                Add Images
              </button>
            </div>
          </div>

          {/* Common fields */}
          <div className="flex flex-col items-center text-black">
            <div className="mb-4">
              <label className="block pb-2">Full Name:</label>
              <input
                type="text"
                name="FullName"
                value={formData.FullName}
                readOnly
                className="input input-bordered w-96 bg-gray-100 cursor-not-allowed"
              />
            </div>
            <div className="mb-4">
              <label className="block pb-2">City:</label>
              <input
                type="text"
                name="City"
                value={formData.Address.city}
                onChange={handleChange}
                className="input input-bordered w-96"
              />
            </div>
            <div className="mb-4">
              <label className="block pb-2">Street:</label>
              <input
                type="text"
                name="Street"
                value={formData.Address.street}
                onChange={handleChange}
                className="input input-bordered w-96"
              />
            </div>
            <div className="mb-4">
              <label className="block pb-2">Zip Code:</label>
              <input
                type="number"
                name="postal_code"
                value={formData.Address.postal_code}
                onChange={handleChange}
                className="input input-bordered w-96"
              />
            </div>
            <div className="mb-4">
              <label className="block pb-2">Phone Number:</label>
              <input
                type="number"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="input input-bordered w-96"
              />
            </div>
            {formData.action === "rent" ? (
              <>
                <div className="mb-4">
                  <label className="block pb-2">Rent Price:</label>
                  <input
                    type="number"
                    name="RentPrice"
                    value={formData.RentPrice}
                    onChange={handleChange}
                    className="input input-bordered w-96"
                  />
                </div>
                <div className="mb-4">
                  <label className="block pb-2">Rent Duration:</label>
                  <select
                    value={rentDuration}
                    onChange={handleRentDurationChange}
                    className="input input-bordered w-96"
                  >
                    <option value="">Select Rent Duration</option>
                    <option value="week">Week</option>
                    <option value="day">Day</option>
                    <option value="month">Month</option>
                  </select>
                </div>
                <div className="mb-4">
                  <label className="block pb-2">Available Date:</label>
                  <p className="text-sm text-gray-600 pb-2">
                    Available date represents when the vehicle is available for
                    rent.
                  </p>
                  <input
                    type="date"
                    name="availableDateForRent"
                    value={formData.availableDateforRent}
                    onChange={handleChange}
                    className="input input-bordered w-96"
                  />
                </div>
              </>
            ) : (
              <div className="mb-4">
                <label className="block pb-2">Sale Price:</label>
                <input
                  type="number"
                  name="SalePrice"
                  value={formData.SalePrice}
                  onChange={handleChange}
                  className="input input-bordered w-96"
                />
              </div>
            )}
          </div>

          {/* Sub-category-specific fields */}
          <div className="flex flex-col items-center text-black">
            {renderSubCategoryFields()}
          </div>

          {/* Save Button */}
          <div className="flex  justify-between">
            <button
              onClick={onClose}
              className="btn bg-red-500 hover:bg-red-400 text-white mr-2"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="btn bg-yellow-500 hover:bg-yellow-400 text-white"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditVHModal;
