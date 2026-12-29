import { Icon } from "@iconify/react/dist/iconify.js";
import { Link } from "react-router-dom";

export default function CityMovingCard({
  selectedCity,
}: {
  selectedCity: string;
}) {
  return (
    <div className="border-[1px] dark:bg-darkModeBgColor border-gray-300 dark:border-darkModeBorderColor rounded-md p-3 flex-1 mt-5">
      <div className="flex gap-1 font-semibold dark:text-white text-lg">
        <Icon
          className="text-gray-600 dark:text-gray-400"
          icon="mdi:compass"
          width="24"
          height="24"
        />
        <h3>Moving to {selectedCity}? Explore:</h3>
      </div>
      <ul className="list-disc ml-12 space-y-3 mt-2 text-blue-800 dark:text-gray-300">
        <li>
          <Link
            className="hover:underline"
            to={`/cost-of-living-comparison/quality-life/${selectedCity}`}
          >
            Quality of Life in {selectedCity}
          </Link>
        </li>

        <li>
          <Link
            className="hover:underline"
            to={`/cost-of-living-comparison/crime/${selectedCity}`}
          >
            Crime in {selectedCity}
          </Link>
        </li>

        <li>
          <Link
            className="hover:underline"
            to={`/cost-of-living-comparison/health-care/${selectedCity}`}
          >
            Health Care in {selectedCity}
          </Link>
        </li>

        <li>
          <Link
            className="hover:underline"
            to={`/cost-of-living-comparison/pollution/${selectedCity}`}
          >
            Pollution in {selectedCity}
          </Link>
        </li>

        <li>
          <Link
            className="hover:underline"
            to={`/cost-of-living-comparison/property-prices/${selectedCity}`}
          >
            Property Prices in {selectedCity}
          </Link>
        </li>

        <li>
          <Link
            className="hover:underline"
            to={`/cost-of-living-comparison/traffic/${selectedCity}`}
          >
            Traffic in {selectedCity}
          </Link>
        </li>
      </ul>
    </div>
  );
}
