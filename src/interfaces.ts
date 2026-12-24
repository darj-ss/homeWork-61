export interface CountryApi {
    name: string;
    capital: string;
    alpha3Code: string;
    borders: string[];
    flag: string;
    population: number;
    area: number;
    region: string;
}
export type CountryBorders = string[];

export interface BorderApi {
    name: string;
}