import { Link } from "react-router-dom";
import CityIndices from "./CityIndices";
import ChangeCurrency from "./COLCPages/ChangeCurrency";
import EstimatedCost from "./EstimatedCost";
import { Sparkles } from "lucide-react";
import CustomCollapese from "../../../../components/UI/CustomCollapese";
import { useAppSelector } from "../../../../redux/hooks";

export default function CostTable() {
  const { selectedCityName2, selectedCityName1 } = useAppSelector(
    (state) => state.COLCalculator,
  );
  return (
    <section>
      <h2 className="text-3xl font-extrabold mb-5 mt-10">
        Comparing from {selectedCityName1} vs Exploring {selectedCityName2}
      </h2>
      <div>
        <CityIndices />
      </div>
      <div>
        <EstimatedCost />
      </div>

      <div className="inline-block">
        <div className="p-4 bg-blue-50 dark:bg-neutral-900 border-l-4 border-blue-500 rounded-xl flex items-start space-x-3 shadow-sm mb-5">
          <Sparkles className="text-blue-700 mt-1 shrink-0" />

          <div className="text-gray-800 dark:text-gray-300">
            <p className="text-lg font-bold">
              Want a more personalized estimate?
            </p>
            <p className="mt-1 text-md">
              Use our{" "}
              <Link
                to="/personalized-calculator"
                className="text-blue-700 font-semibold underline hover:text-blue-800 transition-colors"
              >
                Personalized Cost of Living Calculator
              </Link>{" "}
              to choose the categories and items that match your lifestyle.
            </p>
          </div>
        </div>
      </div>

      <div tabIndex={0} role="region" aria-label="Table, scroll sideways to see more" className="overflow-x-auto">
        <div className="min-w-[800px]">
          <ChangeCurrency />
          <CustomCollapese />
        </div>
      </div>
    </section>
  );
}
