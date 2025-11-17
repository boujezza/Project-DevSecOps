import React, { useState } from "react";
import { axiosPrivate } from "../../../api/auth";
import { IoHeartOutline, IoHeart } from "react-icons/io5";
import { FaEdit, FaTrash, FaCheck, FaTimes } from "react-icons/fa";

interface Address {
  city: string;
  street: string;
  postal_code: number;
}

interface Images {
  path: string[];
  primaryImage: string;
}

export interface PostCardProps {
  Image: Images;
  action: string;
  Address: Address;
  subCategory: string;
  FullName: string;
  price: number;
  rentDuration?: string;
  TruckType?: string;
  OtherType?: string;
  MotoSubType?: string;
  extra?: string;
  postId?: string;
  postOwnerId?: string;
  isFavorite?: boolean;
  onToggleFavorite?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  onCardClick?: () => void;
  onEdit?: () => void;
  onApprove?: () => void;
  onReject?: () => void;
  onModifyState?: (newState: string) => void;
  onDelete?: () => void;
  showAvailabilityButton?: boolean;
  showEditButton?: boolean;
  showFavoriteButton?: boolean;
  showDeleteButton?: boolean;
  showApproveButton?: boolean;
  showRejectButton?: boolean;
}

const PostCard: React.FC<PostCardProps> = ({
  Image,
  action,
  Address,
  subCategory,
  FullName,
  price,
  rentDuration,
  TruckType,
  OtherType,
  MotoSubType,
  extra,
  postId,
  isFavorite,
  onToggleFavorite,
  onCardClick,
  onEdit,
  onApprove,
  onReject,
  onModifyState,
  onDelete,
  showEditButton = false,
  showFavoriteButton = true,
  showDeleteButton = false,
  showApproveButton = false,
  showRejectButton = false,
  showAvailabilityButton = false,
}) => {
  const [isAvailable, setIsAvailable] = useState(true);

  const handleToggleAvailability = async () => {
    const newStatus = isAvailable ? "Unavailable" : "Available";
    try {
      await axiosPrivate.put(`/api/posts/${postId}/status`, {
        status: newStatus,
      });
      setIsAvailable(!isAvailable);
      if (onModifyState) {
        onModifyState(newStatus);
      }
    } catch (error) {
      console.error("Failed to update status:", error);
    }
  };

  const displayPrice =
    action === "rent" ? `${price} TND/${rentDuration}` : `${price} TND`;

  return (
    <div 
      className="w-full sm:w-1/3 lg:w-1/4 xl:w-1/5 p-2 transition-transform duration-200 hover:scale-[1.02]"
      onClick={onCardClick}
    >
      <div className={`flex flex-col h-full rounded-lg shadow-sm overflow-hidden bg-white border border-gray-100 hover:shadow-md transition-shadow ${extra || ""}`}>
        {/* Image Container */}
        <div className="relative h-40 w-full overflow-hidden">
          <img
            src={Image.primaryImage}
            alt="Property"
            className="w-full h-full object-cover"
          />
          
          {/* Favorite Button */}
          {showFavoriteButton && (
            <button
              onClick={onToggleFavorite}
              className="absolute right-2 top-2 flex items-center justify-center rounded-full bg-white/90 p-1.5 text-brand-500 hover:text-red-500 transition-colors"
              aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
            >
              {isFavorite ? (
                <IoHeart className="text-red-500 text-lg" />
              ) : (
                <IoHeartOutline className="text-lg" />
              )}
            </button>
          )}
        </div>

        {/* Content Container */}
        <div className="p-3 flex flex-col flex-grow">
          {/* Price - Updated to left-aligned without background */}
          <p className="text-right text-amber-800 font-bold text-sm mb-1">
            {displayPrice}
          </p>

          {/* Address */}
          <h3 className="text-md font-bold text-gray-800 mb-0.5 text-left">
            {Address.city}, {Address.street}
          </h3>
          <p className="text-gray-500 text-xs mb-1 text-left">
            {subCategory} for {action}
          </p>

          {/* Special Types */}
          {subCategory === "Truck" && TruckType && (
            <p className="text-xs text-gray-600 mb-0.5 text-left">Truck Type: {TruckType}</p>
          )}
          {subCategory === "Other" && OtherType && (
            <p className="text-xs text-gray-600 mb-0.5 text-left">Type: {OtherType}</p>
          )}
          {subCategory === "Motos" && MotoSubType && (
            <p className="text-xs text-gray-600 mb-0.5 text-left">Moto Type: {MotoSubType}</p>
          )}

          {/* Owner */}
          <p className="text-xs text-gray-500 mt-1 text-left">
            Posted by <span className="font-medium">{FullName}</span>
          </p>

          {/* Action Buttons */}
          <div className="mt-2 pt-2 border-t border-gray-100 flex flex-wrap gap-1.5 justify-start">
            {showEditButton && onEdit && (
              <button
                className="flex items-center gap-1 bg-yellow-100 hover:bg-yellow-200 text-yellow-800 px-2 py-0.5 rounded text-xs transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit();
                }}
              >
                <FaEdit size={10} /> Edit
              </button>
            )}

            {showDeleteButton && onDelete && (
              <button
                className="flex items-center gap-1 bg-red-100 hover:bg-red-200 text-red-800 px-2 py-0.5 rounded text-xs transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete();
                }}
              >
                <FaTrash size={10} /> Delete
              </button>
            )}

            {showApproveButton && onApprove && (
              <button
                className="flex items-center gap-1 bg-green-100 hover:bg-green-200 text-green-800 px-2 py-0.5 rounded text-xs transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  onApprove();
                }}
              >
                <FaCheck size={10} /> Approve
              </button>
            )}

            {showRejectButton && onReject && (
              <button
                className="flex items-center gap-1 bg-red-100 hover:bg-red-200 text-red-800 px-2 py-0.5 rounded text-xs transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  onReject();
                }}
              >
                <FaTimes size={10} /> Reject
              </button>
            )}

            {showAvailabilityButton && (
              <button
                className={`flex items-center gap-1 ${
                  isAvailable ? "bg-red-100 hover:bg-red-200 text-red-800" : "bg-green-100 hover:bg-green-200 text-green-800"
                } px-2 py-0.5 rounded text-xs transition-colors`}
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleAvailability();
                }}
              >
                {isAvailable ? "Unavailable" : "Available"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostCard;