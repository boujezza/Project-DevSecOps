import React, { useState, useEffect, useRef } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { REPostDetails } from "../../../Types/postsDataTypes";
import { format } from "date-fns";


import {
  BusinessTypeEnum,
  BulidingTypeEnum,
  REproportyTypeEnum,
  Furniture,
  Piece,
  PiecesTypeEnum,
  FurnitureTypeEnum,
} from "../../../Types/FormTypes";

interface EditREModalProps {
  isOpen: boolean;
  onClose: () => void;
  postDetails: REPostDetails;
  onSave: (updatedPost: REPostDetails) => void;
}

const EditREModal: React.FC<EditREModalProps> = ({
  isOpen,
  onClose,
  postDetails,
  onSave,
}) => {
  const [formData, setFormData] = useState<REPostDetails>(postDetails);
  const [images, setImages] = useState<string[]>(postDetails.Image.path || []);
  const [primaryImage, setPrimaryImage] = useState<string>(
    postDetails.Image.primaryImage
  );
const [selectedDates, setSelectedDates] = useState<Date[]>(
  postDetails.availableDate.map((date) => new Date(date)) || []
);


  const [rentDuration, setRentDuration] = useState<string>(
    postDetails.rentDuration || ""
  );
  const [furniture, setFurniture] = useState<Furniture[]>(
    postDetails.Furniture || []
  );
  const [pieces, setPieces] = useState<Piece[]>(postDetails.Piece || []);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setFormData(postDetails);
    setImages(postDetails.Image.path || []);
    setPrimaryImage(postDetails.Image.primaryImage);
    setSelectedDates(
      (postDetails.availableDate || []).map((date) => new Date(date))
    );
    setFurniture(postDetails.Furniture || []);
    setPieces(postDetails.Piece || []);
  }, [postDetails]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    if (type === "checkbox") {
      setFormData({
        ...formData,
        [name]: checked,
      });
    } else if (name === "city" || name === "street" || name === "postal_code") {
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

const handleDateChange = (date: Date | null) => {
  if (date) {
    setSelectedDates((prevDates) =>
      prevDates.some((d) => d.getTime() === date.getTime())
        ? prevDates.filter((d) => d.getTime() !== date.getTime())
        : [...prevDates, date]
    );
  } else {
    setSelectedDates([]);
  }
};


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

  const handlePrimaryImageSelect = (image: string) => {
    setPrimaryImage(image);
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleRentDurationChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setRentDuration(e.target.value);
  };

  const handleFurnitureChange = (
    e: React.ChangeEvent<HTMLSelectElement>,
    index: number
  ) => {
    const { value } = e.target;
    const updatedFurniture = [...furniture];
    updatedFurniture[index].type = value as FurnitureTypeEnum;
    setFurniture(updatedFurniture);
  };

  const handleFurnitureNumberChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const { value } = e.target;
    const updatedFurniture = [...furniture];
    updatedFurniture[index].NbFurniture = parseInt(value, 10);
    setFurniture(updatedFurniture);
  };

  const handleAddFurniture = () => {
    setFurniture([
      ...furniture,
      { type: FurnitureTypeEnum.Bed, NbFurniture: 1 },
    ]);
  };

  const handleRemoveFurniture = (index: number) => {
    const updatedFurniture = furniture.filter((_, idx) => idx !== index);
    setFurniture(updatedFurniture);
  };

  const handlePieceChange = (
    e: React.ChangeEvent<HTMLSelectElement>,
    index: number
  ) => {
    const { value } = e.target;
    const updatedPieces = [...pieces];
    updatedPieces[index].type = value as PiecesTypeEnum;
    setPieces(updatedPieces);
  };

  const handlePieceNumberChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const { value } = e.target;
    const updatedPieces = [...pieces];
    updatedPieces[index].NbPiece = parseInt(value, 10);
    setPieces(updatedPieces);
  };

  const handleAddPiece = () => {
    setPieces([...pieces, { type: PiecesTypeEnum.Hall, NbPiece: 1 }]);
  };

  const handleRemovePiece = (index: number) => {
    const updatedPieces = pieces.filter((_, idx) => idx !== index);
    setPieces(updatedPieces);
  };

  const handleSave = async () => {
     const validDates = selectedDates.filter(
       (date) => date instanceof Date && !isNaN(date.getTime())
     );
    const updatedPost: REPostDetails = {
      ...formData,
      Image: { path: images, primaryImage: primaryImage },
      availableDate: validDates.map((date) => format(date, "yyyy-MM-dd")),
      Furniture: furniture,
      Piece: pieces,
      isApproved: false,
    };

    onSave(updatedPost);
    onClose();
    alert(
      "Your changes have been saved. The post will be reviewed by the admin before it is approved."
    );
  };

  const getSubCategorySpecificFields = () => {
    switch (formData.subCategory) {
      case REproportyTypeEnum.Villa:
        return (
          <>
            <div className="mb-4">
              <label className="block pb-2">Number of Floors:</label>
              <input
                type="number"
                name="Nbfloor"
                value={formData.Nbfloor || ""}
                onChange={handleChange}
                className="input input-bordered w-96"
              />
            </div>
            <div className="flex flex-row gap-x-10">
              <div className="mb-4">
                <label className="block pb-2">Garden:</label>
                <input
                  type="checkbox"
                  name="garden"
                  checked={formData.garden || false}
                  onChange={handleChange}
                  className="w-4 h-4"
                />
              </div>
              <div className="mb-4">
                <label className="block pb-2">Swimming Pool:</label>
                <input
                  type="checkbox"
                  name="swimmingPool"
                  checked={formData.swimmingPool || false}
                  onChange={handleChange}
                  className="w-4 h-4"
                />
              </div>
            </div>
          </>
        );
      case REproportyTypeEnum.Apartment:
        return (
          <>
            <div className="mb-4">
              <label className="block pb-2">Floor Number:</label>
              <input
                type="number"
                name="floorNum"
                value={formData.floorNum || ""}
                onChange={handleChange}
                className="input input-bordered w-96"
              />
            </div>
            <div className="mb-4">
              <label className="block pb-2">Pets Allowed:</label>
              <input
                type="checkbox"
                name="PetsAllowed"
                checked={formData.PetsAllowed || false}
                onChange={handleChange}
                className="w-4 h-4"
              />
            </div>
          </>
        );
      case REproportyTypeEnum.Office:
        return (
          <>
            <div className="mb-4">
              <label className="block pb-2">Floor Number:</label>
              <input
                type="number"
                name="floorNum"
                value={formData.floorNum || ""}
                onChange={handleChange}
                className="input input-bordered w-96"
              />
            </div>
            <div className="mb-4">
              <label className="block pb-2">Office Capacity:</label>
              <input
                type="number"
                name="officeCapacity"
                value={formData.officeCapacity || ""}
                onChange={handleChange}
                className="input input-bordered w-96"
              />
            </div>
          </>
        );
      case REproportyTypeEnum.Shop:
        return (
          <>
            <div className="mb-4">
              <label className="block pb-2">Floor Number:</label>
              <input
                type="number"
                name="floorNum"
                value={formData.floorNum || ""}
                onChange={handleChange}
                className="input input-bordered w-96"
              />
            </div>
            <div className="mb-4">
              <label className="block pb-2">Business Type:</label>
              <select
                name="BusinessType"
                value={formData.BusinessType || ""}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Business Type</option>
                {Object.values(BusinessTypeEnum).map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </>
        );
      case REproportyTypeEnum.Building:
        return (
          <>
            <div className="mb-4">
              <label className="block pb-2">Number of Floors:</label>
              <input
                type="number"
                name="Nbfloor"
                value={formData.Nbfloor || ""}
                onChange={handleChange}
                className="input input-bordered w-96"
              />
            </div>
            <div className="mb-4">
              <label className="block pb-2">Building Type:</label>
              <select
                name="BuildingType"
                value={formData.BuildingType || ""}
                onChange={handleChange}
                className="input input-bordered w-96"
              >
                <option value="">Select Building Type</option>
                {Object.values(BulidingTypeEnum).map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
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
          Edit Real Estate Post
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
                    alt={`Real Estate ${index}`}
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
                name="city"
                value={formData.Address.city}
                onChange={handleChange}
                className="input input-bordered w-96"
              />
            </div>
            <div className="mb-4">
              <label className="block pb-2">Street:</label>
              <input
                type="text"
                name="street"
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
            {/* Real estate-specific fields */}
            <div className="mb-4">
              <label className="block pb-2">Sub-Category:</label>
              <input
                type="text"
                name="subCategory"
                value={formData.subCategory}
                readOnly
                className="input input-bordered w-96 bg-gray-100 cursor-not-allowed"
              />
            </div>
            <div className="mb-4">
              <label className="block pb-2">Space:</label>
              <input
                type="text"
                name="Space"
                value={formData.Space}
                onChange={handleChange}
                className="input input-bordered w-96"
              />
            </div>
            <div className="mb-4">
              <label className="block pb-2">Description:</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="textarea textarea-bordered w-96 h-24"
              />
            </div>
            {/* <div className="mb-4">
              <label className="flex flex-col gap-y-1 pb-2">
                Available dates for property viewing:
                <span className="text-gray-500 text-sm ml-1">
                  (Select dates when visitors can view the property)
                </span>
              </label>
              <DatePicker
                selected={null}
                onChange={(date: Date | null) => handleDateChange(date)}
                className="input input-bordered w-96"
                dateFormat="yyyy-MM-dd"
                inline
                highlightDates={selectedDates}
                isClearable
              />

              <div className="flex flex-wrap mt-2">
                {selectedDates.map((date, index) => (
                  <div
                    key={index}
                    className="flex items-center bg-yellow-100 rounded-lg p-2 m-1"
                  >
                    <span className="mr-2">
                      {date.toISOString().split("T")[0]}
                    </span>
                    <button
                      type="button"
                      className="text-red-500 text-sm"
                      onClick={() =>
                        setSelectedDates((prevDates) =>
                          prevDates.filter((_, i) => i !== index)
                        )
                      }
                    >
                      &times;
                    </button>
                  </div>
                ))}
              </div>
            </div> */}

            {/* <div className="mb-4">
              <label className="flex flex-col gap-y-1 pb-2">
                Available dates for property viewing:
                <span className="text-gray-500 text-sm ml-1">
                  (Select dates when visitors can view the property)
                </span>
              </label>
              <DatePicker
                selected={null}
                onChange={(date: Date | null) => handleDateChange(date)}
                className="input input-bordered w-96"
                dateFormat="yyyy-MM-dd"
                inline
                highlightDates={selectedDates}
                isClearable
              />

              <div className="flex flex-wrap mt-2">
                {selectedDates.map((date, index) => (
                  <div
                    key={index}
                    className="flex items-center bg-yellow-100 rounded-lg p-2 m-1"
                  >
                    <span className="mr-2">
                      {date instanceof Date && !isNaN(date.getTime())
                        ? date.toISOString().split("T")[0]
                        : ""}
                    </span>
                    <button
                      type="button"
                      className="text-red-500 text-sm"
                      onClick={() =>
                        setSelectedDates((prevDates) =>
                          prevDates.filter((_, i) => i !== index)
                        )
                      }
                    >
                      &times;
                    </button>
                  </div>
                ))}
              </div>
            </div> */}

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
                    Available date represents when the property is available for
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

            {/* Sub-category specific fields */}
            {getSubCategorySpecificFields()}

            {/* Furniture */}
            <div className="mb-4">
              <label className="block pb-2">Furniture:</label>
              {furniture.map((item, index) => (
                <div key={index} className="flex items-center">
                  <select
                    value={item.type}
                    onChange={(e) => handleFurnitureChange(e, index)}
                    className="input input-bordered w-44 mr-2"
                  >
                    <option value="">Select Furniture Type</option>
                    {Object.values(FurnitureTypeEnum).map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    value={item.NbFurniture}
                    onChange={(e) => handleFurnitureNumberChange(e, index)}
                    className="input input-bordered w-20"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveFurniture(index)}
                    className="btn btn-sm btn-square bg-red-500 text-white ml-2"
                  >
                    Remove
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={handleAddFurniture}
                className="btn bg-yellow-500 text-white mt-2"
              >
                Add Furniture
              </button>
            </div>

            {/* Pieces */}
            <div className="mb-4">
              <label className="block pb-2">Pieces:</label>
              {pieces.map((item, index) => (
                <div key={index} className="flex items-center">
                  <select
                    value={item.type}
                    onChange={(e) => handlePieceChange(e, index)}
                    className="input input-bordered w-44 mr-2"
                  >
                    <option value="">Select Piece Type</option>
                    {Object.values(PiecesTypeEnum).map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    value={item.NbPiece}
                    onChange={(e) => handlePieceNumberChange(e, index)}
                    className="input input-bordered w-20"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemovePiece(index)}
                    className="btn btn-sm btn-square bg-red-500 text-white ml-2"
                  >
                    Remove
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={handleAddPiece}
                className="btn bg-yellow-500 text-white mt-2"
              >
                Add Piece
              </button>
            </div>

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
    </div>
  );
};

export default EditREModal;

// import React, { useState, useRef } from "react";
// import DatePicker from "react-datepicker";
// import "react-datepicker/dist/react-datepicker.css";
// import { REPostDetails } from "../../../Types/postsDataTypes";
// import { axiosPrivate } from "../../../api/auth";

// interface EditREModalProps {
//   isOpen: boolean;
//   onClose: () => void;
//   post: REPostDetails;
//   onSave: (updatedPost: REPostDetails) => void;
// }

// const EditREModal: React.FC<EditREModalProps> = ({
//   isOpen,
//   onClose,
//   post,
//   onSave,
// }) => {
//   const [formData, setFormData] = useState<REPostDetails>(post);
//    const [images, setImages] = useState<string[]>(post.images.path || []);
//    const [primaryImage, setPrimaryImage] = useState<string>(
//      post.images.primaryImage
//    );
//   const [selectedDates, setSelectedDates] = useState<Date[]>([]);
//   const fileInputRef = useRef<HTMLInputElement>(null);

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => {
//     if (e.target.name === "City") {
//       setFormData({
//         ...formData,
//         address: {
//           ...formData.address,
//           City: e.target.value,
//         },
//       });
//     } else if (e.target.name === "Street") {
//       setFormData({
//         ...formData,
//         address: {
//           ...formData.address,
//           Street: e.target.value,
//         },
//       });
//     } else {
//       setFormData({
//         ...formData,
//         [e.target.name]: e.target.value,
//       });
//     }
//   };

//  const handleDateChange = (date: Date | null) => {
//    if (date) {
//      // If a date is selected, add it to the selectedDates array
//      setSelectedDates((prevDates) =>
//        prevDates.some((d) => d.getTime() === date.getTime())
//          ? prevDates.filter((d) => d.getTime() !== date.getTime())
//          : [...prevDates, date]
//      );
//    } else {
//      // If the date is cleared, remove it from the selectedDates array
//      setSelectedDates([]);
//    }
//  };

//   const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files) {
//       const newImageUrls = Array.from(e.target.files).map((file) =>
//         URL.createObjectURL(file)
//       );
//       setImages((prevImages) => [...prevImages, ...newImageUrls]);
//     }
//   };

//   const handleImageDelete = (index: number) => {
//     const updatedImages = images.filter((_, i) => i !== index);
//     setImages(updatedImages);
//     if (primaryImage === images[index]) {
//       setPrimaryImage(updatedImages[0] || "");
//     }
//   };

//   // const handleSave = () => {
//   //   onSave({
//   //     ...formData,
//   //     images,
//   //     primaryImage,
//   //     selectedDates: selectedDates.map(
//   //       (date) => date.toISOString().split("T")[0]
//   //     ),
//   //   });
//   //   onClose();
//   // };

//   const handleSave = async () => {
//     const updatedData: Partial<REPostDetails> = {};

//     // Check each field and add it to updatedData if it has changed
//     if (formData.FullName !== post.FullName) updatedData.FullName = formData.FullName;
//    if (formData.address.City !== post.address.City) {
//      updatedData.address = {
//        ...formData.address,
//        City: formData.address.City,
//      };
//    }
//     if (formData.address.Street !== post.address.Street) {
//       updatedData.address = {
//         ...formData.address,
//         Street: formData.address.Street,
//       };
//     }
//     if (formData.phone !== post.phone) updatedData.phone = formData.phone;
//     if (formData.subCategory !== post.subCategory)
//       updatedData.subCategory = formData.subCategory;
//     if (formData.Space !== post.Space) updatedData.Space = formData.Space;
//     if (formData.description !== post.description)
//       updatedData.description = formData.description;
//      if (images.length > 0 && images !== post.images.path) {
//        updatedData.images = { path: images, primaryImage: primaryImage };
//      }
//      if (
//        selectedDates.length > 0 &&
//        JSON.stringify(selectedDates.map((date) => date.toISOString())) !==
//          JSON.stringify(post.availableDate)
//      ) {
//        updatedData.availableDate = selectedDates.map((date) =>
//          date.toISOString()
//        );
//      }

//     // Only include fields related to rent if the action has changed to "rent"
//     if (formData.action === "rent") {
//       if (formData.availableDateforRent !== post.availableDateforRent)
//         updatedData.availableDateforRent = formData.availableDateforRent;
//       if (formData.RentPrice !== post.RentPrice)
//         updatedData.RentPrice = formData.RentPrice;
//       if (formData.rentDuration !== post.rentDuration)
//         updatedData.rentDuration = formData.rentDuration;
//     }

//     try {
//       console.log("ID Post to edit:", post._id);
//       console.log("Updated data:", updatedData);

//       const response = await axiosPrivate.patch(
//         `http://localhost:3000/api/v1/posts/${post._id}`,
//         updatedData
//       );
//       console.log("Post updated successfully:", response.data);
//       onSave(response.data); // Pass the updated post to the onSave callback
//       onClose(); // Close the modal after successful update
//     } catch (error) {
//       console.error("Error updating post:", error);
//       // Handle error, maybe show an error message
//     }
//   };

//   const handlePrimaryImageSelect = (image: string) => {
//     setPrimaryImage(image);
//   };

//   const triggerFileInput = () => {
//     fileInputRef.current?.click();
//   };

//   if (!isOpen) {
//     return null;
//   }

//   return (
//     <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
//       <div className="bg-white px-6 py-10 pb-32 rounded-xl w-full max-w-2xl h-full max-h-[90vh] overflow-hidden">
//         <h2 className="text-center text-2xl text-black font-semibold pb-4">
//           Edit Real Estate Post
//         </h2>
//         <div className="overflow-auto h-full">
//           {/* Image Grid Section */}
//           <div className="mb-4 w-full">
//             <label className="block pb-2">Images:</label>
//             <p className="text-sm text-gray-600 pb-2">
//               Click on the star icon (★) to select a primary image.
//             </p>
//             <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
//               {images.map((image, index) => (
//                 <div key={index} className="relative">
//                   <img
//                     src={image}
//                     alt={`Real Estate ${index}`}
//                     className={`w-full h-24 object-cover border ${
//                       primaryImage === image ? "border-lime-500" : ""
//                     }`}
//                     onClick={() => handlePrimaryImageSelect(image)}
//                   />
//                   <button
//                     type="button"
//                     className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full px-1"
//                     onClick={() => handleImageDelete(index)}
//                   >
//                     X
//                   </button>
//                   <button
//                     type="button"
//                     className={`absolute bottom-0 left-0 -mb-1 text-xl rounded-full p-1 ${
//                       primaryImage === image ? "text-yellow-500" : "text-white"
//                     }`}
//                     onClick={() => handlePrimaryImageSelect(image)}
//                   >
//                     ★
//                   </button>
//                 </div>
//               ))}
//             </div>
//             <input
//               ref={fileInputRef}
//               type="file"
//               multiple
//               onChange={handleImageUpload}
//               className="hidden"
//             />
//             <div className="text-center">
//               <button
//                 type="button"
//                 onClick={triggerFileInput}
//                 className="btn w-96 bg-yellow-500 text-white mt-2"
//               >
//                 Add Images
//               </button>
//             </div>
//           </div>

//           {/* Common fields */}
//           <div className="flex flex-col items-center text-black">
//             <div className="mb-4">
//               <label className="block pb-2">Full Name:</label>
//               <input
//                 type="text"
//                 name="Name"
//                 value={formData.FullName}
//                 onChange={handleChange}
//                 className="input input-bordered w-96"
//               />
//             </div>
//             <div className="mb-4">
//               <label className="block pb-2">City:</label>
//               <input
//                 type="text"
//                 name="City"
//                 value={formData.address.City}
//                 onChange={handleChange}
//                 className="input input-bordered w-96"
//               />
//             </div>
//             <div className="mb-4">
//               <label className="block pb-2">Street:</label>
//               <input
//                 type="text"
//                 name="Street"
//                 value={formData.address.Street}
//                 onChange={handleChange}
//                 className="input input-bordered w-96"
//               />
//             </div>
//             <div className="mb-4">
//               <label className="block pb-2">Phone Number:</label>
//               <input
//                 type="number"
//                 name="phone"
//                 value={formData.phone}
//                 onChange={handleChange}
//                 className="input input-bordered w-96"
//               />
//             </div>
//             {/* Real estate-specific fields */}
//             <div className="mb-4">
//               <label className="block pb-2">Sub-Category:</label>
//               <input
//                 type="text"
//                 name="subCategory"
//                 value={formData.subCategory}
//                 onChange={handleChange}
//                 className="input input-bordered w-96"
//               />
//             </div>
//             <div className="mb-4">
//               <label className="block pb-2">Space:</label>
//               <input
//                 type="text"
//                 name="Space"
//                 value={formData.Space}
//                 onChange={handleChange}
//                 className="input input-bordered w-96"
//               />
//             </div>
//             <div className="mb-4">
//               <label className="block pb-2">Description:</label>
//               <textarea
//                 name="description"
//                 value={formData.description}
//                 onChange={handleChange}
//                 className="textarea textarea-bordered w-96 h-24"
//               />
//             </div>
//             <div className="mb-4">
//               <label className="flex flex-col gap-y-1 pb-2">
//                 Available dates for property viewing:
//                 <span className="text-gray-500 text-sm ml-1">
//                   (Select dates when visitors can view the property)
//                 </span>
//               </label>
//               <DatePicker
//                 selected={null}
//                 onChange={(date: Date | null) => handleDateChange(date)}
//                 className="input input-bordered w-96"
//                 dateFormat="yyyy-MM-dd"
//                 inline
//                 highlightDates={selectedDates}
//                 isClearable
//               />

//               <div className="flex flex-wrap mt-2">
//                 {selectedDates.map((date) => (
//                   <span
//                     key={date.toISOString()}
//                     className="bg-gray-200 p-2 rounded-lg m-1"
//                   >
//                     {date.toISOString().split("T")[0]}
//                   </span>
//                 ))}
//               </div>
//             </div>

//             {formData.action === "rent" && (
//               <>
//                 <div className="mb-4">
//                   <label className="block pb-2">Available Date for Rent:</label>
//                   <input
//                     type="date"
//                     name="availableDateForRent"
//                     value={formData.availableDateforRent}
//                     onChange={handleChange}
//                     className="input input-bordered w-96"
//                   />
//                 </div>
//                 <div className="mb-4">
//                   <label className="block pb-2">Rent Price:</label>
//                   <input
//                     type="number"
//                     name="rentPrice"
//                     value={formData.RentPrice}
//                     onChange={handleChange}
//                     className="input input-bordered w-96"
//                   />
//                 </div>
//                 <div className="mb-4">
//                   <label className="block pb-2">Rent Duration:</label>
//                   <select
//                     name="rentDuration"
//                     value={formData.rentDuration}
//                     //onChange={handleChange}
//                     className="input input-bordered w-96"
//                   >
//                     <option value="day">Day</option>
//                     <option value="week">Week</option>
//                     <option value="month">Month</option>
//                   </select>
//                 </div>
//               </>
//             )}
//           </div>
//         </div>
//         <div className="flex flex-row justify-between mt-4">
//           <button onClick={onClose} className="btn bg-red-500 text-white p-2">
//             Cancel
//           </button>
//           <button
//             onClick={handleSave}
//             className="btn bg-yellow-500 text-white py-2 px-4"
//           >
//             Save
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EditREModal;
