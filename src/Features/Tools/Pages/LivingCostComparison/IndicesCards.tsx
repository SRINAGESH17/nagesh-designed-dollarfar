import { Verdict } from "../../../../site/calc";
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
    return <Verdict title="Comparing prices…" />;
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

  const rows = [
    { label: "Everyday costs without rent", ...costOfLivingExclRent },
    { label: "Everyday costs with rent", ...costOfLivingInclRent },
    { label: "Rent", ...rentPrices },
    { label: "Eating out", ...restaurantPrices },
    { label: "Groceries", ...groceriesPrices },
  ].map((r) => ({ label: r.label, diff: r.city1 && r.city2 ? getIndexDiff(r.city1, r.city2) : null }));
  const main = rows[1].diff ?? rows[0].diff;
  const from = fromCity.split(",")[0];
  const to = toCity.split(",")[0];
  const top = Math.max(...rows.map((r) => Math.abs(r.diff ?? 0)), 1);

  return (
    <>
      <Verdict
        good={main === null || Math.abs(main) < 0.5 ? undefined : main < 0}
        title={main === null ? <>{from} and {to}, item by item</> : Math.abs(main) < 0.5 ? <>{to} costs about the same as {from}</> : <>{to} costs about <strong>{Math.abs(main).toFixed(0)}%</strong> {main < 0 ? "less" : "more"} than {from}</>}
      >
        {main === null ? "We don’t have overall figures for this pair, but you can compare the prices below." : rows[1].diff !== null ? "That is for everyday costs with rent." : "That is for everyday costs, without rent."}
      </Verdict>
      {rows.some((r) => r.diff !== null) && (
      <ul className="c-diff" aria-label={`Prices in ${to} compared with ${from}`}>
        {rows.map((r) => (
          <li key={r.label}>
            <span>{r.label}</span>
            {r.diff === null ? <em>No data</em> : (
              <>
                <i aria-hidden="true"><b className={r.diff < 0 ? "is-less" : "is-more"} style={{ width: `${(Math.abs(r.diff) / top) * 50}%` }} /></i>
                <strong>{r.diff > 0 ? "+" : r.diff < 0 ? "−" : ""}{Math.abs(r.diff).toFixed(1)}%</strong>
              </>
            )}
          </li>
        ))}
      </ul>
      )}
    </>
  );
}
