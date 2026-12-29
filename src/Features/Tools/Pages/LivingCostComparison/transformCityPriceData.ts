/* eslint-disable @typescript-eslint/no-explicit-any */
export interface TCityPriceData {
  message: string;
  success: boolean;
  statusCode: number;
  data: Data;
}

export interface Data {
  name: string;
  currency: string;
  contributors12months: number;
  monthLastUpdate: number;
  contributors: number;
  yearLastUpdate: number;
  prices: Price[];
  city_id: number;
}

export interface Price {
  data_points: number;
  item_id: number;
  lowest_price?: number;
  average_price: number;
  highest_price?: number;
  item_name: string;
}

export interface TransformedComparisonItem {
  name: string;
  a: number;
  b: number;
  diff: number;
  isRate?: boolean;
}

export interface TransformedCategory {
  id: string;
  label: string;
  icon: string;
  retiree: boolean;
  items: TransformedComparisonItem[];
}

export interface TransformedIndex {
  label: string;
  cityBdiff: number;
}

export interface TransformedComparisonData {
  cityA: string;
  cityB: string;
  lastUpdateA: string;
  lastUpdateB: string;
  contributorsA: number;
  contributorsB: number;
  indices: TransformedIndex[];
  categories: TransformedCategory[];
}

// Category mapping for display names and icons
const categoryConfig: Record<
  string,
  { label: string; icon: string; retiree: boolean }
> = {
  "Rent Per Month": { label: "Rent Per Month", icon: "🏠", retiree: true },
  Utilities: { label: "Utilities (Monthly)", icon: "⚡", retiree: true },
  Transportation: { label: "Transportation", icon: "🚌", retiree: true },
  Markets: { label: "Groceries & Markets", icon: "🛒", retiree: true },
  Restaurants: { label: "Restaurants & Dining", icon: "🍽️", retiree: true },
  "Sports And Leisure": {
    label: "Sports & Leisure",
    icon: "🎾",
    retiree: true,
  },
  "Clothing And Shoes": {
    label: "Clothing & Shoes",
    icon: "👗",
    retiree: false,
  },
  Childcare: { label: "Childcare & Schools", icon: "🎒", retiree: false },
  "Buy Apartment Price": {
    label: "Buy Apartment Price",
    icon: "🏗️",
    retiree: true,
  },
  "Salaries And Financing": {
    label: "Salaries & Financing",
    icon: "💰",
    retiree: false,
  },
};

// Expected order of categories
const expectedCategoryOrder = [
  "Rent Per Month",
  "Buy Apartment Price",
  "Utilities",
  "Transportation",
  "Markets",
  "Restaurants",
  "Sports And Leisure",
  "Clothing And Shoes",
  "Childcare",
  "Salaries And Financing",
];

// Helper function to clean up item name by removing the category part
const cleanItemName = (itemName: string): string => {
  if (!itemName) return itemName;
  const parts = itemName.split(",");
  return parts.slice(0, -1).join(",").trim();
};

// Helper function to extract category from item name
const extractCategory = (itemName: string): string => {
  if (!itemName) return "Other";
  const parts = itemName.split(",");
  const category = parts[parts.length - 1]?.trim();
  return category || "Other";
};

// Calculate percentage difference between two prices
const calculateDiff = (priceA: number, priceB: number): number => {
  if (priceA === 0) return priceB === 0 ? 0 : 100;
  return ((priceB - priceA) / priceA) * 100;
};

