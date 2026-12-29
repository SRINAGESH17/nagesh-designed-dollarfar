import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions,
  ChartData,
} from "chart.js";
import { useCallback } from "react";
import { numberWithCommas } from "../../../../utils/numberWithCommas";

// Type Definitions
interface FinancialField {
  id: string;
  label: string;
  value: string;
}

interface FinancialCategory {
  id: string;
  category: string;
  total: string;
  fields: FinancialField[];
}

// Register the necessary components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

export const NetWorthChart = ({
  assets,
  liabilities,
  netWorth,
}: {
  assets: FinancialCategory[];
  liabilities: FinancialCategory[];
  netWorth: number;
}) => {
  // Calculate total for all categories
  const calculateTotal = useCallback((data: FinancialCategory[]) => {
    const total = data.reduce((totalSum, category) => {
      const categoryTotal = parseFloat(category.total) || 0;
      return totalSum + categoryTotal;
    }, 0);

    return total;
  }, []);

  // Calculate net worth
  const calculateNetWorth = useCallback(() => {
    const assetsTotal = assets.reduce(
      (sum, category) => sum + (parseFloat(category.total) || 0),
      0,
    );
    const liabilitiesTotal = liabilities.reduce(
      (sum, category) => sum + (parseFloat(category.total) || 0),
      0,
    );
    const netWorth = assetsTotal - liabilitiesTotal;

    return netWorth;
  }, [assets, liabilities]);

  // Data for the chart
  const data: ChartData<"bar", number[], string> = {
    labels: ["Assets", "Liabilities", "Net Worth"],
    datasets: [
      {
        // label: 'Financial Overview',
        data: [
          calculateTotal(assets),
          calculateTotal(liabilities),
          netWorth,
        ], // Values for Assets, Liabilities, Net Worth
        backgroundColor: [
          "#4CAF50", // Green for Assets
          "#F44336", // Red for Liabilities
          "#1E88E5", // Blue for Net Worth
        ],
      },
    ],
  };

  // Options to make the bar chart horizontal and position legend
  // Define the options type
  const options: ChartOptions<"bar"> = {
    indexAxis: "y", // This makes the chart horizontal
    elements: {
      bar: {
        borderWidth: 2,
        // Remove barThickness as it's not valid, use maxBarThickness in datasets instead
      },
    },
    responsive: true,
    scales: {
      x: {
        ticks: {
          callback: function (value: number | string) {
            return `${numberWithCommas(value as number)}`; // Format the ticks with a dollar sign
          },
          color: "#6B7280", // Gray-500 for light mode
        },
        grid: {
          display: false, // Optional: Hide grid lines
          color: "rgba(0, 0, 0, 0.1)", // Light grid lines for light mode
        },
      },
      y: {
        ticks: {
          color: "#6B7280", // Gray-500 for light mode
        },
        grid: {
          display: false, // Optional: Hide grid lines
          color: "rgba(0, 0, 0, 0.1)", // Light grid lines for light mode
        },
      },
    },
    plugins: {
      legend: {
        position: "bottom", // Position legend at the bottom
        align: "center", // Center the legend
        display: false,
        labels: {
          color: "#6B7280", // Gray-500 for light mode
        },
      },
      title: {
        display: false,
        text: "Financial Overview Chart",
        color: "#6B7280", // Gray-500 for light mode
      },
    },
  };

  // Dark mode options
  const darkModeOptions: ChartOptions<"bar"> = {
    ...options,
    scales: {
      x: {
        ticks: {
          callback: function (value: number | string) {
            return `${numberWithCommas(value as number)}`;
          },
          color: "#D1D5DB", // Gray-300 for dark mode
        },
        grid: {
          display: false,
          color: "rgba(255, 255, 255, 0.1)", // Light grid lines for dark mode
        },
      },
      y: {
        ticks: {
          color: "#D1D5DB", // Gray-300 for dark mode
        },
        grid: {
          display: false,
          color: "rgba(255, 255, 255, 0.1)", // Light grid lines for dark mode
        },
      },
    },
    plugins: {
      ...options.plugins,
      legend: {
        ...options.plugins?.legend,
        labels: {
          color: "#D1D5DB", // Gray-300 for dark mode
        },
      },
      title: {
        ...options.plugins?.title,
        color: "#D1D5DB", // Gray-300 for dark mode
      },
    },
  };

  return (
    <div>
      <div
        id="NWC-Chart"
        style={{ boxShadow: "0px 0px 5px 1px rgba(0, 0, 0, 0.05)" }}
        className="md:max-h-[300px] bg-surface-card dark:bg-slate-900 rounded-lg border-[1px] border-gray-300 dark:border-gray-700 shadow-md p-[1rem]"
      >
        <div className="overflow-x-auto">
          <div className="md:min-w-[400px] w-full">
            <Bar
              aria-label="Bar chart of total assets, total debts and net worth. The same amounts are listed on this page."
              className="!w-full mb-8 !h-[260px]"
              data={data}
              options={typeof window !== 'undefined' && document.documentElement.classList.contains('dark') ? darkModeOptions : options}
            />
          </div>
        </div>
      </div>

      <div className="md:text-[1rem] text-[14px] md:mt-3 mt-2 flex items-center flex-wrap md:gap-x-10 gap-x-3 my-5 md:gap-y-[1rem] gap-y-[0.5rem] font-semibold dark:text-gray-300">
        <div className="flex items-center md:gap-3 gap-1">
          <div className="bg-[#4CAF50] dark:bg-green-500 w-[30px] h-[10px] rounded-[10px]"></div>
          <p>Assets: ${numberWithCommas(calculateTotal(assets))}</p>
        </div>
        <div className="flex items-center md:gap-3 gap-1">
          <div className="bg-[#F44336] dark:bg-red-500 w-[30px] h-[10px] rounded-[10px]"></div>
          <p>Liabilities: ${numberWithCommas(calculateTotal(liabilities))}</p>
        </div>
        <div className="flex items-center md:gap-3 gap-1">
          <div className="bg-[#1E88E5] dark:bg-blue-500 w-[30px] h-[10px] rounded-[10px]"></div>
          <p>Net Worth: ${numberWithCommas(calculateNetWorth())}</p>
        </div>
      </div>
    </div>
  );
};