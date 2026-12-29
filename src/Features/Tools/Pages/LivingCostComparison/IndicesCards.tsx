import { useGetCityIndicesQuery } from "../../../../redux/features/APIEndpoints/numbioApi/numbioApi";

/**
 * Calculate percentage difference between two indices
 * Formula: ((Index_B - Index_A) / Index_A) × 100
 */
const getIndexDiff = (
  city1Index: number | undefined,
  city2Index: number | undefined,
): number => {
  if (!city1Index || !city2Index || city1Index === 0) {
    return 0;
  }
  const indexDifference = ((city2Index - city1Index) / city1Index) * 100;
  return Number(indexDifference?.toFixed(2));
};

/**
 * Format percentage for display
 */
const formatPercentage = (value: number): string => {
  const absValue = Math.abs(value).toFixed(1);
  return `${value >= 0 ? "+" : "-"}${absValue}%`;
};

/**
 * Check if data is available for a specific index
 */
const isDataAvailable = (value: number | undefined): boolean => {
  return value !== undefined && value !== null && !isNaN(value);
};

interface IndexCardProps {
  title: string;
  city1Value: number | undefined;
  city2Value: number | undefined;
  toCityName: string;
}

const IndexCard: React.FC<IndexCardProps> = ({
  title,
  city1Value,
  city2Value,
  toCityName,
}) => {
  const hasData = isDataAvailable(city1Value) && isDataAvailable(city2Value);
  const diff = hasData ? getIndexDiff(city1Value, city2Value) : 0;
  const isDestinationCheaper = hasData && diff < 0;

  const textColorClass = hasData
    ? isDestinationCheaper
      ? "text-green-800 dark:text-green-400"
      : "text-red-700 dark:text-red-400"
    : "text-gray-600 dark:text-gray-500";

  return (
    <div
      className="bg-white dark:bg-gray-800 border border-[#e0e8f0] dark:border-gray-700 rounded-xl p-[14px_14px_12px] shadow-[0_2px_8px_rgba(18,48,74,0.06)] dark:shadow-gray-900/30"
      style={{ borderTop: "4px solid #1ca8a8" }}
    >
      <h5 className="text-[0.80rem] font-bold text-[#5b6b7a] dark:text-gray-400 uppercase tracking-wide">
        {title}
      </h5>

      {!hasData ? (
        // Show "Data not available" message
        <div className="py-1">
          <div className="text-[0.75rem] font-medium text-gray-600 dark:text-gray-400 flex items-center gap-1">
            <span>⚠️</span> Data unavailable
          </div>
        </div>
      ) : (
        // Show percentage difference
        <div className={`text-[1.4rem] font-extrabold py-1 ${textColorClass}`}>
          {formatPercentage(diff)}
        </div>
      )}

      <div className="text-[0.80rem] font-semibold text-[#5b6b7a] dark:text-gray-400">
        in {toCityName.split(",")[0]}
      </div>
    </div>
  );
};

function IndicesCardsSkeleton() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mb-6">
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className="bg-white dark:bg-gray-800 border border-[#e0e8f0] dark:border-gray-700 rounded-xl p-[14px_14px_12px] shadow-[0_2px_8px_rgba(18,48,74,0.06)] dark:shadow-gray-900/30 animate-pulse"
          style={{ borderTop: "4px solid #1ca8a8" }}
        >
          <div className="text-[0.6rem] font-bold text-[#5b6b7a] dark:text-gray-400 uppercase tracking-wide">
            <div className="h-3 w-24 bg-gray-200 dark:bg-gray-700 rounded"></div>
          </div>
          <div className="text-[1.4rem] font-extrabold leading-tight mt-1">
            <div className="h-7 w-16 bg-gray-200 dark:bg-gray-700 rounded"></div>
          </div>
          <div className="text-[0.6rem] font-semibold text-[#5b6b7a] dark:text-gray-400 mt-1">
            <div className="h-3 w-20 bg-gray-200 dark:bg-gray-700 rounded"></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function IndicesCards({
  fromCity,
  toCity,
}: {
  fromCity: string;
  toCity: string;
}) {
  // Get City Indices
  const { data: city1Indices, isLoading: city1IndicesLoading } =
    useGetCityIndicesQuery(fromCity);

  const { data: city2Indices, isLoading: city2IndicesLoading } =
    useGetCityIndicesQuery(toCity);


  if (city1IndicesLoading || city2IndicesLoading) {
    return <IndicesCardsSkeleton />;
  }

  // Extract values with proper fallback for missing data
  // Note: Your API doesn't have cost_of_living_index and cost_of_living_plus_rent_index
  // These will show as "Data unavailable"
  const costOfLivingExclRent = {
    city1: city1Indices?.cost_of_living_index,
    city2: city2Indices?.cost_of_living_index,
  };

  const costOfLivingInclRent = {
    city1: city1Indices?.cost_of_living_plus_rent_index,
    city2: city2Indices?.cost_of_living_plus_rent_index,
  };

  const rentPrices = {
    city1: city1Indices?.rent_index,
    city2: city2Indices?.rent_index,
  };

  const restaurantPrices = {
    city1: city1Indices?.restaurant_price_index,
    city2: city2Indices?.restaurant_price_index,
  };

  const groceriesPrices = {
    city1: city1Indices?.groceries_index,
    city2: city2Indices?.groceries_index,
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mb-6">
      <IndexCard
        title="Cost of Living (excluding rent)"
        city1Value={costOfLivingExclRent.city1}
        city2Value={costOfLivingExclRent.city2}
        toCityName={toCity}
      />

      <IndexCard
        title="Cost of Living (including rent)"
        city1Value={costOfLivingInclRent.city1}
        city2Value={costOfLivingInclRent.city2}
        toCityName={toCity}
      />

      <IndexCard
        title="Rent Prices"
        city1Value={rentPrices.city1}
        city2Value={rentPrices.city2}
        toCityName={toCity}
      />

      <IndexCard
        title="Restaurant Prices"
        city1Value={restaurantPrices.city1}
        city2Value={restaurantPrices.city2}
        toCityName={toCity}
      />

      <IndexCard
        title="Groceries"
        city1Value={groceriesPrices.city1}
        city2Value={groceriesPrices.city2}
        toCityName={toCity}
      />
    </div>
  );
}
