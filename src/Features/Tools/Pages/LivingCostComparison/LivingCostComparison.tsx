/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { FormEvent, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Icon } from "@iconify/react/dist/iconify.js";
import { Select, Tooltip } from "antd";
import useCitySearch from "../../../../hooks/useCitySearch";
import { useLazyGetCityPricesQuery } from "../../../../redux/features/APIEndpoints/numbioApi/numbioApi";
import { transformCityPriceData } from "./transformCityPriceData";
import { numberWithCommas } from "../../../../utils/numberWithCommas";
import { getCurrencySymbol } from "./getCurrencySymbol";
import IndicesCards from "./IndicesCards";
import { isNegative } from "../../../../utils/isNegative";
import { assets } from "../../../../assets/assets";
import PageHero from "../../../../components/UI/PageHero";
import CityMovingCard from "./CityMovingCard";
import { useAppDispatch, useAppSelector } from "../../../../redux/hooks";
import {
  setCOLCModifiedCostData,
  setHomeCurrencyCode,
  setSelectedCityName1,
  setSelectedCityName2,
} from "../../../../redux/features/COLC/COLCSlice";
import { Category, ComparisonData } from "./colc.types";
import { Link } from "react-router-dom";
import useTitle from "../../../../hooks/useTitle";
import EstimatedCost from "./EstimatedCost";

// ============================================================================
// TOOLTIP COMPONENT
// ============================================================================

function COLCTooltip({ content }: { content: string }) {
  return (
    <Tooltip title={content} placement="top">
      <Icon
        className="ml-3 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 duration-300 cursor-help"
        icon="mdi:information-outline"
        width={20}
        height={20}
      />
    </Tooltip>
  );
}

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

type CurrencyCode = keyof typeof FX;

// ============================================================================
// CONSTANTS & UTILITIES
// ============================================================================

const FX = {
  CAD: 1,
  USD: 0.74,
  GBP: 0.57,
  EUR: 0.68,
  AUD: 1.12,
  AED: 2.72,
  ARS: 656,
  BRL: 3.65,
  CHF: 0.67,
  CLP: 690,
  CNY: 5.36,
  COP: 2920,
  CZK: 16.8,
  DKK: 5.06,
  EGP: 36.2,
  HKD: 5.78,
  HUF: 268,
  IDR: 11400,
  ILS: 2.74,
  INR: 61.5,
  JPY: 110,
  KRW: 990,
  KWD: 0.23,
  MXN: 12.8,
  MYR: 3.47,
  NOK: 7.84,
  NZD: 1.22,
  PHP: 41.5,
  PKR: 207,
  PLN: 3.02,
  QAR: 2.7,
  RON: 3.38,
  RUB: 67,
  SAR: 2.78,
  SEK: 7.74,
  SGD: 0.99,
  THB: 26.2,
  TRY: 23.8,
  TWD: 23.4,
  UAH: 27.3,
  VND: 18200,
  ZAR: 13.6,
} as const;

const diffLabel = (d: number): string => {
  const s = d > 0 ? "+" : "";
  return s + d.toFixed(1) + "%";
};

// Helper to swap comparison data
const swapComparisonData = (data: ComparisonData): ComparisonData => {
  if (!data) return data;

  // Swap indices values (negate the diff since we're swapping)
  const swappedIndices = data.indices.map((idx) => ({
    ...idx,
    cityBdiff: -idx.cityBdiff,
  }));

  // Swap categories - swap a and b prices and recalc diff
  const swappedCategories = data.categories.map((cat) => ({
    ...cat,
    items: cat.items.map((item) => {
      const swappedDiff = ((item.a - item.b) / item.b) * 100;
      return {
        ...item,
        a: item.b,
        b: item.a,
        diff: swappedDiff,
      };
    }),
  }));

  return {
    ...data,
    cityA: data.cityB,
    cityB: data.cityA,
    lastUpdateA: data.lastUpdateB,
    lastUpdateB: data.lastUpdateA,
    contributorsA: data.contributorsB,
    contributorsB: data.contributorsA,
    indices: swappedIndices,
    categories: swappedCategories,
  };
};

// ============================================================================
// CURRENCY OPTIONS - EXACT MATCH TO ORIGINAL HTML
// ============================================================================

