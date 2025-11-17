import React from "react";
import { Link } from "react-router-dom";

const AgencesPage: React.FC = () => {
  // Sample agency data
  const agencies = [
    {
      id: 1,
      city: "Casablanca",
      address: "123 Avenue des FAR, Casablanca",
      phone: "+212 522 123 456",
      email: "casablanca@lahbazi.ma",
      hours: "Lundi-Vendredi: 8h30-18h30"
    },
    {
      id: 2,
      city: "Rabat",
      address: "45 Avenue Mohammed V, Rabat",
      phone: "+212 537 654 321",
      email: "rabat@lahbazi.ma",
      hours: "Lundi-Vendredi: 8h30-18h00"
    },
    {
      id: 3,
      city: "Marrakech",
      address: "78 Rue de la Koutoubia, Marrakech",
      phone: "+212 524 987 654",
      email: "marrakech@lahbazi.ma",
      hours: "Lundi-Vendredi: 9h00-19h00"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto mt-16">
        {/* Page header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-[#219EBC] mb-4">Nos Agences</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Retrouvez toutes nos agences à travers la Tunisie. Notre équipe est à votre disposition 
            pour vous accompagner dans tous vos projets.
          </p>
        </div>

        {/* Agencies grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {agencies.map((agency) => (
            <div key={agency.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="bg-[#219EBC] rounded-full p-3 mr-4">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <h2 className="text-xl font-semibold text-gray-800">{agency.city}</h2>
                </div>
                
                <div className="space-y-3 text-gray-600">
                  <p className="flex items-start">
                    <svg className="w-5 h-5 mr-2 text-[#219EBC] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {agency.address}
                  </p>
                  
                  <p className="flex items-start">
                    <svg className="w-5 h-5 mr-2 text-[#219EBC] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    {agency.phone}
                  </p>
                  
                  <p className="flex items-start">
                    <svg className="w-5 h-5 mr-2 text-[#219EBC] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    {agency.email}
                  </p>
                  
                  <p className="flex items-start">
                    <svg className="w-5 h-5 mr-2 text-[#219EBC] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {agency.hours}
                  </p>
                </div>
                
                <div className="mt-6">
                  <Link
                    to="/contact"
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-[#219EBC] hover:bg-[#1a7e96] transition-colors"
                  >
                    Contacter cette agence
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AgencesPage;