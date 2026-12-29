import { countryOptions } from "./countryOptions";

export const getCountryLabel = (value: string) => {
    const countryLabel = countryOptions?.find((item) => item?.value === value)?.label;
    return countryLabel
};