const currencyOptions = [
  {
    group: "— Most Used —",
    options: [
      { value: "CAD", label: "CAD — Canadian Dollar" },
      { value: "USD", label: "USD — US Dollar" },
      { value: "GBP", label: "GBP — British Pound" },
      { value: "EUR", label: "EUR — Euro" },
      { value: "AUD", label: "AUD — Australian Dollar" },
    ],
  },
  {
    group: "— All Currencies —",
    options: [
      { value: "AED", label: "AED — UAE Dirham" },
      { value: "ARS", label: "ARS — Argentine Peso" },
      { value: "BRL", label: "BRL — Brazilian Real" },
      { value: "BDT", label: "BDT — Bangladeshi Taka" },
      { value: "CHF", label: "CHF — Swiss Franc" },
      { value: "CLP", label: "CLP — Chilean Peso" },
      { value: "CNY", label: "CNY — Chinese Yuan" },
      { value: "COP", label: "COP — Colombian Peso" },
      { value: "CZK", label: "CZK — Czech Koruna" },
      { value: "DKK", label: "DKK — Danish Krone" },
      { value: "EGP", label: "EGP — Egyptian Pound" },
      { value: "HKD", label: "HKD — Hong Kong Dollar" },
      { value: "HUF", label: "HUF — Hungarian Forint" },
      { value: "IDR", label: "IDR — Indonesian Rupiah" },
      { value: "ILS", label: "ILS — Israeli Shekel" },
      { value: "INR", label: "INR — Indian Rupee" },
      { value: "JPY", label: "JPY — Japanese Yen" },
      { value: "KRW", label: "KRW — South Korean Won" },
      { value: "KWD", label: "KWD — Kuwaiti Dinar" },
      { value: "MXN", label: "MXN — Mexican Peso" },
      { value: "MYR", label: "MYR — Malaysian Ringgit" },
      { value: "NOK", label: "NOK — Norwegian Krone" },
      { value: "NZD", label: "NZD — New Zealand Dollar" },
      { value: "PHP", label: "PHP — Philippine Peso" },
      { value: "PKR", label: "PKR — Pakistani Rupee" },
      { value: "PLN", label: "PLN — Polish Zloty" },
      { value: "QAR", label: "QAR — Qatari Riyal" },
      { value: "RON", label: "RON — Romanian Leu" },
      { value: "RUB", label: "RUB — Russian Ruble" },
      { value: "SAR", label: "SAR — Saudi Riyal" },
      { value: "SEK", label: "SEK — Swedish Krona" },
      { value: "SGD", label: "SGD — Singapore Dollar" },
      { value: "THB", label: "THB — Thai Baht" },
      { value: "TRY", label: "TRY — Turkish Lira" },
      { value: "TWD", label: "TWD — Taiwan Dollar" },
      { value: "UAH", label: "UAH — Ukrainian Hryvnia" },
      { value: "VND", label: "VND — Vietnamese Dong" },
      { value: "ZAR", label: "ZAR — South African Rand" },
    ],
  },
];

// ============================================================================
// CATEGORY SECTION COMPONENT
// ============================================================================

interface CategorySectionProps {
  category: Category;
  currencyCode: string;
  view: "general" | "retiree";
  isOpen: boolean;
  onToggle: () => void;
  cityAName: string;
  cityBName: string;
}

