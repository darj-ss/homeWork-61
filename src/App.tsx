import './App.css';
import CountriesList from "./components/CountriesList/CountriesList.tsx";
import MainInfo from "./components/MainInfo/MainInfo.tsx";
import axios from "axios";
import { BASE_URL, ALPHA_URL, FLAG_URL } from "./routes.ts";
import type { BorderApi, CountryApi, CountryBorders } from "./interfaces.ts";
import { useCallback, useEffect, useState } from "react";

const App = () => {
  const [countries, setCountries] = useState<CountryApi[]>([]);
  const [selectedCountry, setSelectedCountry] = useState<CountryApi | null>(null);

  const [borderCountries, setBorderCountries] = useState<CountryBorders>([]);

  const [isBordersLoading, setIsBordersLoaded] = useState(false);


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

    console.log('fetchCountries function');
  }, []);

  const fetchBorders = useCallback(async () => {
    if(!selectedCountry) return;
    try {
      setIsBordersLoaded(true);
      const bordersResponse = selectedCountry.borders.map(async (c) =>
          await axios.get<BorderApi>(BASE_URL + ALPHA_URL + c.toLowerCase()));

      const responses = await Promise.all(bordersResponse);
      const borders = responses.map(r => r.data.name);

      setBorderCountries(borders);
      console.log('fetchBorders function');
    } finally {
      setIsBordersLoaded(false);
    }
  }, [selectedCountry]);

  useEffect(() => {
    const load = async () => {
      await fetchCountries();
    };

    load().catch(console.error);
    console.log('fetchCountries useEffect');
  }, [fetchCountries]);

  useEffect(() => {
    const load = async () => {
      await fetchBorders();
    };

    load().catch(console.error);
    console.log('fetchBorders useEffect');
  }, [fetchBorders]);


  return (
    <div className="app-wrapper">
      <aside className="sidebar">
        <CountriesList countries={ countries }
                       onCountryClick={ setSelectedCountry }/>
      </aside>
      <MainInfo selectedCountry={ selectedCountry }
                borderCountries={ borderCountries }
                isBordersLoading={ isBordersLoading }/>
    </div>
  )
}

export default App
