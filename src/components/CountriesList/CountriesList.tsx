import './CountriesList.css';

import type {CountryApi} from "../../interfaces.ts";
import type {MouseEventHandler} from "react";

interface Props {
    countries: CountryApi[];
    onCountryClick: MouseEventHandler<HTMLDivElement>;
}

const CountriesList = ({countries, onCountryClick}: Props) => {
    return (
        <ul className="countries-list">
            { countries.map((country) => (
                <li key={ country.alpha3Code }
                    className="country-item" onClick={ onCountryClick }>
                    { country.name }
                </li>
            )) }
        </ul>
    );
};

export default CountriesList;