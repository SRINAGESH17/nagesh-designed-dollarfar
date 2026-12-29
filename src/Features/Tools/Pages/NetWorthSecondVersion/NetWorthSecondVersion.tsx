import { Fragment, useState, useCallback, useMemo, useEffect } from "react";
import NWDescription from "./NWDescription";
import { assets } from "../../../../assets/assets";
import PageHero from "../../../../components/UI/PageHero";
import { X } from "lucide-react";
import { PrintModal } from "../../../../components/UI/PrintModal";
import useTitle from "../../../../hooks/useTitle";
import { Bars, Calc, dollars, Fold, TalkLink, Verdict } from "../../../../site/calc";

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

  // One box, with its own remove button
  const FinancialFieldInput = ({
    field,
    categoryId,
    onFieldChange,
    onDelete,
  }: {
    field: FinancialField;
    categoryId: string;
    onFieldChange: (categoryId: string, fieldId: string, value: string) => void;
    onDelete: (categoryId: string, fieldId: string) => void;
  }) => {
    const id = `${categoryId}-${field.id}`.replace(/\s/g, "");
    return (
      <div className="c-field">
        <div className="c-label">
          <label htmlFor={id}>{field.label}</label>
          <button type="button" aria-label={`Remove ${field.label}`} onClick={() => onDelete(categoryId, field.id)}><X size={18} aria-hidden="true" /></button>
        </div>
        <div className="c-box">
          <span aria-hidden="true">$</span>
          <input id={id} type="number" inputMode="decimal" value={field.value} placeholder="0" onChange={(e) => onFieldChange(categoryId, field.id, e.target.value)} onWheel={(e) => e.currentTarget.blur()} />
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
    }) => {
      const total = useMemo(() => calculateTotal(data), [data, calculateTotal]);

      return (
        <div className="c-side">
          <h2>{title} <span>{dollars(total)}</span></h2>
          {data.map((category, n) => (
            <Fold key={category.id} open={n === 0} title={category.category} side={parseFloat(category.total) ? dollars(parseFloat(category.total)) : undefined}>
              <div className="c-fields">
                {category.fields.map((field) => (
                  <Fragment key={field.id}>
                    {field.id === "TraditionalIRA&RothIRA" && <h3>U.S. accounts and plans</h3>}
                    <FinancialFieldInput
                      field={field}
                      categoryId={category.id}
                      onFieldChange={(catId, fieldId, value) => handleFieldChange(setData, catId, fieldId, value)}
                      onDelete={(catId, fieldId) => deleteField(setData, catId, fieldId)}
                    />
                  </Fragment>
                ))}
              </div>
              <div className="c-total">
                <label htmlFor={`total-${category.id}`}>Total. Type here if you only know the total.</label>
                <div className="c-box"><span aria-hidden="true">$</span>
                  <input id={`total-${category.id}`} type="number" inputMode="decimal" placeholder="0" value={category.total} onChange={(e) => handleCategoryTotalChange(setData, category.id, e.target.value)} onWheel={(e) => e.currentTarget.blur()} />
                </div>
              </div>
              <div className="c-add">
                <input type="text" aria-label={`Name of something else in ${category.category}`} placeholder="Something else" value={newItem.label} onChange={(e) => setNewItem({ ...newItem, label: e.target.value })} />
                <button type="button" onClick={() => addFieldToCategory(setData, category.id, newItem, () => setNewItem({ label: "", category: "Other " + title }))}>Add</button>
                {!defaultCategories.includes(category.category) && <button type="button" className="is-plain" onClick={() => deleteCategory(data, setData, category.id, defaultCategories)}>Remove group</button>}
              </div>
            </Fold>
          ))}
          <div className="c-add">
            <input type="text" aria-label={`Name of a new group in ${title}`} placeholder="New group" value={newCategoryName} onChange={(e) => setNewCategoryName(e.target.value)} />
            <button type="button" onClick={() => addNewCategory(setData, newCategoryName, () => setNewCategoryName(""))}>Add group</button>
          </div>
        </div>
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

  const own = calculateTotal(assets);
  const owe = calculateTotal(liabilities);
  const worth = calculateNetWorth();
  const group = (list: FinancialCategory[]) => list.filter((c) => parseFloat(c.total)).map((c) => ({ label: c.category, value: parseFloat(c.total) }));

  return (
    <>
      <PageHero data={data} />
      <Calc
        form={
          <>
            <FinancialCategorySection title="What you own" data={assets} setData={setAssets} defaultCategories={defaultAssetCategories} newItem={newAsset} setNewItem={setNewAsset} newCategoryName={newAssetCategory} setNewCategoryName={setNewAssetCategory} />
            <FinancialCategorySection title="What you owe" data={liabilities} setData={setLiabilities} defaultCategories={defaultLiabilityCategories} newItem={newLiability} setNewItem={setNewLiability} newCategoryName={newLiabilityCategory} setNewCategoryName={setNewLiabilityCategory} />
          </>
        }
        result={
          own || owe ? (
            <>
              <Verdict good={worth === 0 ? undefined : worth > 0} title={<>Your net worth is <strong>{dollars(worth)}</strong></>}>
                {worth >= 0 ? "That is what would be left if you sold everything you listed and paid off every debt." : "You owe more than you own right now. Knowing the number is the first step to changing it."}
              </Verdict>
              <Bars items={[{ label: "What you own", value: own, tone: "is-sea" }, { label: "What you owe", value: owe, tone: "is-sun" }]} />
              {group(assets).length > 1 && <><h3 className="c-h3">Where it is</h3><Bars items={group(assets).map((g) => ({ ...g, tone: "is-sea" }))} /></>}
              {group(liabilities).length > 1 && <><h3 className="c-h3">Where you owe it</h3><Bars items={group(liabilities).map((g) => ({ ...g, tone: "is-sun" }))} /></>}
              <TalkLink />
              <div className="c-tools"><PrintModal title="Net Worth Calculator Report" /></div>
            </>
          ) : (
            <Verdict title="Your net worth appears here">It updates as you type. Rough figures are fine, and you can skip anything you don’t have.</Verdict>
          )
        }
      />
      <div className="c-under"><Fold title="How net worth works" className="c-read"><NWDescription /></Fold></div>
    </>
  );
}
