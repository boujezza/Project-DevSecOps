import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { useBreadcrumbs } from "../../../Context/BreadCrumbsContext";
import Breadcrumbs from "../../Util/Breadcrumbs";
import PropertyDetails from "../Components/ListingDetailsPost/PropertyDetails";
import { axiosPrivate } from "../../../api/auth";
import { REPostDetails } from "../../../Types/postsDataTypes";
import { useAuth } from "../../../Hooks/AuthProvider";
import BASE_URL from "../../../config";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";

const REListingDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [listing, setListing] = useState<REPostDetails | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [chatError, setChatError] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  const { setBreadcrumbs } = useBreadcrumbs();
  const { isAuthenticated, showLoginModal } = useAuth();

  useEffect(() => {
    const fetchPostDetails = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/api/v1/posts/${id}`);
        setListing(response.data.data);
        setLoading(false);

        setBreadcrumbs([
          { path: "/", label: "Accueil" },
          { path: "/real-estate-home", label: "Immobilier" },
          {
            path: response.data.data.action === "sell" 
              ? "/real-estate/posts-for-sell" 
              : "/real-estate/posts-for-rent",
            label: response.data.data.action === "sell" 
              ? "À Vendre" 
              : "À Louer",
          },
          { path: `/real-estate/listing/${id}`, label: `Détails` },
        ]);
      } catch (error: any) {
        setError(
          error.response?.data?.message || error.message || "Échec du chargement"
        );
        setLoading(false);
      }
    };
    fetchPostDetails();
  }, [id, setBreadcrumbs]);

  const handleOpenConversation = async () => {
    if (!isAuthenticated) {
      showLoginModal();
      return;
    }

    try {
      const response = await axiosPrivate.post(`${BASE_URL}/api/v1/chat`, {
        postId: id,
      });

      if (response.data?.data?._id) {
        navigate(`/chat/${response.data.data._id}`);
      } else {
        console.error("Structure de réponse inattendue:", response);
      }
    } catch (error: any) {
      console.error("Échec de l'ouverture de la conversation:", error);
      setChatError(
        error.response?.data?.message === "Chat already exists !!"
          ? "Vous avez déjà une conversation avec ce propriétaire. Veuillez vérifier votre messagerie."
          : "Échec de l'ouverture de la conversation. Veuillez réessayer plus tard."
      );
    }
  };

  const nextImage = () => {
    if (listing?.Image?.path?.length) {
      setCurrentImageIndex(prev => 
        prev === listing.Image.path.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (listing?.Image?.path?.length) {
      setCurrentImageIndex(prev => 
        prev === 0 ? listing.Image.path.length - 1 : prev - 1
      );
    }
  };

  const openImageModal = (index: number) => {
    setCurrentImageIndex(index);
    setIsModalOpen(true);
  };

  if (loading) return <div className="flex justify-center items-center h-screen">Chargement...</div>;
  if (error) return <div className="text-red-500 text-center p-8">Erreur: {error}</div>;
  if (!listing) return <div className="text-center p-8">Aucune annonce trouvée.</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Image Modal */}
      {isModalOpen && listing?.Image?.path && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div className="relative w-full h-full flex items-center justify-center">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setIsModalOpen(false);
              }}
              className="absolute top-4 right-4 text-white hover:text-gray-300 z-10 bg-black/50 rounded-full p-2"
            >
              <FiX className="w-6 h-6" />
            </button>
            <div className="max-w-[90vw] max-h-[90vh] flex items-center justify-center">
              <img
                src={listing.Image.path[currentImageIndex]}
                alt={`Propriété ${currentImageIndex + 1}`}
                className="max-h-[80vh] max-w-[80vw] object-contain"
              />
            </div>
            {listing.Image.path.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); prevImage(); }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-3 rounded-full shadow-md transition-all"
                >
                  <FiChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); nextImage(); }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-3 rounded-full shadow-md transition-all"
                >
                  <FiChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Header Section */}
      <header className="mb-8">
        <Breadcrumbs />
      </header>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Image Gallery and Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Smaller Main Image Container */}
          <div className="relative bg-white rounded-xl shadow-md overflow-hidden mx-auto max-w-[500px]">
            {listing?.Image?.path?.length ? (
              <>
                <button 
                  onClick={() => openImageModal(currentImageIndex)}
                  className="w-full h-full block focus:outline-none"
                >
                  <div className="w-full aspect-[4/3] flex items-center justify-center bg-gray-100">
                    <img
                      src={listing.Image.path[currentImageIndex]}
                      alt={`Propriété ${currentImageIndex + 1}`}
                      className="w-full h-full object-contain cursor-pointer hover:opacity-90 transition-opacity"
                    />
                  </div>
                </button>
                {listing.Image.path.length > 1 && (
                  <>
                    <button
                      onClick={(e) => { e.stopPropagation(); prevImage(); }}
                      className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md transition-all"
                    >
                      <FiChevronLeft className="w-4 h-4 md:w-6 md:h-6" />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); nextImage(); }}
                      className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md transition-all"
                    >
                      <FiChevronRight className="w-4 h-4 md:w-6 md:h-6" />
                    </button>
                  </>
                )}
              </>
            ) : (
              <div className="w-full aspect-[4/3] bg-gray-200 flex items-center justify-center">
                <span className="text-gray-500">Aucune image disponible</span>
              </div>
            )}
          </div>

          {/* Thumbnail Navigation */}
          {listing?.Image?.path?.length > 1 && (
            <div className="flex space-x-2 overflow-x-auto pb-2 justify-center max-w-[500px] mx-auto">
              {listing.Image.path.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`flex-shrink-0 w-16 h-12 md:w-20 md:h-16 rounded-md overflow-hidden border-2 ${
                    currentImageIndex === index
                      ? "border-blue-500"
                      : "border-transparent"
                  }`}
                >
                  <img
                    src={img}
                    alt={`Miniature ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Title, Price and Address */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h1 className="text-xl md:text-2xl font-bold text-gray-900">
              {listing.subCategory} à {listing.action === "sell" ? "vendre" : "louer"}
            </h1>
            <div className="mt-2 text-lg md:text-xl font-semibold text-blue-600">
              {listing.action === "rent"
                ? `${listing.RentPrice} €/mois`
                : `${listing.SalePrice} €`}
            </div>
            <p className="mt-1 text-base md:text-lg text-gray-600">
              {listing.Address?.street}, {listing.Address?.city}
            </p>
          </div>

          {/* Property Description */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden p-6">
            <h2 className="text-lg md:text-xl font-bold text-gray-900 mb-4">
              Description
            </h2>
            <p className="text-gray-700 whitespace-pre-line">
              {listing.description || "Aucune description fournie"}
            </p>
          </div>

          {/* Property Details */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="p-6">
              <h2 className="text-lg md:text-xl font-bold text-gray-900 mb-4">
                Détails du bien
              </h2>
              <PropertyDetails 
                {...listing}
              />
            </div>
          </div>
        </div>

        {/* Right Column - Owner Information */}
        <div className="space-y-6">
          {/* Owner Contact Card */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden p-6">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
                {listing.FullName?.charAt(0).toUpperCase() || "P"}
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-900">
                  {listing.FullName || "Propriétaire"}
                </h3>
                <p className="text-gray-600">Propriétaire</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <svg
                  className="w-5 h-5 text-gray-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <span className="text-gray-900">{listing.phone}</span>
              </div>

              <button
                onClick={handleOpenConversation}
                className="w-full py-2 md:py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition duration-200 flex items-center justify-center space-x-2"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
                <span className="text-sm md:text-base">Contacter le propriétaire</span>
              </button>

              {chatError && (
                <p className="mt-2 text-sm text-red-500 text-center">
                  {chatError}
                </p>
              )}
            </div>

            <div className="mt-6 md:mt-8 pt-4 md:pt-6 border-t border-gray-200">
              <h4 className="text-sm font-medium text-gray-500 mb-2 md:mb-3">
                DISPONIBILITÉ
              </h4>
              <div className="space-y-2 md:space-y-3">
                <div>
                  <p className="text-xs md:text-sm text-gray-500">Date de visite</p>
                  <p className="text-sm md:text-base font-medium">{listing.availableDate}</p>
                </div>
                {listing.action === "rent" && (
                  <div>
                    <p className="text-xs md:text-sm text-gray-500">Date de location</p>
                    <p className="text-sm md:text-base font-medium">
                      {listing.availableDateforRent}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Quick Facts */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden p-6">
            <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-3 md:mb-4">
              Caractéristiques
            </h3>
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              <div>
                <p className="text-xs md:text-sm text-gray-500">Catégorie</p>
                <p className="text-sm md:text-base font-medium">{listing.category}</p>
              </div>
              <div>
                <p className="text-xs md:text-sm text-gray-500">Type</p>
                <p className="text-sm md:text-base font-medium">{listing.subCategory}</p>
              </div>
              <div>
                <p className="text-xs md:text-sm text-gray-500">Surface</p>
                <p className="text-sm md:text-base font-medium">
                  {listing.Space} m<sup>2</sup>
                </p>
              </div>
              <div>
                <p className="text-xs md:text-sm text-gray-500">Étages</p>
                <p className="text-sm md:text-base font-medium">{listing.Nbfloor}</p>
              </div>
              <div>
                <p className="text-xs md:text-sm text-gray-500">Année de construction</p>
                <p className="text-sm md:text-base font-medium">{listing.ConstructionYear}</p>
              </div>
              <div>
                <p className="text-xs md:text-sm text-gray-500">État</p>
                <p className="text-sm md:text-base font-medium">{(listing as any).Tag?.tagName?.[0] || "-"}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default REListingDetails;