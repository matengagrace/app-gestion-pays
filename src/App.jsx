import React, { useState, useEffect } from "react";
import Contents from "./components/Contents";
import HeroSection from "./components/HeroSection";


export default function App() {
  const [countries, setCountries] = useState([]);
  const [voirplus, setVoirplus] = useState(false);
  const [loading, setLoading] = useState(true);
  

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const res = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital,currencies,languages,subregion,timezones,cca3",
        );
        const data = await res.json();
        setCountries(data);
      } catch (err) {
        console.error("Erro du telechargement des pays:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCountries();
  }, []);

 if (loading){
        return(
            <div>
                <h1>Loading...</h1>
            </div>
        )
    }
  if (!voirplus) {
    return (
        <HeroSection onStart={() => setVoirplus(true)} />
      
    );
  }

  return (


    <div className="w-[100%] flex justify-center items-center">    
      <div className="w-[80%] " >
        <Contents countries={countries} />
      </div>
    </div>
  );
}