import React from "react";
// import REpost from "./REpost";
// import VHpost from "./VHpost";
// import { Post } from "../../../Types/postsDataTypes";

// interface PostCardWrapperProps {
//   listing: Post;
//   onEdit?: (postId: string) => void;
//   onCardClick: (postId: string, category: string) => void;
//   onModifyState?: (postId: string, newState: string) => void;
// }

// const PostWrapped: React.FC<PostCardWrapperProps> = ({
//   listing,
//   onEdit,
//   onCardClick,
//   onModifyState,
// }) => {
//   const price =
//     listing.action === "rent" ? listing.RentPrice : listing.SalePrice;
//   const displayPrice = price !== undefined ? price : "N/A";

//   const commonProps = {
//     images: listing.images,
//     action: listing.action,
//     address: listing.address, // Ensure this is of type Address
//     subCategory: listing.subCategory,
//     FullName: listing.FullName,
//     SalePrice: listing.SalePrice,
//     RentPrice: listing.RentPrice,
//     onCardClick: () => onCardClick(listing._id, listing.category),
//     onEdit: onEdit ? () => onEdit(listing._id) : undefined,
//     onModifyState: onModifyState
//       ? (newState: string) => onModifyState(listing._id, newState)
//       : undefined,
//     showEditButton: !!onEdit,
//   };

//   if (listing.category === "realEstate") {
//     return <REpost {...commonProps} />;
//   } else if (listing.category === "vehicle") {
//     return <VHpost {...commonProps} Brand={listing.Brand} />;
//   } else {
//     return null;
//   }
// };

// export default PostWrapped;
