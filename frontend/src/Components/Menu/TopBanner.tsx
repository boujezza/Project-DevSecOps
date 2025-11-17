import React from "react";
import { FiGlobe } from "react-icons/fi";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { useNavigate } from "react-router-dom";

const TopBanner: React.FC = () => {
  const [showLanguageDropdown, setShowLanguageDropdown] = React.useState(false);
  const [selectedLanguage, setSelectedLanguage] = React.useState("Français");
  const navigate = useNavigate();

  const languages = [
    { code: "fr", name: "Français" },
    { code: "en", name: "English" },
    { code: "ar", name: "العربية" }
  ];

  const handleAgenciesClick = () => {
    navigate("/agences");
  };

  return (
    <div className="w-full bg-[#219EBC] text-white py-2 px-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Welcome text */}
        <div className="text-sm">Bienvenue à Lahbazi</div>
        
        {/* Right side buttons */}
        <div className="flex items-center space-x-4">
          {/* Agency button */}
          <button 
            onClick={handleAgenciesClick}
            className="text-sm hover:underline focus:outline-none transition-all hover:text-blue-100"
          >
            Nos agences
          </button>
          
          {/* About button */}
          {/* <button className="text-sm hover:underline focus:outline-none transition-all hover:text-blue-100">
            À propos
          </button> */}
          
          {/* Language selector */}
          <div className="relative">
            <button
              className="flex items-center text-sm focus:outline-none gap-1 hover:text-blue-100"
              onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
            >
              <FiGlobe className="text-base" />
              <span>{selectedLanguage}</span>
              <MdOutlineKeyboardArrowDown 
                className={`transition-transform ${showLanguageDropdown ? "rotate-180" : ""}`} 
              />
            </button>
            
            {showLanguageDropdown && (
              <div className="absolute right-0 mt-2 w-32 bg-white rounded-md shadow-lg z-50 overflow-hidden">
                {languages.map((language) => (
                  <button
                    key={language.code}
                    className={`block w-full text-left px-4 py-2 text-sm transition-colors ${
                      selectedLanguage === language.name
                        ? "bg-blue-100 text-blue-800"
                        : "text-gray-800 hover:bg-gray-100"
                    }`}
                    onClick={() => {
                      setSelectedLanguage(language.name);
                      setShowLanguageDropdown(false);
                      // Add your language change logic here
                    }}
                  >
                    {language.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBanner;