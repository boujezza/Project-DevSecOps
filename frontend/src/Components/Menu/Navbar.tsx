import { useState, useEffect, Fragment } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, Transition } from "@headlessui/react";
import classnames from "classnames";

import { useModals } from "../../Context/ModalContext";
import { useAuth } from "../../Hooks/AuthProvider";
import { useNotifications } from "../../Context/chat/NotificationContext";

// Import your icons
import { FaChevronDown, FaChevronUp, FaSearch, FaHome, FaBuilding, FaCar, FaPlus, FaUser, FaBars, FaBell, FaCommentDots, FaTimes } from "react-icons/fa";
import { FiLogOut, FiLogIn } from "react-icons/fi";

import Avatar from "../../img/Avatar.png";
import logo5 from "../../img/logo5.png";

// Helper function for classnames
function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const { isAuthenticated, logout, userRole } = useAuth();
  const { openModal } = useModals();
  const {
    notifications,
    fetchUserNotifications,
    handleNotificationClick,
  } = useNotifications();
  const [searchQuery, setSearchQuery] = useState("");
  const [profilePicUrl, setProfilePicUrl] = useState<string | null>(null);
  const [searchCategory, setSearchCategory] = useState("");

  useEffect(() => {
    const storedProfilePic = sessionStorage.getItem("profilePicUrl");
    if (storedProfilePic) {
      setProfilePicUrl(`${storedProfilePic}?t=${new Date().getTime()}`);
    }
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchCategory) {
      alert("Please select a category to search.");
      return;
    }

    if (searchQuery.trim()) {
      navigate(`/${searchCategory}/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery("");
      setIsSearchExpanded(false);
    }
  };

  const handleMobileSearchToggle = () => {
    setIsSearchExpanded(!isSearchExpanded);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetchUserNotifications();
    }
  }, [isAuthenticated, fetchUserNotifications]);

  return (
    <>
      {/* Mobile Top Header with Logo */}
      <div className="fixed top-0 left-0 right-0 bg-white shadow-sm md:hidden z-40">
        <div className="flex items-center justify-start h-16 px-4">
          <Link to="/">
            <img
              src={logo5}
              alt="logo"
              className="h-10 w-auto cursor-pointer hover:opacity-80 transition-opacity"
            />
          </Link>
        </div>
        <div className="h-0.5 bg-blue-500"></div>
      </div>

      {/* Desktop Navbar */}
      <div className={`w-full bg-white shadow-sm hidden md:block fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? 'shadow-md' : ''}`}>
        <div className="mx-auto w-full px-6 h-20 flex justify-between items-center max-w-screen-2xl">
          <div className="flex flex-1 items-center gap-4 py-1">
            <Link to="/" className="flex-shrink-0">
              <img
                src={logo5}
                alt="logo"
                className="w-24 h-14 cursor-pointer hover:opacity-80 transition-opacity"
              />
            </Link>

            {/* Enhanced Search Input with Category Dropdown */}
            <form onSubmit={handleSearch} className="relative ml-6 flex-1 max-w-2xl">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Que recherchez-vous ?"
                  className="pl-6 pr-40 py-3 rounded-full border-2 border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full text-gray-700 placeholder-gray-400 transition-all duration-200 hover:border-gray-300"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />

                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center gap-2">
                  <select
                    className="text-sm bg-white border border-gray-200 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-600"
                    value={searchCategory}
                    onChange={(e) => setSearchCategory(e.target.value)}
                  >
                    <option value="">Catégorie</option>
                    <option value="realEstate">Immobilier</option>
                    <option value="vehicle">Véhicule</option>
                  </select>

                  <button
                    type="submit"
                    className="bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    aria-label="Search"
                  >
                    <FaSearch className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Enhanced Desktop Menu Items */}
          <nav className="flex items-center space-x-1">
            <Link 
              to="/" 
              className="text-gray-700 hover:text-blue-600 px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-lg hover:bg-gray-50"
            >
              Accueil
            </Link>

            {/* Real Estate Dropdown */}
            <Menu as="div" className="relative">
              {({ open }) => (
                <>
                  <Menu.Button className="text-gray-700 hover:text-blue-600 text-sm font-medium focus:outline-none flex items-center px-4 py-2 transition-colors duration-200 rounded-lg hover:bg-gray-50">
                    Immobilier
                    <FaChevronDown className={`ml-1 w-3 h-3 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
                  </Menu.Button>
                  <Transition
                    as={Fragment}
                    enter="transition ease-out duration-200"
                    enterFrom="transform opacity-0 scale-95"
                    enterTo="transform opacity-100 scale-100"
                    leave="transition ease-in duration-150"
                    leaveFrom="transform opacity-100 scale-100"
                    leaveTo="transform opacity-0 scale-95"
                  >
                    <Menu.Items className="absolute left-0 mt-2 w-60 rounded-xl shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-50 border border-gray-100">
                      <div className="py-2">
                        <Menu.Item>
                          {({ active }) => (
                            <Link
                              to="/real-estate/type"
                              className={classNames(
                                active ? "bg-blue-50 text-blue-600" : "text-gray-700",
                                "block px-4 py-3 text-sm hover:bg-blue-50 hover:text-blue-600 transition-colors duration-150"
                              )}
                            >
                              📋 Publications
                            </Link>
                          )}
                        </Menu.Item>
                        <Menu.Item>
                          {({ active }) => (
                            <Link
                              to="/real-estate/list"
                              className={classNames(
                                active ? "bg-blue-50 text-blue-600" : "text-gray-700",
                                "block px-4 py-3 text-sm hover:bg-blue-50 hover:text-blue-600 transition-colors duration-150"
                              )}
                            >
                              🏠 Mes Publications
                            </Link>
                          )}
                        </Menu.Item>
                      </div>
                    </Menu.Items>
                  </Transition>
                </>
              )}
            </Menu>

            {/* Vehicle Dropdown */}
            <Menu as="div" className="relative">
              {({ open }) => (
                <>
                  <Menu.Button className="text-gray-700 hover:text-blue-600 text-sm font-medium focus:outline-none flex items-center px-4 py-2 transition-colors duration-200 rounded-lg hover:bg-gray-50">
                    Véhicules
                    <FaChevronDown className={`ml-1 w-3 h-3 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
                  </Menu.Button>
                  <Transition
                    as={Fragment}
                    enter="transition ease-out duration-200"
                    enterFrom="transform opacity-0 scale-95"
                    enterTo="transform opacity-100 scale-100"
                    leave="transition ease-in duration-150"
                    leaveFrom="transform opacity-100 scale-100"
                    leaveTo="transform opacity-0 scale-95"
                  >
                    <Menu.Items className="absolute left-0 mt-2 w-60 rounded-xl shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-50 border border-gray-100">
                      <div className="py-2">
                        <Menu.Item>
                          {({ active }) => (
                            <Link
                              to="/vehicles/type"
                              className={classNames(
                                active ? "bg-blue-50 text-blue-600" : "text-gray-700",
                                "block px-4 py-3 text-sm hover:bg-blue-50 hover:text-blue-600 transition-colors duration-150"
                              )}
                            >
                              🚗 Voir Publications
                            </Link>
                          )}
                        </Menu.Item>
                        <Menu.Item>
                          {({ active }) => (
                            <Link
                              to="/vehicle/list"
                              className={classNames(
                                active ? "bg-blue-50 text-blue-600" : "text-gray-700",
                                "block px-4 py-3 text-sm hover:bg-blue-50 hover:text-blue-600 transition-colors duration-150"
                              )}
                            >
                              🚙 Mes Publications
                            </Link>
                          )}
                        </Menu.Item>
                      </div>
                    </Menu.Items>
                  </Transition>
                </>
              )}
            </Menu>

            <Link
              to="/addProperty"
              className="text-gray-700 hover:text-blue-600 text-sm font-medium px-4 py-2 transition-colors duration-200 rounded-lg hover:bg-gray-50"
            >
              Ajouter
            </Link>

            {/* Authentication Section */}
            {!isAuthenticated ? (
              <button
                className="px-6 py-2 text-white rounded-lg bg-blue-500 hover:bg-blue-600 transition-all duration-200 font-medium shadow-sm hover:shadow-md"
                onClick={() => openModal("signIn")}
              >
                Se Connecter
              </button>
            ) : (
              userRole === "USER" && (
                <Menu as="div" className="relative ml-4">
                  <Menu.Button className="flex items-center rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 hover:ring-2 hover:ring-blue-200 transition-all duration-200">
                    <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-gray-200 hover:border-blue-300 transition-colors duration-200">
                      <img
                        src={profilePicUrl || Avatar}
                        alt="Profile"
                        className="object-cover w-full h-full"
                      />
                    </div>
                  </Menu.Button>
                  <Transition
                    as={Fragment}
                    enter="transition ease-out duration-200"
                    enterFrom="transform opacity-0 scale-95"
                    enterTo="transform opacity-100 scale-100"
                    leave="transition ease-in duration-150"
                    leaveFrom="transform opacity-100 scale-100"
                    leaveTo="transform opacity-0 scale-95"
                  >
                    <Menu.Items className="absolute right-0 mt-2 w-56 rounded-xl shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-50 border border-gray-100">
                      <div className="py-2">
                        <Menu.Item>
                          {({ active }) => (
                            <Link
                              to="/user/default"
                              className={classNames(
                                active ? "bg-blue-50 text-blue-600" : "text-gray-700",
                                "flex items-center px-4 py-3 text-sm hover:bg-blue-50 hover:text-blue-600 transition-colors duration-150"
                              )}
                            >
                              <FaUser className="mr-3" /> Profile
                            </Link>
                          )}
                        </Menu.Item>
                        <Menu.Item>
                          {({ active }) => (
                            <button
                              className={classNames(
                                active ? "bg-red-50 text-red-600" : "text-gray-700",
                                "flex items-center px-4 py-3 text-sm w-full text-left hover:bg-red-50 hover:text-red-600 transition-colors duration-150"
                              )}
                              onClick={logout}
                            >
                              <FiLogOut className="mr-3" /> Déconnexion
                            </button>
                          )}
                        </Menu.Item>
                      </div>
                    </Menu.Items>
                  </Transition>
                </Menu>
              )
            )}
          </nav>
        </div>
      </div>

      {/* Mobile Search Overlay */}
      {isSearchExpanded && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 md:hidden" onClick={() => setIsSearchExpanded(false)}>
          <div className="absolute top-20 left-4 right-4 bg-white rounded-2xl shadow-2xl p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Rechercher</h3>
              <button
                onClick={() => setIsSearchExpanded(false)}
                className="text-gray-500 hover:text-gray-700 p-1"
              >
                <FaTimes className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSearch} className="space-y-4">
              <input
                type="text"
                placeholder="Que recherchez-vous ?"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
              
              <select
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                value={searchCategory}
                onChange={(e) => setSearchCategory(e.target.value)}
              >
                <option value="">Sélectionner une catégorie</option>
                <option value="realEstate">Immobilier</option>
                <option value="vehicle">Véhicule</option>
              </select>
              
              <button
                type="submit"
                className="w-full bg-blue-500 text-white py-3 rounded-xl hover:bg-blue-600 transition-colors duration-200 font-medium"
              >
                Rechercher
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Floating Search Button (Mobile) */}
      <button
        onClick={handleMobileSearchToggle}
        className="fixed bottom-20 right-4 bg-blue-500 text-white p-4 rounded-full shadow-lg hover:bg-blue-600 transition-all duration-300 transform hover:scale-110 md:hidden z-40"
        aria-label="Search"
      >
        <FaSearch className="w-6 h-6" />
      </button>

      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg md:hidden z-50 border-t border-gray-200">
        <div className="flex justify-around items-center h-16 w-full px-2">
          {/* Home */}
          <Link to="/" className="flex flex-col items-center justify-center text-gray-600 hover:text-blue-500 transition-colors duration-200 p-2">
            <FaHome className="w-6 h-6 mb-1" />
            <span className="text-xs font-medium">Accueil</span>
          </Link>

          {/* Real Estate */}
          <Link to="/real-estate/type" className="flex flex-col items-center justify-center text-gray-600 hover:text-blue-500 transition-colors duration-200 p-2">
            <FaBuilding className="w-6 h-6 mb-1" />
            <span className="text-xs font-medium">Immobilier</span>
          </Link>

          {/* Add Property (Elevated central button) */}
          <Link to="/addProperty" className="flex flex-col items-center justify-center text-white bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 rounded-full p-4 shadow-lg -translate-y-4 transition-all duration-300 transform hover:scale-110">
            <FaPlus className="w-7 h-7 mb-1" />
            <span className="text-xs font-medium">Ajouter</span>
          </Link>

          {/* Vehicles */}
          <Link to="/vehicles/type" className="flex flex-col items-center justify-center text-gray-600 hover:text-blue-500 transition-colors duration-200 p-2">
            <FaCar className="w-6 h-6 mb-1" />
            <span className="text-xs font-medium">Véhicules</span>
          </Link>

          {/* Profile/Auth */}
          {!isAuthenticated ? (
            <button
              className="flex flex-col items-center justify-center text-gray-600 hover:text-blue-500 transition-colors duration-200 p-2"
              onClick={() => openModal("signIn")}
            >
              <FiLogIn className="w-6 h-6 mb-1" />
              <span className="text-xs font-medium">Connexion</span>
            </button>
          ) : (
            <Menu as="div" className="relative">
              {({ open }) => (
                <>
                  <Menu.Button className="flex flex-col items-center justify-center text-gray-600 hover:text-blue-500 transition-colors duration-200 focus:outline-none p-2">
                    <div className="relative">
                      <FaUser className="w-6 h-6 mb-1" />
                      {notifications.length > 0 && (
                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                          {notifications.length}
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-medium">Profil</span>
                  </Menu.Button>
                  <Transition
                    as={Fragment}
                    enter="transition ease-out duration-200"
                    enterFrom="transform opacity-0 scale-95"
                    enterTo="transform opacity-100 scale-100"
                    leave="transition ease-in duration-150"
                    leaveFrom="transform opacity-100 scale-100"
                    leaveTo="transform opacity-0 scale-95"
                  >
                    <Menu.Items className="absolute bottom-full mb-3 right-0 w-52 rounded-xl shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-50 border border-gray-100">
                      <div className="py-2">
                        <Menu.Item>
                          {({ active }) => (
                            <Link
                              to="/user/default"
                              className={classNames(
                                active ? "bg-blue-50 text-blue-600" : "text-gray-700",
                                "flex items-center px-4 py-3 text-sm hover:bg-blue-50 hover:text-blue-600 transition-colors duration-150"
                              )}
                            >
                              <FaUser className="mr-3" /> Mon Profil
                            </Link>
                          )}
                        </Menu.Item>
                        <Menu.Item>
                          {({ active }) => (
                            <Link
                              to="/chat"
                              className={classNames(
                                active ? "bg-blue-50 text-blue-600" : "text-gray-700",
                                "flex items-center px-4 py-3 text-sm hover:bg-blue-50 hover:text-blue-600 transition-colors duration-150"
                              )}
                            >
                              <FaCommentDots className="mr-3" /> Messages
                            </Link>
                          )}
                        </Menu.Item>
                        <Menu.Item>
                          {({ active }) => (
                            <Link
                              to="/notifications"
                              className={classNames(
                                active ? "bg-blue-50 text-blue-600" : "text-gray-700",
                                "flex items-center px-4 py-3 text-sm hover:bg-blue-50 hover:text-blue-600 transition-colors duration-150"
                              )}
                            >
                              <FaBell className="mr-3" /> 
                              Notifications 
                              {notifications.length > 0 && (
                                <span className="ml-auto bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                  {notifications.length}
                                </span>
                              )}
                            </Link>
                          )}
                        </Menu.Item>
                        <Menu.Item>
                          {({ active }) => (
                            <button
                              className={classNames(
                                active ? "bg-red-50 text-red-600" : "text-gray-700",
                                "flex items-center px-4 py-3 text-sm w-full text-left hover:bg-red-50 hover:text-red-600 transition-colors duration-150"
                              )}
                              onClick={logout}
                            >
                              <FiLogOut className="mr-3" /> Déconnexion
                            </button>
                          )}
                        </Menu.Item>
                      </div>
                    </Menu.Items>
                  </Transition>
                </>
              )}
            </Menu>
          )}
        </div>
      </div>

      {/* Spacers for fixed positioning */}
      <div className="h-20 hidden md:block"></div> {/* Desktop spacer */}
      <div className="h-16 md:hidden"></div> {/* Mobile bottom spacer only */}
    </>
  );
};

export default Navbar;