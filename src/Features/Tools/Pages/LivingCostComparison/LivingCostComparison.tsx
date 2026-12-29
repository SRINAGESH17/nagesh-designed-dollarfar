/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { FormEvent, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Select } from "antd";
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
import { ArrowLeftRight, ChevronDown } from "lucide-react";
import { Field, Fold, TalkLink } from "../../../../site/calc";
import useTitle from "../../../../hooks/useTitle";
import EstimatedCost from "./EstimatedCost";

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

  const price = (n: number) => `${getCurrencySymbol(currencyCode)} ${numberWithCommas(Number(n.toFixed(2)))}`;
  return (
    <div className="c-fold">
      <button type="button" aria-expanded={isOpen} onClick={onToggle}>
        <span>{category.label}</span>
        <em className={avgDiff < 0 ? "is-less" : "is-more"}>{diffLabel(avgDiff)} on average</em>
        <ChevronDown size={22} aria-hidden="true" />
      </button>
      <div className={isOpen ? "c-fold-in" : "c-fold-in is-shut"}>
        <table>
          <thead><tr><th scope="col">Item</th><th scope="col">{cityAName}</th><th scope="col">{cityBName}</th><th scope="col">Difference</th></tr></thead>
          <tbody>
            {category.items.map((item, idx) => (
              <tr key={idx}>
                <th scope="row">{item.name}</th><td>{price(item.a)}</td><td>{price(item.b)}</td>
                <td className={isNegative(Number(item.diff)) ? "is-less" : "is-more"}>{diffLabel(item.diff)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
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

  const nameA = comparisonData?.cityA.split(",")[0] ?? "";
  const nameB = comparisonData?.cityB.split(",")[0] ?? "";

  return (
    <>
      <PageHero data={data} />
      <div className="c-calc is-one">
        <section className="c-form" aria-label="Your cities">
          <form onSubmit={handleCompare}>
            <div className="c-cities">
              <Field id="field-1" label="Where you live now">
                <Select id="field-1" size="large" className="city-select" showSearch value={selectedCityName1 || undefined} placeholder="Type and pick a city"
                  onSearch={(value) => dispatch(setSelectedCityName1(value))} onChange={(value) => dispatch(setSelectedCityName1(value))}
                  options={fromCities?.map((c) => ({ label: c.label, value: c.label }))} loading={fromCityLoading} filterOption={false} allowClear />
              </Field>
              <button type="button" className="c-swap" onClick={swapCities} disabled={cityPricesLoading} aria-label="Swap cities"><ArrowLeftRight aria-hidden="true" /></button>
              <Field id="field-2" label="City you’re curious about">
                <Select id="field-2" size="large" className="city-select" showSearch value={selectedCityName2 || undefined} placeholder="Type and pick a city"
                  onSearch={(value) => dispatch(setSelectedCityName2(value))} onChange={(value) => dispatch(setSelectedCityName2(value))}
                  options={toCities?.map((c) => ({ label: c.label, value: c.label }))} loading={toCityLoading} filterOption={false} allowClear />
              </Field>
            </div>
            <div className="c-cities-2">
              <div className="c-switch" role="group" aria-label="What to show">
                <button type="button" aria-pressed={view === "retiree"} onClick={() => setView("retiree")}>Retired life</button>
                <button type="button" aria-pressed={view === "general"} onClick={() => setView("general")}>Everything</button>
              </div>
              <Field id="show-in" label="Show prices in">
                <select id="show-in" value={currency} onChange={(e) => dispatch(setHomeCurrencyCode(e.target.value as CurrencyCode))}>
                  {currencyOptions.map((group) => (
                    <optgroup key={group.group} label={group.group.replace(/— ?| ?—/g, "")}>
                      {group.options.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                    </optgroup>
                  ))}
                </select>
              </Field>
              <button type="submit" className="s-btn s-btn-main" disabled={cityPricesLoading}>{cityPricesLoading ? "Comparing…" : "Compare these cities"}</button>
            </div>
          </form>
        </section>
      </div>

      {comparisonData && (
        <section className="c-calc is-one" aria-label="Your result">
          <div className="c-result">
            <IndicesCards fromCity={selectedCityName1} toCity={selectedCityName2} />
            <EstimatedCost />
            <TalkLink />
            <h3 className="c-h3">Every price we compared</h3>
            {comparisonData.categories.map((cat) => (
              <CategorySection
                key={cat.id} category={cat} currencyCode={currency} view={view}
                isOpen={openCategories.has(cat.id)} onToggle={() => toggleCategory(cat.id)}
                cityAName={nameA} cityBName={nameB}
              />
            ))}
            <div className="c-scroll">
              <table>
                <thead><tr><td /><th scope="col">{nameA}</th><th scope="col">{nameB}</th></tr></thead>
                <tbody>
                  <tr><th scope="row">Last update:</th><td>{comparisonData.lastUpdateA}</td><td>{comparisonData.lastUpdateB}</td></tr>
                  <tr><th scope="row">Contributors in the past 12 months:</th><td>{comparisonData.contributorsA}</td><td>{comparisonData.contributorsB}</td></tr>
                </tbody>
              </table>
            </div>
            <p className="c-line">These are local prices. A supported RetireHow stay may cost more, because it includes checked housing, help settling in and coordination. Use this as a starting point, not a final budget.</p>
            <div className="c-pair">
              <CityMovingCard selectedCity={selectedCityName1} />
              <CityMovingCard selectedCity={selectedCityName2} />
            </div>
          </div>
        </section>
      )}

      <div className="c-under">
        <Fold title="How to read these prices" className="c-read">
          <p>Each line shows the price of the same item in both cities, in the currency you chose. A minus sign means the second city costs less.</p>
          <p>“Retired life” leaves out childcare, property purchase and salaries, so you see the costs most retired people have.</p>
        </Fold>
      </div>
    </>
  );
};

export default LivingCostComparison;