// Calculate cost of living indices
const calculateIndices = (
  city1Items: Map<number, { name: string; price: number }>,
  city2Items: Map<number, { name: string; price: number }>,
): TransformedIndex[] => {
  let totalCity1 = 0;
  let totalCity2 = 0;
  let totalCity1ExclRent = 0;
  let totalCity2ExclRent = 0;
  let rentCity1 = 0;
  let rentCity2 = 0;
  let restaurantCity1 = 0;
  let restaurantCity2 = 0;
  let groceryCity1 = 0;
  let groceryCity2 = 0;

  let itemCount = 0;
  let itemCountExclRent = 0;
  let restaurantCount = 0;
  let groceryCount = 0;

  city1Items.forEach((item, itemId) => {
    const city2Item = city2Items.get(itemId);
    if (city2Item && city2Item.price > 0 && item.price > 0) {
      totalCity1 += item.price;
      totalCity2 += city2Item.price;
      itemCount++;

      // Exclude rent from calculation
      const isRent =
        item.name.toLowerCase().includes("apartment") ||
        item.name.toLowerCase().includes("rent");
      if (!isRent) {
        totalCity1ExclRent += item.price;
        totalCity2ExclRent += city2Item.price;
        itemCountExclRent++;
      } else {
        rentCity1 += item.price;
        rentCity2 += city2Item.price;
      }

      // Track restaurant items
      if (
        item.name.toLowerCase().includes("meal") ||
        item.name.toLowerCase().includes("restaurant") ||
        item.name.toLowerCase().includes("beer") ||
        item.name.toLowerCase().includes("cappuccino")
      ) {
        restaurantCity1 += item.price;
        restaurantCity2 += city2Item.price;
        restaurantCount++;
      }

      // Track grocery items
      if (
        item.name.toLowerCase().includes("milk") ||
        item.name.toLowerCase().includes("bread") ||
        item.name.toLowerCase().includes("egg") ||
        item.name.toLowerCase().includes("cheese") ||
        item.name.toLowerCase().includes("chicken") ||
        item.name.toLowerCase().includes("apple") ||
        item.name.toLowerCase().includes("rice") ||
        item.name.toLowerCase().includes("banana")
      ) {
        groceryCity1 += item.price;
        groceryCity2 += city2Item.price;
        groceryCount++;
      }
    }
  });

  const avgCity1 = totalCity1 / itemCount;
  const avgCity2 = totalCity2 / itemCount;
  const overallDiff = ((avgCity2 - avgCity1) / avgCity1) * 100;

  const avgCity1ExclRent = totalCity1ExclRent / itemCountExclRent;
  const avgCity2ExclRent = totalCity2ExclRent / itemCountExclRent;
  const exclRentDiff =
    ((avgCity2ExclRent - avgCity1ExclRent) / avgCity1ExclRent) * 100;

  const rentDiff =
    rentCity1 > 0 ? ((rentCity2 - rentCity1) / rentCity1) * 100 : 0;

  const restaurantDiff =
    restaurantCount > 0
      ? ((restaurantCity2 / restaurantCount -
          restaurantCity1 / restaurantCount) /
          (restaurantCity1 / restaurantCount)) *
        100
      : 0;

  const groceryDiff =
    groceryCount > 0
      ? ((groceryCity2 / groceryCount - groceryCity1 / groceryCount) /
          (groceryCity1 / groceryCount)) *
        100
      : 0;

  return [
    { label: "Cost of Living (excl. rent)", cityBdiff: exclRentDiff },
    { label: "Cost of Living (incl. rent)", cityBdiff: overallDiff },
    { label: "Rent Prices", cityBdiff: rentDiff },
    { label: "Restaurant Prices", cityBdiff: restaurantDiff },
    { label: "Groceries", cityBdiff: groceryDiff },
  ];
};

