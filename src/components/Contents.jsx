import  {useState } from "react";
import Country from "./Country";
import CountryDetail from "./CountryDetails";


function Contents({ countries}) {
 
  const [selectedCountry, setSelectedCountry] = useState(null);
  
  if (selectedCountry) {
    return (
      <CountryDetail
        country={selectedCountry}
        goBack={() => setSelectedCountry(null)}
      />
    );
  }

  return (
    <Country
      countries={countries}
      onSelectCountry={setSelectedCountry}
    />
  );
}

export default Contents;