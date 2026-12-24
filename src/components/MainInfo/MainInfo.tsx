import './MainInfo.css';
import type { CountryApi, CountryBorders } from "../../interfaces.ts";
import Loader from "../../shared/Loader/Loader.tsx";

interface Props {
    selectedCountry: CountryApi | null;
    borderCountries: CountryBorders;
    isBordersLoading: boolean;
}

const MainInfo = ({ selectedCountry, borderCountries, isBordersLoading }: Props) => {

    return (
        <main className="main-container">
            { selectedCountry ? (
                <>
                    <div className="main-info">
                        <div className="info-wrap">
                            <h3 className="country-title">
                                { selectedCountry.name }
                            </h3>
                            <ul className="info-list">
                                <li className="info-item">
                                    <strong>Capital: </strong>{ selectedCountry.capital }
                                </li>
                                <li className="info-item">
                                    <strong>Population: </strong>{ selectedCountry.population }
                                </li>
                                <li className="info-item">
                                    <strong>Area: </strong>{ selectedCountry.area }
                                </li>
                                <li className="info-item">
                                    <strong>Region: </strong>{ selectedCountry.region }
                                </li>
                            </ul>
                        </div>

                        <div className="flag-wrap">
                            <img className="flag"
                                 src={ selectedCountry.flag }
                                 alt={ selectedCountry.name }/>
                        </div>

                    </div>
                    <div className="borders">
                        { borderCountries.length > 0 ? (
                            <>
                                <h4>Borders with: </h4>
                                { isBordersLoading ? <Loader/> : (
                                    <ul className="borders-list">
                                        { borderCountries.map(border => (
                                            <li key={ border }>{ border }</li>
                                        ))}
                                    </ul>
                                ) }
                            </>
                        ) : (<div className="without-info">No borders</div>) }
                    </div>
                </>
            ) : (
                <div className="without-info">
                    Select a country to learn more about it!
                </div>
            )}
        </main>
    );
};

export default MainInfo;