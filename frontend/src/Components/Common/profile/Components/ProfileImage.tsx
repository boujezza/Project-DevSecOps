// import React, { useRef, useState, useEffect } from "react";
// import { axiosPrivate } from "../../../../api/auth";
// import Avatar from "../../../../img/Avatar.png";
// import { MdCameraAlt } from "react-icons/md";

// const ProfileImage: React.FC = () => {
//   const fileInputRef = useRef<HTMLInputElement>(null);
//   const [selectedFile, setSelectedFile] = useState<File | null>(null);
//   const [imagePreview, setImagePreview] = useState<string | null>(null);

//   useEffect(() => {
//     const storedProfilePic = sessionStorage.getItem("profilePicUrl");
//     if (storedProfilePic) {
//       setImagePreview(`${storedProfilePic}?t=${new Date().getTime()}`); // Cache busting
//     } else {
//       setImagePreview(Avatar);
//     }
//   }, []);

//   const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const file = event.target.files ? event.target.files[0] : null;
//     if (file) {
//       setSelectedFile(file);
//       setImagePreview(URL.createObjectURL(file));
//     }
//   };

//   const handleUpload = async () => {
//     if (selectedFile) {
//       const formData = new FormData();
//       formData.append("images", selectedFile);

//       try {
//         const response = await axiosPrivate.post(
//           "http://localhost:3000/api/v1/profile/uploadPicture",
//           formData,
//           {
//             headers: {
//               "Content-Type": "multipart/form-data",
//             },
//           }
//         );
//         const newProfilePicUrl = response.data.data.profilePicUrl;
//         sessionStorage.setItem("profilePicUrl", newProfilePicUrl);
//         setImagePreview(`${newProfilePicUrl}?t=${new Date().getTime()}`); // Cache busting
//       } catch (error) {
//         console.error("Error uploading profile image:", error);
//       }
//     }
//   };

//   const handleIconClick = () => {
//     fileInputRef.current?.click();
//   };

//   return (
//     <>
//       <div className="relative -bottom-32 flex h-32 w-32 items-center justify-center rounded-full border-[4px] border-white ">
//         <img
//           className="h-full w-full rounded-full"
//           src={imagePreview || Avatar}
//           alt="Profile"
//         />
//         <div className="absolute bottom-0 right-0 mr-2">
//           <MdCameraAlt
//             className="w-6 h-6 cursor-pointer"
//             onClick={handleIconClick}
//           />
//         </div>
//       </div>
//       <input
//         type="file"
//         ref={fileInputRef}
//         onChange={handleFileChange}
//         style={{ display: "none" }}
//       />
//       {selectedFile && <button onClick={handleUpload}>Upload</button>}
//     </>
//   );
// };

// export default ProfileImage;




import React, { useRef, useState, useEffect } from "react";
import { axiosPrivate } from "../../../../api/auth";
import axios from "axios";
import Avatar from "../../../../img/Avatar.png";
import { MdCameraAlt } from "react-icons/md";
import BASE_URL from "../../../../config";
const ProfileImage: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  useEffect(() => {
    const storedProfilePic = sessionStorage.getItem("profilePicUrl");
    if (storedProfilePic) {
      setImagePreview(`${storedProfilePic}?t=${new Date().getTime()}`); // Cache busting
    } else {
      setImagePreview(Avatar);
    }
  }, []);

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files ? event.target.files[0] : null;
    if (file) {
      setSelectedFile(file);
      setImagePreview(URL.createObjectURL(file));

      // Automatically upload the file
      await handleUpload(file);
    }
  };

  const handleUpload = async (file: File) => {
    if (file) {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "AutoHomeWebsite");

      try {
        const response = await axios.post(
          "https://api.cloudinary.com/v1_1/dw0dw0pnx/image/upload",
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
        console.log("profile image response from cloud :", response);
        const newProfilePicUrl = response.data.secure_url;
        sessionStorage.setItem("profilePicUrl", newProfilePicUrl);
        setImagePreview(`${newProfilePicUrl}?t=${new Date().getTime()}`);

        // Save profile picture URL to backend
        const uploadImage = await axiosPrivate.post(
          `${BASE_URL}/api/v1/profile/uploadPicture`,
          {
            profilePicUrl: newProfilePicUrl,
          }
        );
        console.log("save image response:", uploadImage);
      } catch (error) {
        console.error("Error uploading profile image:", error);
      }
    }
  };

  const handleIconClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <>
      <div className="relative -bottom-32 flex h-32 w-32 items-center justify-center rounded-full border-[4px] border-white ">
        <img
          className="h-full w-full rounded-full"
          src={imagePreview || Avatar}
          alt="Profile"
        />
        <div className="absolute bottom-0 right-0 mr-2">
          <MdCameraAlt
            className="w-6 h-6 cursor-pointer"
            onClick={handleIconClick}
          />
        </div>
      </div>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        style={{ display: "none" }}
      />
    </>
  );
};

export default ProfileImage;
