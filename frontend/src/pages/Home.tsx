import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Slider from 'react-slick';
import RealEstateTypes from './Proporty/RealEstate/RealEstateType';
import VehiculeType from './Proporty/Vehicle/VehicleType';
import { FaSearch } from 'react-icons/fa';
// Import your images
import Carousel3 from '../img/Carousel3.jpg';
import Carousel4 from '../img/Carousel4.jpg';
import Carousel5 from '../img/Carousel5.jpg';
import Carousel6 from '../img/Carousel6.jpg';
import AutoCarousel1 from '../img/AutoCarousel1.jpg';
import AutoCarousel3 from '../img/AutoCarousel3.jpg';
import AutoCarousel4 from '../img/AutoCarousel4.jpg';
import AutoCarousel5 from '../img/AutoCarousel5.jpg';

import HomeREPostsForSell from '../Components/Posts/REPosts/HomeREForSell';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const allSlides = [
    Carousel6,
    Carousel3,
    Carousel4,
    Carousel5,
    AutoCarousel5,
    AutoCarousel3,
    AutoCarousel1,
    AutoCarousel4
  ];

  const [searchQuery, setSearchQuery] = useState("");
  const [searchCategory, setSearchCategory] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchCategory) {
      alert("Veuillez sélectionner une catégorie pour rechercher.");
      return;
    }

    if (searchQuery.trim()) {
      navigate(`/${searchCategory}/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery("");
    }
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
    fade: true
  };

  return (
    <div className="bg-gray-50 pt-18">
      {/* Full-width Hero Carousel */}
      <div className="relative h-[70vh] w-full overflow-hidden">
        <Slider {...settings} className="h-full">
          {allSlides.map((slide, index) => (
            <div key={index} className="relative h-[70vh] w-full">
              <img 
                src={slide} 
                alt={`Slide ${index}`} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-between py-12">
                  <div className="text-center px-4 max-w-4xl mt-32"> {/* Adjust mt-32, mt-40, etc. */}
                    <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
                      {index < 4 ? 'Trouvez votre maison idéale' : 'Découvrez votre prochain véhicule'}
                    </h1>
                    <p className="text-lg md:text-xl text-white mb-8">
                      {index < 4 
                        ? 'Des solutions immobilières adaptées à vos besoins' 
                        : 'Une large sélection de véhicules pour tous les budgets'}
                    </p>
                    <Link 
                      to={index < 4 ? "/real-estate-home" : "/vehicle-home"} 
                      className="inline-block bg-yellow-500 hover:bg-yellow-400 text-white font-bold py-3 px-8 rounded-lg transition duration-300"
                    >
                      Commencer
                    </Link>
                  </div>

                {/* Search Bar positioned at the bottom */}
                <div className="w-full max-w-2xl px-4 relative -top-4">
                  <form 
                    onSubmit={handleSearch} 
                    className="relative flex w-full bg-white rounded-full shadow-xl"
                  >
                    <input
                      type="text"
                      placeholder="Recherche ..."
                      className="pl-6 pr-32 py-3 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent w-full"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />

                    <select
                      className="absolute right-14 top-1/2 transform -translate-y-1/2 text-sm bg-white border-none focus:outline-none text-gray-600 px-2"
                      value={searchCategory}
                      onChange={(e) => setSearchCategory(e.target.value)}
                    >
                      <option value="">Type</option>
                      <option value="realEstate">Immobilier</option>
                      <option value="vehicle">Véhicule</option>
                    </select>

                    <button
                      type="submit"
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-yellow-500 bg-white rounded-full p-2"
                    >
                      <FaSearch size={18} />
                    </button>
                  </form>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      {/* Rest of your content remains the same */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Real Estate Section */}
        <section className="mb-16">
          <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Trouvez la maison parfaite pour votre famille.
              </h2>
              <p className="text-gray-600 mb-6">
                Que vous souhaitiez acheter une nouvelle maison, chercher un appartement confortable
                à louer ou envisager de vendre votre propriété, nous vous proposons des solutions 
                personnalisées pour vous accompagner tout au long de votre parcours immobilier.
              </p>
              <Link 
                to="/real-estate-home" 
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition duration-300"
              >
                Explorer l'immobilier
              </Link>
            </div>
            <div className="md:w-1/2 grid grid-cols-2 gap-4">
              <img src={Carousel3} alt="House 1" className="rounded-lg shadow-md h-48 w-full object-cover" />
              <img src={Carousel4} alt="House 2" className="rounded-lg shadow-md h-48 w-full object-cover" />
              <img src={Carousel5} alt="House 3" className="rounded-lg shadow-md h-48 w-full object-cover" />
              <img src={Carousel6} alt="House 4" className="rounded-lg shadow-md h-48 w-full object-cover" />
            </div>
          </div>
          <RealEstateTypes />
          <div className="mb-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-800">Propriétés à Vendre</h3>
              <Link to="/real-estate/posts-for-sell" className="text-blue-600 hover:underline">Voir Plus</Link>
            </div>
            <HomeREPostsForSell category="realEstate" action="sell" />
          </div>

          <div className="mb-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-800">Propriétés à Louer</h3>
              <Link to="/real-estate/posts-for-rent" className="text-blue-600 hover:underline">Voir Plus</Link>
            </div>
            <HomeREPostsForSell category="realEstate" action="rent" />
          </div>
        </section>

        {/* Vehicles Section */}
        <section>
          <div className="flex flex-col md:flex-row-reverse items-center gap-8 mb-12">
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Trouvez l'expérience automobile idéale
              </h2>
              <p className="text-gray-600 mb-6">
                Que vous cherchiez à acheter une nouvelle voiture, à louer un véhicule
                pour votre prochaine aventure ou à vendre votre voiture actuelle, nous 
                sommes là pour vous avec une large gamme d'options automobiles.
              </p>
              <Link 
                to="/vehicle-home" 
                className="inline-block bg-yellow-500 hover:bg-yellow-400 text-white font-medium py-2 px-6 rounded-lg transition duration-300"
              >
                Explorer les véhicules
              </Link>
            </div>
            <div className="md:w-1/2 grid grid-cols-2 gap-4">
              <img src={AutoCarousel1} alt="Car 1" className="rounded-lg shadow-md h-48 w-full object-cover" />
              <img src={AutoCarousel3} alt="Car 2" className="rounded-lg shadow-md h-48 w-full object-cover" />
              <img src={AutoCarousel4} alt="Car 3" className="rounded-lg shadow-md h-48 w-full object-cover" />
              <img src={AutoCarousel5} alt="Car 4" className="rounded-lg shadow-md h-48 w-full object-cover" />
            </div>
          </div>
          <VehiculeType />
          <div className="mb-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-800">Voitures à Vendre</h3>
              <Link to="/vehicles/posts-for-sell" className="text-blue-600 hover:underline">Voir Plus</Link>
            </div>
            <HomeREPostsForSell category="vehicle" action="sell" />
          </div>

          <div className="mb-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-800">Voitures à Louer</h3>
              <Link to="/vehicles/posts-for-rent" className="text-blue-600 hover:underline">Voir Plus</Link>
            </div>
            <HomeREPostsForSell category="vehicle" action="rent" />
          </div>
        </section>
      </div>
    </div>
  );
}

export default Home;