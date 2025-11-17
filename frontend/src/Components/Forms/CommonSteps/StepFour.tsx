import React, { useRef, useState, useEffect } from "react";
import { useFormContext } from "react-hook-form";
import axios from "axios";
import { MyFormData } from "../../../Types/FormTypes";

const StepFour: React.FC = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [primaryImageIndex, setPrimaryImageIndex] = useState<number | null>(
    null
  );
  const [uploadStatus, setUploadStatus] = useState<
    "idle" | "success" | "error" | "noFiles"
  >("idle");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const {
    register,
    setValue,
    formState: { errors },
    clearErrors,
    trigger,
  } = useFormContext<MyFormData>();

  const [uploadedImageUrls, setUploadedImageUrls] = useState<string[]>([]);

  useEffect(() => {
    register("Image.path", { required: "At least one image is required" });
    register("Image.primaryImage", { required: "Primary image is required" });
  }, [register]);

  useEffect(() => {
    if (files.length > 0) {
      uploadImages();
    }
  }, [files]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      setFiles(selectedFiles);

      const urls = selectedFiles.map((file) => URL.createObjectURL(file));
      setPreviewUrls(urls);
      clearErrors("Image.path");
      setUploadStatus("idle");
    }
  };

  const removeFile = (index: number) => {
    const updatedFiles = files.filter((_, i) => i !== index);
    setFiles(updatedFiles);

    const updatedUrls = previewUrls.filter((_, i) => i !== index);
    setPreviewUrls(updatedUrls);

    if (primaryImageIndex === index) {
      setPrimaryImageIndex(null);
      setValue("Image.primaryImage", ""); // Clear the primary image value
    } else if (primaryImageIndex !== null && index < primaryImageIndex) {
      setPrimaryImageIndex(primaryImageIndex - 1);
    }
  };

  const handlePrimaryImageSelect = (index: number) => {
    setPrimaryImageIndex(index);
    setValue("Image.primaryImage", uploadedImageUrls[index]); // Update the primary image value with the uploaded image URL
    clearErrors("Image.primaryImage");
    trigger(); // Trigger form validation
  };

  const uploadImages = async () => {
    if (!files.length) {
      setUploadStatus("noFiles");
      return;
    }

    const urlsToUpload = [];
    const uploadedUrls = [];

    try {
      for (const file of files) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", "AutoHomeWebsite");

        const response = await axios.post(
          "https://api.cloudinary.com/v1_1/dw0dw0pnx/image/upload",
          formData
        );
        console.log("Upload success:", response.data.secure_url);
        urlsToUpload.push(response.data.secure_url);
      }

      setUploadedImageUrls(urlsToUpload);

      setValue("Image.path", urlsToUpload);

      // Set the primary image to the first uploaded image if not already set
      if (primaryImageIndex === null) {
        setPrimaryImageIndex(0);
        setValue("Image.primaryImage", urlsToUpload[0]);
      } else {
        // Ensure that primaryImage is one of the path URLs
        setValue("Image.primaryImage", urlsToUpload[primaryImageIndex]);
      }

      setUploadStatus("success");
    } catch (error) {
      console.error("Upload failed:", error);
      setUploadStatus("error");
    }
  };

  const triggerFileInputAndUpload = (event: React.MouseEvent) => {
    event.preventDefault();
    fileInputRef.current?.click();
  };

  return (
    <div className="flex flex-col items-center justify-center">
      <span className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-700 my-4 pb-8">
        Add and upload images for your property
      </span>

      <div className="flex flex-wrap justify-center items-center gap-2 mb-4">
        {previewUrls.map((url, index) => (
          <div key={index} className="relative">
            <img
              src={url}
              alt={`Preview ${index}`}
              className={`w-24 sm:w-32 md:w-40 lg:w-48 h-autoobject-cover ${
                primaryImageIndex === index ? "border-4 border-blue-500" : ""
              }`}
              onClick={() => handlePrimaryImageSelect(index)}
            />
            <button
              className="absolute top-0 right-0 bg-red-500 text-white rounded-full p-1"
              onClick={() => removeFile(index)}
            >
              &times;
            </button>
            {primaryImageIndex !== index && (
              <button
                className="absolute bottom-0 right-0 bg-yellow-500 text-white rounded-full p-1"
                onClick={() => handlePrimaryImageSelect(index)}
              >
                Set as Primary
              </button>
            )}
          </div>
        ))}
      </div>
      {errors.Image?.path && (
        <p className="text-red-500">{errors.Image.path.message}</p>
      )}
      {errors.Image?.primaryImage && (
        <p className="text-red-500">{errors.Image.primaryImage.message}</p>
      )}
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        multiple
        accept="image/*"
        onChange={handleFileChange}
      />

      <button
        className="btn file-input file-input-bordered focus:outline-none border-yellow-500 hover:text-white hover:bg-yellow-500 file-input-info w-full max-w-xs sm:max-w-sm md:max-w-md"
        onClick={triggerFileInputAndUpload}
      >
        Add Images
      </button>

      {uploadStatus === "success" && (
        <p className="text-green-500">Images successfully uploaded!</p>
      )}
      {uploadStatus === "error" && (
        <p className="text-red-500">
          Failed to upload images. Please try again.
        </p>
      )}
      {uploadStatus === "noFiles" && (
        <p className="text-red-500">Please select files to upload.</p>
      )}
    </div>
  );
};

