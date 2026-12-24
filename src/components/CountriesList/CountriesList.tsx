import './CountriesList.css';

import type { CountryApi } from "../../interfaces.ts";

interface Props {
    countries: CountryApi[];
    onCountryClick: (country: CountryApi) => void;
}

const CountriesList = ({ countries, onCountryClick }: Props) => {
    return (
        <ul className="countries-list">
            { countries.map((country) => (
                <li key={ country.alpha3Code }
                    className="country-item" onClick={ () => onCountryClick(country) }>
                    { country.name }
                </li>
            )) }
        </ul>
    );
};

export default CountriesList;