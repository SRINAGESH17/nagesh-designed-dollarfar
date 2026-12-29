import { Link } from "react-router-dom";
import { Stats } from "../../../../site/calc";
import { useAppSelector } from "../../../../redux/hooks";
import { useGetEstimatedCostQuery } from "../../../../redux/features/APIEndpoints/numbioApi/numbioApi";
import { getCurrencySymbol } from "../../../../utils/getCurrencySymbol";
import { numberWithCommas } from "../../../../utils/numberWithCommas";

export interface EstimatedCostDataResponse {
  message: string;
  success: boolean;
  statusCode: number;
  data: EstimatedCostData;
}

export interface EstimatedCostData {
  city_name: string;
  children: number;
  breakdown: EstimatedCostItem[];
  currency: string;
  overall_estimate: number;
  city_id: number;
  household_members: number;
  error?: string;
}

export interface EstimatedCostItem {
  estimate: number;
  category: string;
}

export default function EstimatedCost() {
  const { selectedCityName2, homeCurrencyCode, members, children, isRent } = useAppSelector(
    (state) => state.COLCalculator,
  );

  const {
    data: estimatedCostData,
    isLoading: estimatedCostLoadingMultiplePerson,
  } = useGetEstimatedCostQuery(
    {
      city: selectedCityName2,
      members,
      children,
      isRent,
      currency: homeCurrencyCode,
    },
    { refetchOnMountOrArgChange: true },
  );

  const {
    data: estimatedCostDataSinglePerson,
    isLoading: estimatedCostLoadingSinglePerson,
  } = useGetEstimatedCostQuery(
    {
      city: selectedCityName2,
      members: 1,
      children: 0,
      isRent: false,
      currency: homeCurrencyCode,
    },
    { refetchOnMountOrArgChange: true },
  );

  if (estimatedCostLoadingMultiplePerson || estimatedCostLoadingSinglePerson) {
    return <p className="c-line">Working out a monthly estimate…</p>;
  }

  const family = estimatedCostData?.overall_estimate;
  const single = estimatedCostDataSinglePerson?.overall_estimate;
  if (estimatedCostData?.error || typeof family !== "number" || typeof single !== "number") {
    return <p className="c-line">{estimatedCostData?.error ?? "A monthly estimate is not available for this city right now."}</p>;
  }
  const money = (n: number) => `${homeCurrencyCode ? getCurrencySymbol(homeCurrencyCode) : ""} ${numberWithCommas(Number(n.toFixed(2)))}`;
  const size = { "5": "Family of five", "4": "Family of four", "3": "Family of three", "2": "Two people" }[String(members)] ?? "One person";
  return (
    <>
      <h3 className="c-h3">A month in {selectedCityName2.split(",")[0]}</h3>
      <Stats items={[
        ["One person", money(single), "without rent"],
        [size, money(family), isRent == "true" ? "with rent" : "without rent"],
      ]} />
      <p className="c-line"><Link className="s-link" to="/cost-of-living-comparison/estimated-cost-calculator">Estimate it for your own household</Link></p>
    </>
  );
}
