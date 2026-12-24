import './App.css';
import CountriesList from "./components/CountriesList/CountriesList.tsx";
import axios from "axios";
import { BASE_URL, ALPHA_URL, FLAG_URL } from "./routes.ts";
import type {BorderApi, CountryApi, CountryBorders} from "./interfaces.ts";
import {useCallback, useEffect, useState} from "react";

const App = () => {
  const [countries, setCountries] = useState<CountryApi[]>([]);

  const [selectedCountry, setSelectedCountry] = useState<CountryApi | null>(null);
  const [borderCountries, setBorderCountries] = useState<CountryBorders>([]);


  const fetchCountries = useCallback(async () => {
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
    console.log('fetchCountries');
  }, []);

  const fetchBorders = useCallback(async () => {
    if(!selectedCountry) return;
    const bordersResponse = selectedCountry.borders.map(async (c) =>
        await axios.get<BorderApi>(BASE_URL + ALPHA_URL + c.toLowerCase()));

    const responses = await Promise.all(bordersResponse);
    const borders = responses.map(r => r.data.name);

    setBorderCountries(borders);
  }, [selectedCountry]);

  useEffect(() => {
    fetchCountries().catch(console.error);
  }, [fetchCountries]);

  useEffect(() => {
    fetchBorders().catch(console.error);
  }, [fetchBorders]);


  return (
    <div className="app-wrapper">
      <aside className="sidebar">
        <CountriesList countries={countries} onCountryClick={ setSelectedCountry }/>
      </aside>
      <main className="main-container">
        { selectedCountry ? (
            <>
              <div className="main-info">

                <div className="info-wrap">
                  <h3>
                    { selectedCountry.name }
                  </h3>
                  <ul className="info">
                    <li className="info-item">
                      Capital: {selectedCountry.capital}
                    </li>
                    <li className="info-item">
                      Population: {selectedCountry.population}
                    </li>
                    <li className="info-item">
                      Area: {selectedCountry.area}
                    </li>
                    <li className="info-item">
                      Region: {selectedCountry.region}
                    </li>
                  </ul>
                </div>
                <div className="flag-wrap">
                  <img className="flag"
                       src={selectedCountry.flag}
                       alt={selectedCountry.name}/>
                </div>

              </div>
              <div className="borders">

                <ul className="borders-list">
                  { borderCountries.map(border => (
                      <li key={ border }>{border}</li>
                  ))}
                </ul>
              </div>
            </>
            ) : (
            <div className="without-info">
              Выберите страну чтобы узнать о ней больше!
            </div>
        )}

      </main>

    </div>
  )
}

export default App
