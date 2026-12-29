/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { baseUrl } from "../api/apiConstant";

const useCitySearch = (debouncedCityName: string) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<null | string>(null);
  const [cities, setCities] = useState<any[]>([]);

  const fetchCities = async () => {
    try {
      setLoading(true);
      setError(null);
      // If search term is empty, fetch popular cities
      const endpoint =
        debouncedCityName.trim() === ""
          ? `${baseUrl}/numbeo/all-cities` // Your API endpoint for popular cities
          : `${baseUrl}/numbeo/all-cities?term=${debouncedCityName.trim()}`;

      const response = await fetch(endpoint);
      const data = await response.json();
      setCities(data?.data);
    } catch (error: any) {
      setError(error?.message);
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCities();
  }, [debouncedCityName]);

  return { loading, error, cities };
};

export default useCitySearch;
