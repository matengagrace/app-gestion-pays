import React from "react";

function CountryDetail({ country, goBack }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-gray-50 p-8 flex flex-col items-center justify-center">

      
      <button
        onClick={goBack}
        className="self-start mb-6 bg-white rounded-full px-5 py-2 shadow hover:bg-gray-100 text-blue-600 font-semibold transition"
      >
        ← Back
      </button>

      
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full p-8 flex flex-col md:flex-row gap-8 items-center">

       
        <div className="md:w-1/2 flex justify-center items-center">
          <img
            src={country.flags.png}
            alt={country.name.common}
            className="w-64 h-40 object-cover rounded-xl shadow-md"
          />
        </div>

        
        <div className="md:w-1/2 flex flex-col justify-center gap-4">

          
          <h1 className="text-4xl font-bold text-gray-800 mb-4 text-center md:text-left">
            {country.name.common}
          </h1>

        
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg shadow hover:shadow-md transition text-center text-blue-400">
              <span className="font-semibold text-gray-700">Region:</span> <br /> {country.region}
            </div>
            <div className="bg-blue-50 p-4 rounded-lg shadow hover:shadow-md transition text-center text-blue-400">
              <span className="font-semibold text-gray-700">Sous region:</span> <br /> {country.subregion}
            </div>

            <div className="bg-green-50 p-4 rounded-lg shadow hover:shadow-md transition text-center text-blue-400">
              <span className="font-semibold text-gray-700">Capital:</span> <br /> {Array.isArray(country.capital) ? country.capital.join(", ") : country.capital || "—"}
            </div>

            <div className="bg-yellow-50 p-4 rounded-lg shadow hover:shadow-md transition text-center text-blue-400">
              <span className="font-semibold text-gray-700">Population:</span> <br /> {country.population.toLocaleString()}
            </div>

            <div className="bg-purple-50 p-4 rounded-lg shadow hover:shadow-md transition text-center text-blue-400">
              <span className="font-semibold text-gray-700">Code:</span> <br /> {country.cca3}
            </div>
          </div>

       

        </div>
      </div>
    </div>
  );
}

export default CountryDetail;