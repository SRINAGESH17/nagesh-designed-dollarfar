import { useState, useCallback, useMemo, useEffect } from "react";
import { NetWorthChart } from "./NetWorthChart";
import NWDescription from "./NWDescription";
import { assets } from "../../../../assets/assets";
import PageHero from "../../../../components/UI/PageHero";
import { numberWithCommas } from "../../../../utils/numberWithCommas";
import { PrintModal } from "../../../../components/UI/PrintModal";
import useTitle from "../../../../hooks/useTitle";
const data = {
  title: "Net Worth Calculator",
  description:
    "List what you own and what you owe. The difference is your net worth today.",
  image: assets.netWorth,
};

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

type FinancialType = "assets" | "liabilities";

export default function NetWorthSecondVersion() {
  useTitle("Dollarfar | Net Worth Calculator");
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  // State for Assets
  const [assets, setAssets] = useState<FinancialCategory[]>([
    {
      id: "property",
      category: "Property",
      total: "",
      fields: [
        {
          id: "principalResidence",
          label: "Principal Residence",
          value: "",
        },
        {
          id: "cottage",
          label: "Cottage",
          value: "",
        },
        {
          id: "realEstateAssets",
          label: "Real Estate Assets",
          value: "",
        },
      ],
    },
    {
      id: "savings-investments",
      category: "Savings & Investments",
      total: "",
      fields: [
        {
          id: "RRSP",
          label: "RRSP",
          value: "",
        },
        {
          id: "RRIF",
          label: "RRIF",
          value: "",
        },
        {
          id: "RESP",
          label: "RESP",
          value: "",
        },
        {
          id: "TFSA",
          label: "TFSA",
          value: "",
        },
        {
          id: "nonRegisteredAccounts",
          label: "Non Registered Accounts",
          value: "",
        },
        // U.S. Accounts & Plans
        {
          id: "TraditionalIRA&RothIRA",
          label: "Traditional IRA & Roth IRA",
          value: "",
        },
        {
          id: "Traditional401(k)&403(b)",
          label: "Traditional 401(k) & 403(b)",
          value: "",
        },
        {
          id: "Roth401(k)&403(b)",
          label: "Roth 401(k) & 403(b)",
          value: "",
        },

        {
          id: "457Plan",
          label: "457 Plan",
          value: "",
        },
        {
          id: "ThriftSavingsPlan",
          label: "Thrift Savings Plan",
          value: "",
        },
        {
          id: "SEPIRA",
          label: "SEP IRA",
          value: "",
        },
        {
          id: "SIMPLE IRA",
          label: "SIMPLE IRA",
          value: "",
        },
      ],
    },
    {
      id: "PersonalItems",
      category: "Personal Items",
      total: "",
      fields: [
        {
          id: "Jewelry",
          label: "Jewelry",
          value: "",
        },
        {
          id: "Artwork",
          label: "Art work",
          value: "",
        },
        {
          id: "Collectibles",
          label: "Collectibles",
          value: "",
        },
      ],
    },
    {
      id: "BusinessInterest",
      category: "Business Interest",
      total: "",
      fields: [
        {
          id: "Ownership",
          label: "Ownership",
          value: "",
        },
        {
          id: "Partnership",
          label: "Partnership",
          value: "",
        },
        {
          id: "Equity",
          label: "Equity",
          value: "",
        },
      ],
    },
    {
      id: "Vehicles",
      category: "Vehicles",
      total: "",
      fields: [
        {
          id: "Car1",
          label: "Car 1",
          value: "",
        },
        {
          id: "Car2",
          label: "Car 2",
          value: "",
        },
        {
          id: "Motorcycle",
          label: "Motorcycle",
          value: "",
        },
      ],
    },
    {
      id: "OtherAssets",
      category: "Other Assets",
      total: "",
      fields: [
        {
          id: "Asset1",
          label: "Asset 1",
          value: "",
        },
      ],
    },
  ]);

  // State for Liabilities
  const [liabilities, setLiabilities] = useState<FinancialCategory[]>([
    {
      id: "HomeLoan",
      category: "Home Loan",
      total: "",
      fields: [
        {
          id: "PrincipalResidence",
          label: "Principal Residence",
          value: "",
        },
        {
          id: "Cottage",
          label: "Cottage",
          value: "",
        },
        {
          id: "RealEstateAssets",
          label: "Real Estate Assets",
          value: "",
        },
      ],
    },

    {
      id: "Personal&OtherLoans",
      category: "Personal & Other Loans",
      total: "",
      fields: [
        {
          id: "Personal Loan",
          label: "Personal Loan",
          value: "",
        },
        {
          id: "StudentLoan",
          label: "Student Loan",
          value: "",
        },
      ],
    },

    {
      id: "VehicleLoans",
      category: "Vehicle Loans",
      total: "",
      fields: [
        {
          id: "CarLoan",
          label: "Car Loan",
          value: "",
        },
        {
          id: "MotorcycleLoan",
          label: "Motorcycle Loan",
          value: "",
        },
      ],
    },

    {
      id: "Taxliability",
      category: "Tax liability",
      total: "",
      fields: [
        {
          id: "EGCapitalGains",
          label: "EG Capital Gains",
          value: "",
        },
        {
          id: "Anyothertaxliability",
          label: "Any other tax liability",
          value: "",
        },
      ],
    },

    {
      id: "CreditCardDues",
      category: "Credit Card Dues",
      total: "",
      fields: [
        {
          id: "Creditcard1",
          label: "Credit card 1",
          value: "",
        },
        {
          id: "Creditcard2",
          label: "Credit card 2",
          value: "",
        },
        {
          id: "Creditcard3",
          label: "Credit card 3",
          value: "",
        },
      ],
    },

    {
      id: "OtherDebts",
      category: "Other Debts",
      total: "",
      fields: [
        {
          id: "Debt1",
          label: "Debt 1",
          value: "",
        },
      ],
    },
  ]);

  // New item states
  const [newAsset, setNewAsset] = useState({
    label: "",
    category: "Other Assets",
  });

  const [newLiability, setNewLiability] = useState({
    label: "",
    category: "Other Liabilities",
  });

  const [newAssetCategory, setNewAssetCategory] = useState("");
  const [newLiabilityCategory, setNewLiabilityCategory] = useState("");

  // Default categories that cannot be deleted
  const defaultAssetCategories = useMemo(
    () => ["Property", "Savings & Investments"],
    [],
  );
  const defaultLiabilityCategories = useMemo(
    () => ["Mortgages", "Loans", "Credit Cards"],
    [],
  );

  // Generic handler for field value change - FIXED with useCallback
  const handleFieldChange = useCallback(
    (
      setData: React.Dispatch<React.SetStateAction<FinancialCategory[]>>,
      categoryId: string,
      fieldId: string,
      value: string,
    ) => {
      setData((prev) => {
        return prev.map((category) => {
          if (category.id === categoryId) {
            const updatedFields = category.fields.map((field) => {
              if (field.id === fieldId) {
                return { ...field, value };
              }
              return field;
            });

            // Auto-calculate category total
            const categoryTotal = updatedFields.reduce((sum, field) => {
              return sum + (parseFloat(field.value) || 0);
            }, 0);

            return {
              ...category,
              fields: updatedFields,
              total: categoryTotal.toFixed(2),
            };
          }
          return category;
        });
      });
    },
    [],
  );

  // Generic handler for category total change
  const handleCategoryTotalChange = useCallback(
    (
      setData: React.Dispatch<React.SetStateAction<FinancialCategory[]>>,
      categoryId: string,
      value: string,
    ) => {
      setData((prev) => {
        return prev.map((category) => {
          if (category.id === categoryId) {
            return { ...category, total: value };
          }
          return category;
        });
      });
    },
    [],
  );

  // Generic function to add new field to category
  const addFieldToCategory = useCallback(
    (
      setData: React.Dispatch<React.SetStateAction<FinancialCategory[]>>,
      categoryId: string,
      newItem: { label: string; category: string },
      resetItem: () => void,
    ) => {
      if (!newItem.label.trim()) {
        alert("Please enter a field name");
        return;
      }

      const newField: FinancialField = {
        id: `field-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        label: newItem.label,
        value: "",
      };

      setData((prev) => {
        return prev.map((category) => {
          if (category.id === categoryId) {
            return {
              ...category,
              fields: [...category.fields, newField],
            };
          }
          return category;
        });
      });

      resetItem();
    },
    [],
  );

  // Generic function to add new category
  const addNewCategory = useCallback(
    (
      setData: React.Dispatch<React.SetStateAction<FinancialCategory[]>>,
      categoryName: string,
      resetCategoryName: () => void,
    ) => {
      if (!categoryName.trim()) {
        alert("Please enter a category name");
        return;
      }

      const newCategoryItem: FinancialCategory = {
        id: `category-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        category: categoryName,
        total: "",
        fields: [],
      };

      setData((prev) => [...prev, newCategoryItem]);
      resetCategoryName();
    },
    [],
  );

  // Generic function to delete field
  const deleteField = useCallback(
    (
      setData: React.Dispatch<React.SetStateAction<FinancialCategory[]>>,
      categoryId: string,
      fieldId: string,
    ) => {
      setData((prev) => {
        return prev
          .map((category) => {
            if (category.id === categoryId) {
              const updatedFields = category.fields.filter(
                (field) => field.id !== fieldId,
              );

              // Recalculate total after deletion
              const categoryTotal = updatedFields.reduce((sum, field) => {
                return sum + (parseFloat(field.value) || 0);
              }, 0);

              return {
                ...category,
                fields: updatedFields,
                total: categoryTotal.toFixed(2),
              };
            }
            return category;
          })
          .filter((category) => {
            // Remove category if it's not a default category and has no fields
            if (category.fields.length === 0) {
              return (
                defaultAssetCategories.includes(category.category) ||
                defaultLiabilityCategories.includes(category.category)
              );
            }
            return true;
          });
      });
    },
    [defaultAssetCategories, defaultLiabilityCategories],
  );

  // Generic function to delete category
  const deleteCategory = useCallback(
    (
      data: FinancialCategory[],
      setData: React.Dispatch<React.SetStateAction<FinancialCategory[]>>,
      categoryId: string,
      defaultCategories: string[],
    ) => {
      const category = data.find((cat) => cat.id === categoryId);
      if (!category) return;

      if (defaultCategories.includes(category.category)) {
        alert(
          `"${category.category}" is a default category and cannot be deleted`,
        );
        return;
      }

      setData((prev) => prev.filter((cat) => cat.id !== categoryId));
    },
    [],
  );

  // Calculate total for all categories
  const calculateTotal = useCallback((data: FinancialCategory[]) => {
    const total = data.reduce((totalSum, category) => {
      const categoryTotal = parseFloat(category.total) || 0;
      return totalSum + categoryTotal;
    }, 0);

    return total;
  }, []);

  // Calculate category total from fields (for display)
  const calculateCategoryTotalFromFields = useCallback(
    (category: FinancialCategory) => {
      return category.fields.reduce((total, field) => {
        const value = parseFloat(field.value) || 0;
        return total + value;
      }, 0);
    },
    [],
  );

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

  // Financial Field Input Component - FIXED: Proper memoization and stable props
  const FinancialFieldInput = ({
    field,
    categoryId,
    onFieldChange,
    onDelete,
  }: {
    field: FinancialField;
    categoryId: string;
    type: FinancialType;
    onFieldChange: (categoryId: string, fieldId: string, value: string) => void;
    onDelete: (categoryId: string, fieldId: string) => void;
  }) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      onFieldChange(categoryId, field.id, e.target.value);
    };

    const handleDelete = () => {
      onDelete(categoryId, field.id);
    };

    return (
      <div className="flex items-center gap-2">
        <div className="flex-1">
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
            {field.label}
          </label>
          <div className="flex flex-wrap gap-2">
            <input
              type="number"
              value={field.value}
              onChange={handleChange}
              onWheel={(e: React.WheelEvent<HTMLInputElement>) =>
                e.currentTarget.blur()
              }
              className="flex-1 rounded-md p-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:focus:border-blue-400 dark:focus:ring-blue-400"
              placeholder="Enter amount"
            />
            <button
              type="button"
              onClick={handleDelete}
              className="px-4 py-3 bg-red-100 dark:bg-red-900/30 dark:text-red-300 text-red-700 hover:bg-red-200 dark:hover:bg-red-900/50 rounded-md transition-colors"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Financial Category Component
  const FinancialCategorySection = useCallback(
    ({
      title,
      data,
      setData,
      defaultCategories,
      newItem,
      setNewItem,
      newCategoryName,
      setNewCategoryName,
      type,
      totalColor,
    }: {
      title: string;
      data: FinancialCategory[];
      setData: React.Dispatch<React.SetStateAction<FinancialCategory[]>>;
      defaultCategories: string[];
      newItem: { label: string; category: string };
      setNewItem: React.Dispatch<
        React.SetStateAction<{ label: string; category: string }>
      >;
      newCategoryName: string;
      setNewCategoryName: React.Dispatch<React.SetStateAction<string>>;
      type: FinancialType;
      totalColor: string;
    }) => {
      const total = useMemo(() => calculateTotal(data), [data, calculateTotal]);

      return (
        <section className="rounded-md md:p-5 bg-surface-card dark:bg-slate-900 dark:border dark:border-gray-700">
          <div className="flex justify-between md:items-center md:flex-row flex-col mb-6 md:hidden">
            <h2 className="font-bold text-2xl dark:text-white">{title}</h2>
            <div
              className={`text-lg font-semibold ${totalColor} dark:${totalColor === "text-green-800" ? "text-green-800" : "text-red-700"}`}
            >
              Total: ${total}
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-8">
            {data.map((category) => (
              <div
                key={category.id}
                className="p-4 rounded-lg border border-gray-200 dark:border-gray-700 dark:bg-gray-800/50"
              >
                {/* Category Header with Total */}
                <div className="flex justify-between items-center flex-wrap md:mb-5 mb-8">
                  <div className="flex items-center gap-2">
                    <h2 className="font-bold text-lg text-gray-800 dark:text-gray-200">
                      {category.category}
                    </h2>
                    <button
                      type="button"
                      onClick={() =>
                        deleteCategory(
                          data,
                          setData,
                          category.id,
                          defaultCategories,
                        )
                      }
                      className="text-sm text-red-700 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                      title="Delete Category"
                    >
                      ✕
                    </button>
                  </div>

                  {/* Category Total Input Field */}
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Total:
                    </span>
                    <input
                      type="number"
                      value={category.total}
                      onChange={(e) =>
                        handleCategoryTotalChange(
                          setData,
                          category.id,
                          e.target.value,
                        )
                      }
                      onWheel={(e: React.WheelEvent<HTMLInputElement>) =>
                        e.currentTarget.blur()
                      }
                      className="w-32 px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded text-right font-semibold"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                {/* Fields in Category */}
                <div className="md:space-y-5 space-y-8">
                  {category.fields.map((field) => {
                    return (
                      <>
                        {field.id === "TraditionalIRA&RothIRA" && (
                          <h3 className="font-bold pt-5 dark:text-white">
                            U.S. Accounts & Plans
                          </h3>
                        )}
                        <FinancialFieldInput
                          key={field.id}
                          field={field}
                          categoryId={category.id}
                          type={type}
                          onFieldChange={(catId, fieldId, value) =>
                            handleFieldChange(setData, catId, fieldId, value)
                          }
                          onDelete={(catId, fieldId) =>
                            deleteField(setData, catId, fieldId)
                          }
                        />
                      </>
                    );
                  })}
                </div>

                {/* Add New Field to This Category */}
                <div className="md:mt-5 mt-8 pt-3 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex flex-wrap gap-2">
                    <input
                      type="text"
                      value={newItem.label}
                      onChange={(e) =>
                        setNewItem({ ...newItem, label: e.target.value })
                      }
                      onWheel={(e: React.WheelEvent<HTMLInputElement>) =>
                        e.currentTarget.blur()
                      }
                      placeholder={`Add new field to ${category.category}`}
                      className="flex-1 rounded-md p-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        addFieldToCategory(setData, category.id, newItem, () =>
                          setNewItem({
                            label: "",
                            category: "Other " + title,
                          }),
                        );
                      }}
                      className="bg-brand-navy text-text-white hover:bg-brand-navyHover active:scale-95 rounded-button px-6 py-3 transition font-bold"
                    >
                      Add Field
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Add New Category */}
          <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
            <h3 className="font-bold text-lg mb-3 dark:text-white">
              Add New Category
            </h3>
            <div className="flex flex-wrap gap-2">
              <input
                type="text"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                placeholder="Enter category name"
                className="flex-1 rounded-md p-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              />
              <button
                type="button"
                onClick={() => {
                  addNewCategory(setData, newCategoryName, () =>
                    setNewCategoryName(""),
                  );
                }}
                className="bg-brand-navy text-text-white hover:bg-brand-navyHover active:scale-95 rounded-button px-6 py-3 transition font-bold"
              >
                Add Category
              </button>
            </div>
          </div>
        </section>
      );
    },
    [
      calculateTotal,
      calculateCategoryTotalFromFields,
      deleteCategory,
      handleFieldChange,
      deleteField,
      addFieldToCategory,
      addNewCategory,
      handleCategoryTotalChange,
    ],
  );

  return (
    <>
      <PageHero data={data} />
      <div className="w-full mx-auto md:p-5 p-2 shadow-lg mb-10 dark:shadow-gray-800/30 border-[1px] rounded-xl mt-5 border-[#EAECF0] dark:border-darkModeBorderColor">
        {/* Net Worth Summary */}
        <div className="sticky w-full top-24 z-0 grid grid-cols-2 gap-8">
          <div className="flex md:flex-row flex-col w-full justify-between md:items-center p-5 bg-surface-card dark:bg-slate-900 dark:border dark:border-gray-700">
            <h2 className="font-bold text-2xl dark:text-white">Assets</h2>
            <div
              className={`text-lg font-semibold text-green-800 dark:text-green-400`}
            >
              Total: ${numberWithCommas(calculateTotal(assets))}
            </div>
          </div>

          <div className="flex md:flex-row flex-col w-full justify-between md:items-center p-5 bg-surface-card dark:bg-slate-900 dark:border dark:border-gray-700">
            <h2 className="font-bold text-2xl dark:text-white">Liabilities</h2>
            <div
              className={`text-lg font-semibold text-red-700 dark:text-red-400`}
            >
              Total: ${numberWithCommas(calculateTotal(liabilities))}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Assets Section */}
          <FinancialCategorySection
            title="Assets"
            data={assets}
            setData={setAssets}
            defaultCategories={defaultAssetCategories}
            newItem={newAsset}
            setNewItem={setNewAsset}
            newCategoryName={newAssetCategory}
            setNewCategoryName={setNewAssetCategory}
            type="assets"
            totalColor="text-green-800"
          />

          {/* Liabilities Section */}
          <FinancialCategorySection
            title="Liabilities"
            data={liabilities}
            setData={setLiabilities}
            defaultCategories={defaultLiabilityCategories}
            newItem={newLiability}
            setNewItem={setNewLiability}
            newCategoryName={newLiabilityCategory}
            setNewCategoryName={setNewLiabilityCategory}
            type="liabilities"
            totalColor="text-red-700"
          />
        </div>

        {/* Result Card  */}
        <div className="grid md:grid-cols-2 gap-8 mt-10">
          <NetWorthChart
            assets={assets}
            liabilities={liabilities}
            netWorth={calculateNetWorth()}
          />
          <div className="w-full">
            <div className="bg-surface-card dark:bg-slate-900 rounded-lg border-[1px] border-gray-300 dark:border-gray-700 shadow-md p-[1.5rem] font-bold">
              <div className="md:text-[1.25rem] text-[1rem] flex items-center justify-between dark:text-white">
                <p>Assets</p>
                <p>{numberWithCommas(calculateTotal(assets))}</p>
              </div>
              <div className="border-b-[1px] border-b-gray-300 dark:border-b-gray-700 my-[1.5rem]"></div>
              <div className="md:text-[1.25rem] text-[1rem] flex items-center justify-between mb-[1.6rem] dark:text-white">
                <p>Liabilities</p>
                <p>{numberWithCommas(calculateTotal(liabilities))}</p>
              </div>
              <div
                className={`md:text-[1.25rem] text-[1rem] flex items-center justify-between py-[0.6rem] rounded-[10px] ${calculateTotal(liabilities) > calculateTotal(assets) ? "text-red-700 dark:text-red-400" : "text-green-800 dark:text-green-400"}`}
              >
                <p>Net Worth</p>
                <p>{numberWithCommas(calculateNetWorth())}</p>
              </div>
            </div>
          </div>
        </div>

        <p className="text-[20px] dark:text-gray-300">
          "Based on the information provided, your total assets are{" "}
          <strong>{numberWithCommas(calculateTotal(assets))}</strong>, and your
          total liabilities are{" "}
          <strong>{numberWithCommas(calculateTotal(liabilities))}</strong>. This
          gives you a net worth of{" "}
          <strong>{numberWithCommas(calculateNetWorth())}</strong>."
        </p>

        <div className="mt-5">
          <PrintModal title="Net Worth Calculator Report" />
        </div>

        <NWDescription />
      </div>
    </>
  );
}