const CategorySection: React.FC<CategorySectionProps> = ({
  category,
  currencyCode,
  view,
  isOpen,
  onToggle,
  cityAName,
  cityBName,
}) => {
  const avgDiff =
    category.items.reduce((sum, i) => sum + i.diff, 0) / category.items.length;
  const isHidden = view === "retiree" && !category.retiree;
  if (isHidden) return null;

  return (
    <div
      className={`bg-white dark:bg-gray-800 border border-[#e0e8f0] dark:border-gray-700 rounded-xl overflow-hidden mb-2.5 shadow-[0_2px_8px_rgba(18,48,74,0.05)] dark:shadow-gray-900/30 ${isOpen ? "open" : ""}`}
    >
      <div
        className="flex items-center justify-between p-[15px_18px] cursor-pointer hover:bg-[rgba(28,168,168,0.04)] dark:hover:bg-[rgba(28,168,168,0.1)] transition-colors"
        onClick={onToggle}
        style={{ borderTop: "4px solid #1ca8a8" }}
      >
        <div className="flex items-center gap-2.5">
          <div className="w-[34px] h-[34px] bg-[#f4f7fa] dark:bg-gray-700 rounded-lg flex items-center justify-center text-base border border-[#e0e8f0] dark:border-gray-600">
            {category.icon}
          </div>
          <div>
            <div className="text-[0.9rem] font-bold text-[#12304a] dark:text-gray-100">
              {category.label}
            </div>
            <div className="text-[0.65rem] font-semibold text-[#5b6b7a] dark:text-gray-400">
              Avg difference:{" "}
              <span
                className={`${avgDiff < 0 ? "bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-300" : "bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300"} font-extrabold px-1.5 py-0.5 rounded-md text-[0.65rem] inline-block`}
              >
                {diffLabel(avgDiff)}
              </span>
            </div>
          </div>
        </div>
        {isOpen ? (
          <span className="category-chevron text-[#5b6b7a] dark:text-gray-400 text-sm transition-transform duration-200">
            ▲
          </span>
        ) : (
          <span className="category-chevron text-[#5b6b7a] dark:text-gray-400 text-sm transition-transform duration-200">
            ▼
          </span>
        )}
      </div>
      {isOpen && (
        <div className="cat-body border-t border-[#e0e8f0] dark:border-gray-700">
          <table className="w-full border-collapse">
            <thead className="bg-[#f4f7fa] dark:bg-gray-700/50">
              <tr>
                <th className="md:px-[18px] px-[8px] py-2 text-left text-[0.7rem] font-bold uppercase tracking-wide text-[#12304a] dark:text-gray-300">
                  Item
                </th>
                <th className="md:px-[18px] px-[8px] py-2 text-right text-[0.7rem] font-bold uppercase tracking-wide text-[#12304a] dark:text-gray-300">
                  {cityAName}
                </th>
                <th className="md:px-[18px] px-[8px] py-2 text-right text-[0.7rem] font-bold uppercase tracking-wide text-[#12304a] dark:text-gray-300">
                  {cityBName}
                </th>
                <th className="md:px-[18px] px-[8px] py-2 text-right text-[0.7rem] font-bold uppercase tracking-wide text-[#12304a] dark:text-gray-300">
                  Difference
                </th>
              </tr>
            </thead>
            <tbody>
              {category.items.map((item, idx) => (
                <tr
                  key={idx}
                  className="border-b border-gray-300 dark:border-gray-600 last:border-none hover:bg-teal-50 dark:hover:bg-[rgba(28,168,168,0.1)]"
                >
                  <td className="md:px-[18px] px-[8px] py-[5px] text-[0.83rem] text-[#14202b] dark:text-gray-300">
                    {item.name}
                  </td>
                  <td className="md:px-[18px] px-[8px] py-[5px] text-right text-[0.83rem] text-[#14202b] dark:text-gray-300">
                    {getCurrencySymbol(currencyCode)}{" "}
                    {numberWithCommas(Number(item?.a.toFixed(2)))}
                  </td>
                  <td className="md:px-[18px] px-[8px] py-[5px] text-right text-[0.83rem] text-[#14202b] dark:text-gray-300">
                    {getCurrencySymbol(currencyCode)}{" "}
                    {numberWithCommas(Number(item?.b.toFixed(2)))}
                  </td>
                  <td className="md:px-[18px] px-[8px] py-[5px] text-right">
                    <span
                      className={`diff-pill inline-flex items-center gap-1 px-2 py-[3px] rounded-md text-[0.72rem] font-bold ${isNegative(Number(item.diff)) ? "text-green-800 dark:text-green-300 bg-green-100 dark:bg-green-900/50" : "text-red-700 dark:text-red-300 bg-red-100 dark:bg-red-900/50"}`}
                    >
                      {diffLabel(item.diff)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================
const data = {
  title: "Cost-of-Living Comparison",
  description:
    "Compare the price of food, rent, transport and utilities between any two of more than 9,000 cities.",
  image: assets.costOfLiving,
};

const LivingCostComparison: React.FC = () => {
  useTitle("Dollarfar | Cost Of Living Comparison");
  const dispatch = useAppDispatch();
  // State for the comparison results display
  const [view, setView] = useState<"general" | "retiree">("general");
  // const [comparisonData, setComparisonData] = useState<ComparisonData | null>(
  //   null,
  // );

  const {
    COLCModifiedCostData: comparisonData,
    selectedCityName1,
    selectedCityName2,
    homeCurrencyCode: currency,
  } = useAppSelector((state) => state.COLCalculator);

  const [openCategories, setOpenCategories] = useState<Set<string>>(
    new Set([
      "rent-per-month",
      "utilities-(monthly)",
      "transportation",
      "markets",
      "restaurants",
      "sports-and-leisure",
      "clothing-and-shoes",
      "childcare",
      "salaries-and-financing",
      // "buy-apartment-price",
    ]), // default open categories
  );

  // State for city selection form
  // const [fromCity, setFromCity] = useState("");
  // const [toCity, setToCity] = useState("");
  const [debouncedCity1, setDebouncedCity1] = useState("");
  const [debouncedCity2, setDebouncedCity2] = useState("");
  const [cityPricesLoading, setCityPricesLoading] = useState(false);

  // City search hooks
  const { cities: fromCities, loading: fromCityLoading } =
    useCitySearch(debouncedCity1);
  const { cities: toCities, loading: toCityLoading } =
    useCitySearch(debouncedCity2);

  // API hook
  const [getCityPrices] = useLazyGetCityPricesQuery();

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // Debounce "from" city
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedCity1(selectedCityName1);
    }, 100);
    return () => clearTimeout(timer);
  }, [selectedCityName1]);

  // Debounce "to" city
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedCity2(selectedCityName2);
    }, 100);
    return () => clearTimeout(timer);
  }, [selectedCityName2]);

  const handleCompare = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedCityName1 || !selectedCityName2) {
      toast.error("Please select both cities!");
      return;
    }

    try {
      setCityPricesLoading(true);

      // Fetch both cities in the selected currency
      const city1Data = await getCityPrices({
        city: selectedCityName1,
        currency: currency,
      }).unwrap();

      if (city1Data?.data?.error) {
        throw new Error(
          `Data is unavailable for the selected city (${selectedCityName1}) in your request.`,
        );
      }

      const city2Data = await getCityPrices({
        city: selectedCityName2,
        currency: currency,
      }).unwrap();

      if (city2Data?.data?.error) {
        throw new Error(
          `Data is unavailable for the selected city (${selectedCityName2}) in your request.`,
        );
      }

      // Transform & store
      const costOfLivingData = transformCityPriceData(city1Data, city2Data);

      // Transform API data to ComparisonData format for display
      const transformedData: ComparisonData = {
        cityA: selectedCityName1,
        cityB: selectedCityName2,
        lastUpdateA: costOfLivingData.lastUpdateA,
        lastUpdateB: costOfLivingData.lastUpdateB,
        contributorsA: city1Data?.data?.contributors12months,
        contributorsB: city2Data?.data?.contributors12months,
        indices: costOfLivingData?.indices || [],
        categories: costOfLivingData?.categories || [],
      };

      // setComparisonData(transformedData);
      dispatch(setCOLCModifiedCostData(transformedData));
      dispatch(setSelectedCityName1(selectedCityName1));
      dispatch(setSelectedCityName2(selectedCityName2));
      dispatch(setHomeCurrencyCode(currency));

      // Store toCity into localStorage
      localStorage.setItem("destinationPlace", `${selectedCityName1}`);
      window.scrollTo({ top: 500, behavior: "smooth" });
    } catch (error: any) {
      toast.error(error?.message || error || "An error occurred");
    } finally {
      setCityPricesLoading(false);
    }
  };

  const swapCities = async (): Promise<void> => {
    if (!selectedCityName1 && !selectedCityName2) return;

    // Swap the input values
    const tempFrom = selectedCityName1;
    const tempTo = selectedCityName2;
    dispatch(setSelectedCityName1(tempTo));
    dispatch(setSelectedCityName2(tempFrom));

    // If we have comparison data, swap it immediately for UI responsiveness
    if (comparisonData) {
      const swappedData = swapComparisonData(comparisonData);
      dispatch(setCOLCModifiedCostData(swappedData));
    }

    // If both cities are selected, fetch new comparison data for the swapped cities
    if (tempTo && tempFrom) {
      try {
        setCityPricesLoading(true);

        // Fetch both cities in the selected currency (swapped)
        const city1Data = await getCityPrices({
          city: tempTo,
          currency: currency,
        }).unwrap();

        if (city1Data?.data?.error) {
          throw new Error(
            `Could not resolve city (${tempTo}) in your request.`,
          );
        }

        const city2Data = await getCityPrices({
          city: tempFrom,
          currency: currency,
        }).unwrap();

        if (city2Data?.data?.error) {
          throw new Error(
            `Could not resolve city (${tempFrom}) in your request.`,
          );
        }

        // Transform & store
        const costOfLivingData = transformCityPriceData(city1Data, city2Data);

        // Transform API data to ComparisonData format for display
        const transformedData: ComparisonData = {
          cityA: tempTo,
          cityB: tempFrom,
          lastUpdateA: costOfLivingData.lastUpdateA,
          lastUpdateB: costOfLivingData.lastUpdateB,
          contributorsA: city1Data?.data?.contributors12months,
          contributorsB: city2Data?.data?.contributors12months,
          indices: costOfLivingData?.indices || [
            { label: "Cost of Living (excl. rent)", cityBdiff: -72.36 },
            { label: "Cost of Living (incl. rent)", cityBdiff: -78.27 },
            { label: "Rent Prices", cityBdiff: -90.8 },
            { label: "Restaurant Prices", cityBdiff: -76.74 },
            { label: "Groceries", cityBdiff: -70.47 },
          ],
          categories: costOfLivingData?.categories || [],
        };

        dispatch(setCOLCModifiedCostData(transformedData));

        // Update localStorage
        localStorage.setItem("destinationPlace", `${tempFrom}`);
      } catch (error: any) {
        toast.error(
          error?.message || error || "An error occurred while swapping",
        );
      } finally {
        setCityPricesLoading(false);
      }
    }
  };

  const toggleCategory = (id: string): void => {
    setOpenCategories((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) newSet.delete(id);
      else newSet.add(id);
      return newSet;
    });
  };

  // Refetch data if currency change
  useEffect(() => {
    if (!selectedCityName1 || !selectedCityName2) return;

    const loadDataForCurrencyChange = async () => {
      try {
        setCityPricesLoading(true);

        // Fetch both cities in the selected currency
        const city1Data = await getCityPrices({
          city: selectedCityName1,
          currency: currency,
        }).unwrap();

        if (city1Data?.data?.error) {
          throw new Error(
            `Could not resolve city (${selectedCityName1}) in your request.`,
          );
        }

        const city2Data = await getCityPrices({
          city: selectedCityName2,
          currency: currency,
        }).unwrap();

        if (city2Data?.data?.error) {
          throw new Error(
            `Could not resolve city (${selectedCityName2}) in your request.`,
          );
        }

        // Transform & store
        const costOfLivingData = transformCityPriceData(city1Data, city2Data);

        // Transform API data to ComparisonData format for display
        const transformedData: ComparisonData = {
          cityA: selectedCityName1,
          cityB: selectedCityName2,
          lastUpdateA: costOfLivingData.lastUpdateA,
          lastUpdateB: costOfLivingData.lastUpdateB,
          contributorsA: city1Data?.data?.contributors12months,
          contributorsB: city2Data?.data?.contributors12months,
          indices: costOfLivingData?.indices || [],
          categories: costOfLivingData?.categories || [],
        };
        dispatch(setCOLCModifiedCostData(transformedData));

        // Store toCity into localStorage
        localStorage.setItem("destinationPlace", `${selectedCityName2}`);
        // window.scrollTo({ top: 500, behavior: "smooth" });
      } catch (error: any) {
        toast.error(error?.message || error || "An error occurred");
      } finally {
        setCityPricesLoading(false);
      }
    };
    if (comparisonData) {
      loadDataForCurrencyChange();
    }
  }, [currency]);

  return (
    <>
      <PageHero data={data} />
      <div className="min-h-screen  dark:bg-gray-900 font-sans text-[#14202b] dark:text-gray-300">
        {/* Hero + Input Card */}
        <section className="bg-white dark:bg-gray-800 border-b border-[#e0e8f0] dark:border-gray-700 md:px-4 px-2 pb-11 pt-5 text-center">
          {/* Header  */}
          {/* <div>
            <div className="inline-flex items-center gap-2 bg-[#0d6464] text-white rounded-full px-[18px] py-1.5 text-[0.72rem] font-bold uppercase tracking-wider mb-3.5 shadow-[0_4px_14px_rgba(28,168,168,0.35)]">
              ✦ &nbsp;9,000+ Cities · Item-Level Data
            </div>
            <h1 className="font-serif text-[#12304a] dark:text-gray-100 text-[clamp(1.6rem,4vw,2.4rem)] tracking-tight leading-tight mb-2.5">
              Cost of Living
              <br />
              <em className="text-[#0d6464] not-italic">Comparison</em>
            </h1>
            <p className="text-[#5b6b7a] dark:text-gray-400 text-[0.95rem] max-w-lg mx-auto mb-7 leading-relaxed font-medium">
              Compare what everyday life actually costs between any two cities —
              from food and rent to transport and utilities.
            </p>
          </div> */}

          <div className="bg-white dark:bg-gray-800 border border-[#e0e8f0] dark:border-gray-700 rounded-2xl md:p-7 p-5 max-w-[720px] mx-auto shadow-[0_4px_24px_rgba(18,48,74,0.07)] dark:shadow-gray-900/30">
            {/* City inputs row */}
            <div className="grid grid-cols-1 md:grid-cols-[1fr,auto,1fr] gap-3.5 items-end mb-4">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <label htmlFor="field-1" className="text-[0.80rem] font-extrabold dark:text-gray-400 uppercase tracking-wider">
                    City you are comparing from
                  </label>
                  <COLCTooltip content="Select the city you're currently living in to start the comparison." />
                </div>
                <Select id="field-1"
                  size="large"
                  className="w-full city-select text-left dark:bg-gray-700 dark:border-gray-600"
                  showSearch
                  value={selectedCityName1 || undefined}
                  placeholder="Type and pick a city"
                  onSearch={(value) => dispatch(setSelectedCityName1(value))}
                  onChange={(value) => dispatch(setSelectedCityName1(value))}
                  options={fromCities?.map((c) => ({
                    label: c.label,
                    value: c.label,
                  }))}
                  loading={fromCityLoading}
                  filterOption={false}
                  allowClear
                  style={{ height: 47 }}
                />
              </div>

              <div className="flex justify-center pb-1">
                <button
                  onClick={swapCities}
                  disabled={cityPricesLoading}
                  className="w-10 h-10 rounded-full bg-[#f4f7fa] dark:bg-gray-700 border-[1.5px] border-[#e0e8f0] dark:border-gray-600 flex items-center justify-center text-base hover:bg-[#0d6464] hover:border-[#1ca8a8] hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed dark:text-gray-300 dark:hover:text-white"
                  title="Swap cities" aria-label="Swap cities"
                >
                  ⇄
                </button>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <label htmlFor="field-2" className="text-[0.80rem] font-extrabold dark:text-gray-400 uppercase tracking-wider">
                    City you want to explore
                  </label>
                  <COLCTooltip content="Select the city you're moving to or curious to know about for a detailed cost of living comparison." />
                </div>
                <Select id="field-2"
                  size="large"
                  className="w-full city-select text-left dark:bg-gray-700 dark:border-gray-600"
                  showSearch
                  value={selectedCityName2 || undefined}
                  placeholder="Type and pick a city"
                  onSearch={(value) => dispatch(setSelectedCityName2(value))}
                  onChange={(value) => dispatch(setSelectedCityName2(value))}
                  options={toCities?.map((c) => ({
                    label: c.label,
                    value: c.label,
                  }))}
                  loading={toCityLoading}
                  filterOption={false}
                  allowClear
                  style={{ height: 47 }}
                />
              </div>
            </div>

            {/* View toggle + currency row */}
            <div className="flex flex-col sm:flex-row justify-between gap-3 mb-4">
              <div className="flex bg-white dark:bg-gray-700 border-[1.5px] border-[#e0e8f0] dark:border-gray-600 rounded-lg p-[3px]">
                <button
                  onClick={() => setView("general")}
                  className={`px-[18px] py-2 rounded-md text-[0.78rem] font-bold transition-all flex items-center gap-1.5 ${
                    view === "general"
                      ? "bg-[#12304a] dark:bg-[#0d6464] text-white"
                      : "text-[#5b6b7a] dark:text-gray-400"
                  }`}
                >
                  🌍 General View
                </button>
                <button
                  onClick={() => setView("retiree")}
                  className={`px-[18px] py-2 rounded-md text-[0.78rem] font-bold transition-all flex items-center gap-1.5 ${
                    view === "retiree"
                      ? "bg-[#12304a] dark:bg-[#0d6464] text-white"
                      : "text-[#5b6b7a] dark:text-gray-400"
                  }`}
                >
                  🏖️ Retiree View
                </button>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[0.63rem] font-bold text-[#5b6b7a] dark:text-gray-400 uppercase tracking-wider">
                  Show in
                </span>
                <select
                  value={currency}
                  onChange={(e) => {
                    dispatch(
                      setHomeCurrencyCode(e.target.value as CurrencyCode),
                    );
                  }}
                  aria-label="Show prices in" className="cur-select border-[1.5px] border-[#e0e8f0] dark:border-gray-600 rounded-lg px-8 py-2 text-[0.82rem] font-bold text-[#12304a] dark:text-gray-200 bg-white dark:bg-gray-700 cursor-pointer focus:border-[#1ca8a8] focus:outline-none focus:ring-2 focus:ring-[rgba(28,168,168,0.1)] text-left"
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%235b6b7a' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 10px center",
                    appearance: "none",
                  }}
                >
                  {currencyOptions.map((group, idx) => (
                    <optgroup key={idx} label={group.group}>
                      {group.options.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>
            </div>

            <button
              onClick={handleCompare}
              disabled={cityPricesLoading}
              className="w-full py-3 bg-[#0d6464] text-white rounded-lg font-bold text-[0.88rem] flex items-center justify-center gap-2 hover:bg-[#0a4f4f] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {cityPricesLoading ? (
                <>
                  <Icon
                    icon="line-md:loading-loop"
                    width="20"
                    height="20"
                    className="animate-spin"
                  />
                  <span>Loading...</span>
                </>
              ) : (
                <>
                  <span>Compare Cities</span>
                  <span>→</span>
                </>
              )}
            </button>
          </div>
        </section>

        {/* Results Section */}
        {comparisonData && (
          <section className="max-w-[1100px] mx-auto md:px-5 px-1 py-8">
            {/* City header */}
            <div className="bg-white dark:bg-gray-800 border border-[#e0e8f0] dark:border-gray-700 rounded-xl p-[18px_22px] mb-5 shadow-[0_2px_8px_rgba(18,48,74,0.06)] dark:shadow-gray-900/30 flex flex-wrap items-center justify-center gap-3">
              <div className="flex md:flex-row flex-col items-center flex-wrap justify-center gap-3">
                <div className="bg-[#f4f7fa] dark:bg-gray-700 border-[1.5px] border-[#e0e8f0] dark:border-gray-600 rounded-lg px-[14px] py-2 text-center">
                  <div className="text-[0.80rem] font-bold text-[#5b6b7a] dark:text-gray-400 uppercase tracking-wide">
                    Comparing from
                  </div>
                  <div className="font-bold text-[1.3rem] text-[#12304a] dark:text-gray-200">
                    {comparisonData.cityA}
                  </div>
                </div>
                <span className="text-[0.70rem] font-extrabold text-[#5b6b7a] dark:text-gray-400 uppercase tracking-wider">
                  vs
                </span>
                <div className="bg-[#f4f7fa] dark:bg-gray-700 border-[1.5px] border-[#e0e8f0] dark:border-gray-600 rounded-lg px-[14px] py-2 text-center">
                  <div className="text-[0.80rem] font-bold text-[#5b6b7a] dark:text-gray-400 uppercase tracking-wide">
                    Exploring
                  </div>
                  <div className="font-bold text-[1.3rem] text-[#12304a] dark:text-gray-200">
                    {comparisonData.cityB}
                  </div>
                </div>
              </div>
            </div>

            {/* Summary strip */}
            <IndicesCards
              fromCity={selectedCityName1}
              toCity={selectedCityName2}
            />

            {/* Dynamic categories */}
            {comparisonData.categories.map((cat) => {
              return (
                <CategorySection
                  key={cat.id}
                  category={cat}
                  currencyCode={currency}
                  view={view}
                  isOpen={openCategories.has(cat.id)}
                  onToggle={() => toggleCategory(cat.id)}
                  cityAName={comparisonData.cityA.split(",")[0]}
                  cityBName={comparisonData.cityB.split(",")[0]}
                />
              );
            })}

            {/* Update Data  */}
            <table className="w-full border-collapse mb-3">
              <thead className="bg-[#f4f7fa] dark:bg-gray-700/50">
                <tr>
                  <th className="md:px-[18px] px-[8px] py-2 text-left text-[0.7rem] font-bold uppercase tracking-wide text-[#12304a] dark:text-gray-300">
                    Item
                  </th>
                  <th className="md:px-[18px] px-[8px] py-2 text-right text-[0.7rem] font-bold uppercase tracking-wide text-[#12304a] dark:text-gray-300">
                    {comparisonData.cityA.split(",")[0]}
                  </th>
                  <th className="md:px-[18px] px-[8px] py-2 text-right text-[0.7rem] font-bold uppercase tracking-wide text-[#12304a] dark:text-gray-300">
                    {comparisonData.cityB.split(",")[0]}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-300 dark:border-gray-600 last:border-none hover:bg-teal-50 dark:hover:bg-[rgba(28,168,168,0.1)] italic">
                  <td className="md:px-[18px] px-[8px] py-[5px] text-[0.83rem] text-[#14202b] dark:text-gray-300">
                    Last update:
                  </td>
                  <td className="md:px-[18px] px-[8px] py-[5px] text-right text-[0.83rem] text-[#14202b] dark:text-gray-300">
                    {comparisonData.lastUpdateA}
                  </td>
                  <td className="md:px-[18px] px-[8px] py-[5px] text-right text-[0.83rem] text-[#14202b] dark:text-gray-300">
                    {comparisonData.lastUpdateB}
                  </td>
                </tr>
                <tr className="border-b border-gray-300 dark:border-gray-600 last:border-none hover:bg-teal-50 dark:hover:bg-[rgba(28,168,168,0.1)]">
                  <td className="md:px-[18px] px-[8px] py-[5px] text-[0.83rem] text-[#14202b] dark:text-gray-300">
                    Contributors in the past 12 months:
                  </td>
                  <td className="md:px-[18px] px-[8px] py-[5px] text-right text-[0.83rem] text-[#14202b] dark:text-gray-300">
                    {comparisonData.contributorsA}
                  </td>
                  <td className="md:px-[18px] px-[8px] py-[5px] text-right text-[0.83rem] text-[#14202b] dark:text-gray-300">
                    {comparisonData.contributorsB}
                  </td>
                </tr>
              </tbody>
            </table>

            {/* Cost Estimator  */}
            <EstimatedCost />

            {/* Note on local Prices  */}
            <div className="mb-5 bg-orange-50 text-gray-800 rounded-lg border-[1px] border-orange-200 p-3">
              <span>⚠️</span>
              These figures reflect local cost-of-living data. A supported
              RetireHow stay may cost more than local rates because it includes
              vetted housing, setup support, coordination, and comfort-first
              infrastructure. Use this snapshot as a starting point, not a final
              budget.
            </div>

            {/* RetireHow CTA Panel */}
            <div className="bg-[#12304a] dark:bg-gray-800 rounded-2xl mt-6 overflow-hidden relative shadow-lg">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#1ca8a8] to-[#f28b3c]"></div>
              <div className="p-[24px_26px] flex flex-col md:flex-row justify-between md:gap-10 gap-5">
                <div className="flex-1">
                  <div className="flex items-center gap-1.5 text-[#a8dedd] text-[0.8rem] font-bold uppercase tracking-wider mb-2">
                    <span>🏖️</span> Powered by RetireHow Inc.
                  </div>
                  <h3 className="font-serif text-white text-xl leading-tight mb-2 font-bold">
                    Need help interpreting the numbers?
                  </h3>
                  <p className="text-white/90 dark:text-gray-300 leading-[1.8rem]">
                    The calculator shows the cost difference. A guided session
                    helps you understand what it could mean for your retirement
                    plan, your lifestyle, and your next decision.
                  </p>
                </div>
                <div className="flex flex-col items-start md:items-end gap-2">
                  <Link
                    to="/human-guidance"
                    className="inline-flex items-center gap-2 bg-[#0d6464] text-white px-5 py-3 rounded-lg font-bold text-[0.85rem] hover:bg-[#0a4f4f] transition"
                  >
                    Book a Guided Session &nbsp;→
                  </Link>
                  <div className="text-white dark:text-gray-300 font-bold text-[0.78rem] tracking-wide">
                    C$199 · One-on-one · RetireHow.com
                  </div>
                </div>
              </div>
            </div>

            <div className="flex md:flex-row flex-col md:items-center gap-5 mt-5 no-print">
              <CityMovingCard selectedCity={selectedCityName1} />
              <CityMovingCard selectedCity={selectedCityName2} />
            </div>
          </section>
        )}

        {/* Info Section */}
        <section className="max-w-[1100px] mx-auto px-5 pb-14">
          <div className="grid md:grid-cols-3 gap-4">
            <div
              className="bg-white dark:bg-gray-800 border border-[#e0e8f0] dark:border-gray-700 rounded-xl p-5 shadow-[0_2px_8px_rgba(18,48,74,0.06)] dark:shadow-gray-900/30"
              style={{ borderTop: "4px solid #f28b3c" }}
            >
              <h3 className="font-serif text-[#12304a] dark:text-gray-200 mb-2 font-bold text-xl">
                What is a Cost of Living Comparison?
              </h3>
              <p className="text-[#5b6b7a] dark:text-gray-400 leading-[1.8rem] font-medium">
                A cost of living comparison measures how much it costs to
                maintain a comparable standard of living between two cities. It
                covers everyday expenses — food, housing, transport, utilities,
                and leisure — expressed as real prices so you can see the actual
                difference, not just a percentage.
              </p>
            </div>
            <div
              className="bg-white dark:bg-gray-800 border border-[#e0e8f0] dark:border-gray-700 rounded-xl p-5 shadow-[0_2px_8px_rgba(18,48,74,0.06)] dark:shadow-gray-900/30"
              style={{ borderTop: "4px solid #f28b3c" }}
            >
              <h3 className="font-serif text-[#12304a] dark:text-gray-200 mb-2 font-bold text-xl">
                How to read the results
              </h3>
              <p className="text-[#5b6b7a] dark:text-gray-400 leading-[1.8rem] font-medium">
                Each item shows the price in City A and City B in your chosen
                currency, plus the percentage difference. Green indicates the
                destination is cheaper; orange or red means it is more
                expensive. The indices at the top give you a high-level summary
                across categories.
              </p>
            </div>
            <div
              className="bg-white dark:bg-gray-800 border border-[#e0e8f0] dark:border-gray-700 rounded-xl p-5 shadow-[0_2px_8px_rgba(18,48,74,0.06)] dark:shadow-gray-900/30"
              style={{ borderTop: "4px solid #f28b3c" }}
            >
              <h3 className="font-serif text-[#12304a] dark:text-gray-200 mb-2 font-bold text-xl">
                Retiree View
              </h3>
              <p className="text-[#5b6b7a] dark:text-gray-400 leading-[1.8rem] font-medium">
                Toggle to Retiree View to see only the categories most relevant
                to retired life — restaurants, groceries, transport, rent,
                utilities, and leisure. Categories like childcare, property
                purchase, and salaries are filtered out to keep the comparison
                focused.
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default LivingCostComparison;