export default StepFour;



// import React, { useRef, useState, useEffect } from "react";
// import { useFormContext } from "react-hook-form";
// import axios from "axios";
// import { MyFormData } from "../../../Types/FormTypes";

// const StepFour: React.FC = () => {
//   const [files, setFiles] = useState<File[]>([]);
//   const [previewUrls, setPreviewUrls] = useState<string[]>([]);
//   const [uploadStatus, setUploadStatus] = useState<
//     "idle" | "success" | "error" | "noFiles"
//   >("idle");
//   const fileInputRef = useRef<HTMLInputElement>(null);
//   const {
//     register,
//     setValue,
//     formState: { errors },
//     clearErrors,
//   } = useFormContext<MyFormData>();

//   useEffect(() => {
//     register("images", { required: "At least one image is required" });
//   }, [register]);

//   useEffect(() => {
//     if (files.length > 0) {
//       uploadImages();
//     }
//   }, [files]);

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files) {
//       const selectedFiles = Array.from(e.target.files);
//       setFiles(selectedFiles);

//       const urls = selectedFiles.map((file) => URL.createObjectURL(file));
//       setPreviewUrls(urls);
//       clearErrors("images");
//       setUploadStatus("idle");
//     }
//   };

//   const removeFile = (index: number) => {
//     const updatedFiles = files.filter((_, i) => i !== index);
//     setFiles(updatedFiles);

//     const updatedUrls = previewUrls.filter((_, i) => i !== index);
//     setPreviewUrls(updatedUrls);
//   };

//   const uploadImages = async () => {
//     if (!files.length) {
//       setUploadStatus("noFiles");
//       return;
//     }

//     const uploadedImageUrls = [];

//     try {
//       for (const file of files) {
//         const formData = new FormData();
//         formData.append("file", file);
//         formData.append("upload_preset", "AutoHomeWebsite");

//         const response = await axios.post(
//           "https://api.cloudinary.com/v1_1/dw0dw0pnx/image/upload",
//           formData
//         );
//         console.log("Upload success:", response.data.secure_url);
//         uploadedImageUrls.push(response.data.secure_url);
//       }

//       setValue("images", uploadedImageUrls);
//       setUploadStatus("success");
//     } catch (error) {
//       console.error("Upload failed:", error);
//       setUploadStatus("error");
//     }
//   };

//   const triggerFileInputAndUpload = (event: React.MouseEvent) => {
//     event.preventDefault();
//     fileInputRef.current?.click();
//   };
//   return (
//     <div className="flex flex-col items-center justify-center">
//       <span className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-700 my-4 pb-8">
//         Add and upload images for your property
//       </span>

//       <div className="flex flex-wrap justify-center items-center gap-2 mb-4">
//         {previewUrls.map((url, index) => (
//           <div key={index} className="relative">
//             <img
//               src={url}
//               alt={`Preview ${index}`}
//               className="w-24 sm:w-32 md:w-40 lg:w-48 h-auto object-cover"
//             />
//             <button
//               className="absolute top-0 right-0 bg-red-500 text-white rounded-full p-1"
//               onClick={() => removeFile(index)}
//             >
//               &times;
//             </button>
//           </div>
//         ))}
//       </div>
//       {errors.images && <p className="text-red-500">{errors.images.message}</p>}
//       <input
//         ref={fileInputRef}
//         type="file"
//         className="hidden"
//         multiple
//         accept="image/*"
//         onChange={handleFileChange}
//       />

//       <button
//         className="btn file-input file-input-bordered focus:outline-none border-yellow-500 hover:text-white hover:bg-yellow-500 file-input-info w-full max-w-xs sm:max-w-sm md:max-w-md"
//         onClick={triggerFileInputAndUpload}
//       >
//         Add Images
//       </button>

//       {uploadStatus === "success" && (
//         <p className="text-green-500">Images successfully uploaded!</p>
//       )}
//       {uploadStatus === "error" && (
//         <p className="text-red-500">
//           Failed to upload images. Please try again.
//         </p>
//       )}
//       {uploadStatus === "noFiles" && (
//         <p className="text-red-500">Please select files to upload.</p>
//       )}
//     </div>
//   );
// };

// export default StepFour;
