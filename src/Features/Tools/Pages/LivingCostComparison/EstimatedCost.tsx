import { Link } from "react-router-dom";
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

function EstimatedCostSkeleton() {
  return (
    <>
      <section className="border-[1px] border-gray-300 dark:border-darkModeBorderColor rounded-lg p-5 mb-5 bg-[#FBFBF8] inline-block dark:bg-darkModeBgColor dark:text-darkModeNormalTextColor animate-pulse md:w-[70%] w-full">
        <div className="mb-4">
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
        </div>

        <ul className="list-disc ml-8 space-y-[0.5rem] mt-3">
          <li className="flex flex-col gap-2">
            <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-full"></div>
            <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-4/5"></div>
          </li>
          <li className="flex flex-col gap-2">
            <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-full"></div>
            <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-3/4"></div>
          </li>
        </ul>
      </section>
    </>
  );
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
    return <EstimatedCostSkeleton />;
  }

  return (
    <>
      {estimatedCostData?.error || typeof estimatedCostData?.overall_estimate !== "number" || typeof estimatedCostDataSinglePerson?.overall_estimate !== "number" ? (
        <p className="text-red-700 p-3 border-[1px] mb-4">
          {estimatedCostData?.error ?? "A monthly estimate is not available for this city right now."}
        </p>
      ) : (
        <section className="border-[1px] border-gray-300 dark:border-darkModeBorderColor rounded-lg md:p-5 p-2 mb-5 inline-block dark:bg-darkModeBgColor dark:text-darkModeNormalTextColor w-full">
          <p className="text-lg">
            <span className="font-semibold">Summary</span> of cost of living in{" "}
            <b>{selectedCityName2}</b>:
          </p>

          <ul className="list-disc ml-8 space-y-3 mt-3">
            <li>
              A family of{" "}
              {members == "5"
                ? "five"
                : members == "4"
                  ? "four"
                  : members == "3"
                    ? "three"
                    : members == "2"
                      ? "two"
                      : "single person"}{" "}
              estimated monthly costs are
              <span className="ml-1 font-semibold">
                {homeCurrencyCode && getCurrencySymbol(homeCurrencyCode)}{" "}
                {numberWithCommas(
                  Number(estimatedCostData?.overall_estimate?.toFixed(2)),
                )}
              </span>{" "}
              {isRent == "true" ? "with" : "without"} rent
              <Link
                to="/cost-of-living-comparison/estimated-cost-calculator"
                className="ml-1 text-blue-700 hover:underline"
              >
                (using our estimator based on family size).
              </Link>
            </li>
            <li>
              A single person estimated monthly costs are{" "}
              <span className="mr-1 font-semibold">
                {homeCurrencyCode && getCurrencySymbol(homeCurrencyCode)}{" "}
                {numberWithCommas(
                  Number(
                    estimatedCostDataSinglePerson?.overall_estimate?.toFixed(2),
                  ),
                )}
              </span>
              without rent.
            </li>
          </ul>
        </section>
      )}
    </>
  );
}
