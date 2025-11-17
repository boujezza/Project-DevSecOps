import React from "react";
// import REPostCard from "./PostCard";
// import VHPostCard from "./VHPostCard";
// import { Post } from "../../../Types/postsDataTypes";

// interface PostCardWrapperProps {
//   listing: Post;
//   onEdit?: (postId: string) => void;
//   onToggleFavorite: (postId: string) => void;
//   onCardClick: (postId: string, category: string) => void;
//   onModifyState?: (postId: string, newState: string) => void;
// }

// const PostCardWrapper: React.FC<PostCardWrapperProps> = ({
//   listing,
//   onEdit,
//   onToggleFavorite,
//   onCardClick,
//   onModifyState,
// }) => {
//   const price =
//     listing.action === "rent" ? listing.RentPrice : listing.SalePrice;
//   const displayPrice = price !== undefined ? price : "N/A";

//   const commonProps = {
//     images: { path: listing.images.path, primaryImage: listing.images.primaryImage},
//     action: listing.action,
//     address: listing.address,
//     subCategory: listing.subCategory,
//     FullName: listing.FullName,
//     price: displayPrice, 
//     isFavorite: listing.isFavorite,
//     onToggleFavorite: () => onToggleFavorite(listing._id),
//     onCardClick: () => onCardClick(listing._id, listing.category),
//     onEdit: onEdit ? () => onEdit(listing._id) : undefined,
//     onModifyState: onModifyState
//       ? (newState: string) => onModifyState(listing._id, newState)
//       : undefined,
//     showEditButton: !!onEdit,
//   };


//   if (listing.category === "realEstate") {
//     return <REPostCard {...commonProps} />;
//   } else if (listing.category === "vehicle") {
//     return <VHPostCard {...commonProps} Brand={listing.Brand} />;
//   } else {
//     return null;
//   }
// };

// export default PostCardWrapper;
