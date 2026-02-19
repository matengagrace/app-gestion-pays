import { useState } from "react";
import React from "react";

function Country({ countries, onSelectCountry }) {
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState(""); // filtrage par continent

  // Filtrage + tri alphabétique
  const filteredCountries = countries
    .filter((c) => {
      const countrySearch = c.name.common.toLowerCase().includes(search.toLowerCase());
      // Afficher le pays si : aucune région sélectionnée OU le pays est dans la région choisie
      const CountryRegion = !region || c.region === region;
      return countrySearch && CountryRegion;
    })
    .sort((a, b) => a.name.common.localeCompare(b.name.common)); 

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
        List of Countries
      </h1>

     
      <div className="flex flex-col md:flex-row justify-center gap-4 mb-8">

       
        <input
          type="text"
          placeholder="Search country..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="
            w-80 px-4 py-2 rounded-lg border border-blue-400 bg-blue-50
            focus:outline-none focus:ring-2 focus:ring-blue-400
            shadow-sm text-gray-800
          "
        />

        
        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="
            px-4 py-2 rounded-lg border border-blue-400 bg-blue-50
            focus:outline-none focus:ring-2 focus:ring-blue-400
            shadow-sm text-gray-800
          "
        >
          <option value="">All Regions</option>
          <option value="Africa">Africa</option>
          <option value="Americas">Americas</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Oceania">Oceania</option>
        </select>
      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCountries.map((country) => (
          <div
            key={country.cca3}
            className="bg-white rounded-xl shadow-lg flex items-center justify-between p-4 hover:bg-blue-50 transition"
          >
            
            <div className="flex items-center gap-4">
              <img
                src={country.flags.png}
                alt={country.name.common}
                className="w-14 h-10 object-cover rounded"
              />
              <span className="font-medium text-gray-800">{country.name.common}</span>
            </div>

            
            <button
              onClick={() => onSelectCountry(country)}
              className="
                text-blue-600 text-2xl font-bold
                bg-transparent hover:bg-transparent focus:bg-transparent
                transition
              "
            >
              →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Country;