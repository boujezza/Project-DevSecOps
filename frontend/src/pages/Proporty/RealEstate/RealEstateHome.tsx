import homebg from '../../../img/homebg.jpg';
import home from '../../../img/home.jpg';
import { useNavigate } from 'react-router-dom';

const RealEstateHome: React.FC = () => {
  
  const navigate = useNavigate()

  return (
    <div>
      <div className="mx-auto px-4 md:px-8 max-w-screen-xl">
        <div className="relative  w-full pt-20">
          <img
            src={homebg}
            className="w-full h-full md:max-h-80 object-cover"
            alt="bg-image"
          />
        </div>

        <div className="flex justify-center items-center gap-8 sm:flex-row flex-col">
          <div className="card my-10 w-96 bg-base-100 shadow-xl transition duration-300 ease-in-out transform hover:scale-105">
            <figure className="px-10 pt-10">
              <img src={home} alt="Shoes" className="rounded-xl" />
            </figure>
            <div className="card-body items-center text-center">
              <h2 className="card-title">Acheter une Immobilier</h2>
              <p>
              Découvrez la maison parfaite grâce à nos annonces complètes et nos conseils d'experts.
              </p>
              <div className="card-actions">
                <button
                  onClick={() => navigate("/real-estate/posts-for-sell")}
                  className="btn bg-yellow-600 hover:bg-yellow-500 text-white"
                >
                  Parcourir les Immobiliers
                </button>
              </div>
            </div>
          </div>

          <div className="card my-10 w-96 bg-base-100 shadow-xl transition duration-300 ease-in-out transform hover:scale-105">
            <figure className="px-10 pt-10">
              <img src={home} alt="Shoes" className="rounded-xl" />
            </figure>
            <div className="card-body items-center text-center">
              <h2 className="card-title">Vendre un Immobilier</h2>
              <p>
              Boostez votre achat grâce à notre expertise pour atteindre vos objectifs en toute sérénité.
              </p>
              <div className="card-actions">
                <button
                  onClick={() => navigate("/addProperty")}
                  className="btn bg-yellow-600 hover:bg-yellow-500 text-white"
                >
                 Formulaire de demande
                </button>
              </div>
            </div>
          </div>

          <div className="card my-14 w-96 bg-base-100 shadow-xl transition duration-300 ease-in-out transform hover:scale-105">
            <figure className="px-10 pt-10">
              <img src={home} alt="Shoes" className="rounded-xl" />
            </figure>
            <div className="card-body items-center text-center">
              <h2 className="card-title">Louer</h2>
              <p>
              Trouvez facilement votre maison idéale grâce à nos annonces sélectionnées et notre accompagnement personnalisé.
              </p>
              <div className="card-actions">
                <button
                  onClick={() => navigate("/real-estate/posts-for-rent")}
                  className="btn bg-yellow-600 hover:bg-yellow-500 text-white"
                >
                  Trouver des locations
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RealEstateHome;
