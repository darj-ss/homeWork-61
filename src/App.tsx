import './App.css';
import CountriesList from "./components/CountriesList/CountriesList.tsx";
import axios from "axios";
import { BASE_URL, ALPHA_URL, FLAG_URL } from "./routes.ts";
import type { CountryApi } from "./interfaces.ts";
import {useEffect, useState} from "react";

const App = () => {
  const [countries, setCountries] = useState<CountryApi[]>([]);
  const [showInfo, setShowInfo] = useState<CountryApi | null>(null);


  const fetchCountries = async () => {
    const countriesResponse = await axios.get<CountryApi[]>(BASE_URL);

    const promises = countriesResponse.data.map(countryPromise => ({
      name: countryPromise.name,
      capital: countryPromise.capital,
      alpha3Code: countryPromise.alpha3Code,
      borders: countryPromise.borders,
      flag: `${FLAG_URL}${countryPromise.alpha3Code.toLowerCase()}.svg`,
      population: countryPromise.population,
      area: countryPromise.area,
      region: countryPromise.region,
    }));

    const countries = await Promise.all(promises);
    setCountries(countries);
  };

  const showCountryInfo = () => {

  };

  useEffect(() => {
    fetchCountries().catch(console.error);
  }, []);

  console.log(countries);

  return (
    <div className="app-wrapper">
      <aside className="sidebar">
        <CountriesList countries={countries}/>
      </aside>
      <main className="main-container">
        { showInfo ? (
            <>
              информация по выбранной стране
            </>
        ) : <>
          Выберите страну, чтобы узнать о ней больше!
        </>}
      </main>

    </div>
  )
}

export default App