export function transformCityPriceData(
  city1DefaultCurrencyData: TCityPriceData,
  city2DefaultCurrencyData: TCityPriceData,
): TransformedComparisonData {
  // Validate input data
  if (!city1DefaultCurrencyData || !city2DefaultCurrencyData) {
    throw new Error("One or more input datasets are missing.");
  }

  if (
    !city1DefaultCurrencyData.data?.prices ||
    !city2DefaultCurrencyData.data?.prices
  ) {
    throw new Error("Invalid price data in one or both datasets.");
  }

  // Group prices by category for both cities
  const city1PricesByCategory = new Map<
    string,
    Map<number, { name: string; price: number }>
  >();
  const city2PricesByCategory = new Map<
    string,
    Map<number, { name: string; price: number }>
  >();

  // Process city1 prices
  city1DefaultCurrencyData.data.prices.forEach((item) => {
    if (!item.item_name || item.average_price === undefined) return;

    const category = extractCategory(item.item_name);
    const cleanName = cleanItemName(item.item_name);

    if (!city1PricesByCategory.has(category)) {
      city1PricesByCategory.set(category, new Map());
    }
    city1PricesByCategory.get(category)!.set(item.item_id, {
      name: cleanName,
      price: item.average_price,
    });
  });

  // Process city2 prices
  city2DefaultCurrencyData.data.prices.forEach((item) => {
    if (!item.item_name || item.average_price === undefined) return;

    const category = extractCategory(item.item_name);
    const cleanName = cleanItemName(item.item_name);

    if (!city2PricesByCategory.has(category)) {
      city2PricesByCategory.set(category, new Map());
    }
    city2PricesByCategory.get(category)!.set(item.item_id, {
      name: cleanName,
      price: item.average_price,
    });
  });

  // Get all unique categories
  const allCategories = new Set([
    ...city1PricesByCategory.keys(),
    ...city2PricesByCategory.keys(),
  ]);

  // Prepare flat maps for index calculation
  const city1AllItems = new Map<number, { name: string; price: number }>();
  const city2AllItems = new Map<number, { name: string; price: number }>();

  // Transform categories to output format
  const transformedCategories: TransformedCategory[] = [];

  for (const category of allCategories) {
    const city1Items = city1PricesByCategory.get(category) || new Map();
    const city2Items = city2PricesByCategory.get(category) || new Map();

    // Get all unique item IDs for this category
    const allItemIds = new Set([...city1Items.keys(), ...city2Items.keys()]);

    const items: TransformedComparisonItem[] = [];

    for (const itemId of allItemIds) {
      const city1Item = city1Items.get(itemId);
      const city2Item = city2Items.get(itemId);

      if (city1Item && city2Item) {
        const priceA = city1Item.price;
        const priceB = city2Item.price;
        const diff = calculateDiff(priceA, priceB);

        items.push({
          name: city1Item.name,
          a: priceA,
          b: priceB,
          diff: diff,
        });

        // Add to flat maps for index calculation
        city1AllItems.set(itemId, { name: city1Item.name, price: priceA });
        city2AllItems.set(itemId, { name: city2Item.name, price: priceB });
      } else if (city1Item) {
        // Item only exists in city1
        city1AllItems.set(itemId, {
          name: city1Item.name,
          price: city1Item.price,
        });
      } else if (city2Item) {
        // Item only exists in city2
        city2AllItems.set(itemId, {
          name: city2Item.name,
          price: city2Item.price,
        });
      }
    }

    // Only add category if it has items
    if (items.length > 0) {
      const config = categoryConfig[category] || {
        label: category,
        icon: "📊",
        retiree: false,
      };

      transformedCategories.push({
        id: category.toLowerCase().replace(/\s+/g, "-"),
        label: config.label,
        icon: config.icon,
        retiree: config.retiree,
        items: items.sort((a, b) => a.name.localeCompare(b.name)),
      });
    }
  }

  // Reorder categories based on expected order
  const reorderedCategories: TransformedCategory[] = [];
  for (const expectedCat of expectedCategoryOrder) {
    const found = transformedCategories.find(
      (c) =>
        c.label === categoryConfig[expectedCat]?.label ||
        c.label === expectedCat,
    );
    if (found) {
      reorderedCategories.push(found);
    }
  }
  // Add any remaining categories not in the expected order
  for (const cat of transformedCategories) {
    if (!reorderedCategories.includes(cat)) {
      reorderedCategories.push(cat);
    }
  }

  // Calculate indices
  const indices = calculateIndices(city1AllItems, city2AllItems);

  // Format last update date
  const formatDate = (year: number, month: number): string => {
    const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    return `${monthNames[month - 1] || "January"} ${year}`;
  };

  return {
    cityA: city1DefaultCurrencyData.data.name,
    cityB: city2DefaultCurrencyData.data.name,
    lastUpdateA: formatDate(
      city1DefaultCurrencyData.data.yearLastUpdate,
      city1DefaultCurrencyData.data.monthLastUpdate,
    ),
    lastUpdateB: formatDate(
      city2DefaultCurrencyData.data.yearLastUpdate,
      city2DefaultCurrencyData.data.monthLastUpdate,
    ),
    contributorsA: city1DefaultCurrencyData.data.contributors,
    contributorsB: city2DefaultCurrencyData.data.contributors,
    indices: indices,
    categories: reorderedCategories,
  };
}

/**
 * Reorders the output categories based on a defined category order
 * @param outputData - Array of category data objects
 * @param orderedCategories - Array defining the desired order of categories
 * @returns A new array with categories reordered according to the specified order
 */
export function reorderCategoriesByDefinedOrder(
  outputData: CategoryData[],
  orderedCategories: string[],
): CategoryData[] {
  if (!outputData || !Array.isArray(outputData)) {
    throw new Error("Invalid output data provided");
  }

  if (!orderedCategories || !Array.isArray(orderedCategories)) {
    throw new Error("Ordered categories must be an array");
  }

  const categoryMap = new Map<string, CategoryData>();
  outputData.forEach((category) => {
    categoryMap.set(category.category, { ...category });
  });

  const processedCategories = new Set<string>();
  const reorderedOutput: CategoryData[] = [];

  orderedCategories.forEach((categoryName) => {
    if (categoryMap.has(categoryName)) {
      reorderedOutput.push(categoryMap.get(categoryName)!);
      processedCategories.add(categoryName);
    }
  });

  outputData.forEach((category) => {
    if (!processedCategories.has(category.category)) {
      reorderedOutput.push({ ...category });
      processedCategories.add(category.category);
    }
  });

  return reorderedOutput;
}

// Legacy interface for backward compatibility
interface CategoryItem {
  itemName: string;
  city1ItemPrice: number | null;
  city2ItemPrice: number | null;
  city1OtherCurrencyItemPrice: number | null;
  city2OtherCurrencyItemPrice: number | null;
}

interface CategoryData {
  category: string;
  items: CategoryItem[];
}
