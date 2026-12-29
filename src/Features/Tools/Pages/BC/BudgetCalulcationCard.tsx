import { assets } from "../../../../assets/assets";
import { useAppSelector } from "../../../../redux/hooks";
import { numberWithCommas } from "../../../../utils/numberWithCommas";

export default function BudgetCalulcationCard() {
  const {
    income: { totalMonthlyIncome, totalAnnualIncome },

    housing: { totalAnnualHousingExpenses, totalMonthlyHousingExpenses },

    transport: { totalAnnualTransportExpenses, totalMonthlyTransportExpenses },
    education: {
      totalAnnualEducationalExpenses,
      totalMonthlyEducationalExpenses,
    },
    other: { totalAnnualOtherExpenses, totalMonthlyOtherExpenses },
    loans: { totalAnnualLoansExpenses, totalMonthlyLoansExpenses },
    savings: { totalAnnualSavingsExpenses, totalMonthlySavingsExpenses },

    totalAnnualExpenses,
    totalMonthlyExpenses,
    totalAnnualCashFlow,
    totalMonthlyCashFlow,
  } = useAppSelector((state) => state.budgetCalculator);

  return (
    <div tabIndex={0} role="region" aria-label="Table, scroll sideways to see more" className="overflow-x-auto md:mt-0 mt-10 border-[1px] border-gray-300 rounded-md p-3 bg-surface-card dark:bg-slate-900 shadow-lg dark:border-gray-700">
      <h2 className="font-bold text-3xl mb-10 dark:text-white">Result</h2>
      <table className="w-full text-left text-[18px]">
        <tr className="border-b-[1px] border-b-gray-300 bg-orange-100 dark:bg-orange-900/40 dark:border-b-gray-700">
          <th className="py-5 px-3 dark:text-white">Budget</th>
          <th className="py-5 px-3 dark:text-white">Monthly</th>
          <th className="py-5 px-3 dark:text-white">Yearly</th>
        </tr>
        <tbody>
          <tr className="border-b-[1px] border-b-gray-300 dark:border-b-gray-700">
            <th className="py-5 px-3 dark:text-white">Income</th>
            <td className="py-5 px-3 dark:text-white">
              {numberWithCommas(totalMonthlyIncome)}
            </td>
            <td className="py-5 px-3 dark:text-white">{numberWithCommas(totalAnnualIncome)}</td>
          </tr>
          <tr className="border-b-[1px] border-b-gray-300 dark:border-b-gray-700">
            <th className="py-5 px-3 dark:text-white">Housing Expenses</th>
            <td className="py-5 px-3 dark:text-white">
              {numberWithCommas(totalMonthlyHousingExpenses)}
            </td>
            <td className="py-5 px-3 dark:text-white">
              {numberWithCommas(totalAnnualHousingExpenses)}
            </td>
          </tr>
          <tr className="border-b-[1px] border-b-gray-300 dark:border-b-gray-700">
            <th className="py-5 px-3 dark:text-white">Transport Expenses</th>
            <td className="py-5 px-3 dark:text-white">
              {numberWithCommas(totalMonthlyTransportExpenses)}
            </td>
            <td className="py-5 px-3 dark:text-white">
              {numberWithCommas(totalAnnualTransportExpenses)}
            </td>
          </tr>
          <tr className="border-b-[1px] border-b-gray-300 dark:border-b-gray-700">
            <th className="py-5 px-3 dark:text-white">Educational Expenses</th>
            <td className="py-5 px-3 dark:text-white">
              {numberWithCommas(totalMonthlyEducationalExpenses)}
            </td>
            <td className="py-5 px-3 dark:text-white">
              {numberWithCommas(totalAnnualEducationalExpenses)}
            </td>
          </tr>
          <tr className="border-b-[1px] border-b-gray-300 dark:border-b-gray-700">
            <th className="py-5 px-3 dark:text-white">Other Expenses</th>
            <td className="py-5 px-3 dark:text-white">
              {numberWithCommas(totalMonthlyOtherExpenses)}
            </td>
            <td className="py-5 px-3 dark:text-white">
              {numberWithCommas(totalAnnualOtherExpenses)}
            </td>
          </tr>
          <tr className="border-b-[1px] border-b-gray-300 dark:border-b-gray-700">
            <th className="py-5 px-3 dark:text-white">Loans</th>
            <td className="py-5 px-3 dark:text-white">
              {numberWithCommas(totalMonthlyLoansExpenses)}
            </td>
            <td className="py-5 px-3 dark:text-white">
              {numberWithCommas(totalAnnualLoansExpenses)}
            </td>
          </tr>
          <tr className="border-b-[1px] border-b-gray-300 dark:border-b-gray-700">
            <th className="py-5 px-3 dark:text-white">Savings</th>
            <td className="py-5 px-3 dark:text-white">
              {numberWithCommas(totalMonthlySavingsExpenses)}
            </td>
            <td className="py-5 px-3 dark:text-white">
              {numberWithCommas(totalAnnualSavingsExpenses)}
            </td>
          </tr>
        </tbody>

        <tfoot className="bg-teal-100 shadow-md dark:bg-teal-900/40">
          <tr className="border-b-[1px] border-b-gray-300 dark:border-b-gray-700">
            <th className="py-5 px-3 dark:text-white">Total Income</th>
            <td className="py-5 px-3 dark:text-white">
              {numberWithCommas(totalMonthlyIncome)}
            </td>
            <td className="py-5 px-3 dark:text-white">{numberWithCommas(totalAnnualIncome)}</td>
          </tr>
          <tr className="border-b-[1px] border-b-gray-300 dark:border-b-gray-700">
            <th className="py-5 px-3 dark:text-white">Total Expenses</th>
            <td className="py-5 px-3 dark:text-white">
              {numberWithCommas(totalMonthlyExpenses)}
            </td>
            <td className="py-5 px-3 dark:text-white">
              {numberWithCommas(totalAnnualExpenses)}
            </td>
          </tr>
          <tr
            className={`${totalAnnualIncome < totalAnnualExpenses ? "text-red-700 dark:text-red-400" : "text-green-800 dark:text-green-400"}`}
          >
            <th className="border-b-[1px] border-gray-200 p-4 dark:border-gray-700">
              {totalAnnualIncome > totalAnnualExpenses
                ? "Cashflow Surplus"
                : totalAnnualIncome < totalAnnualExpenses
                  ? "Cashflow Deficit"
                  : "Cashflow"}
            </th>
            <td className="border-b-[1px] border-gray-200 p-4 space-x-1 dark:border-gray-700">
              <span>
                {numberWithCommas(Number(totalMonthlyCashFlow.toFixed(2)))}
              </span>
              {totalMonthlyIncome > totalMonthlyExpenses ? (
                <img className="w-[30px]" src={assets.happyImg} alt="happy" />
              ) : totalMonthlyIncome < totalMonthlyExpenses ? (
                <img className="w-[30px]" src={assets.sadImg} alt="sad" />
              ) : (
                <img className="w-[30px]" src={assets.neutralImg} alt="neutral" />
              )}
            </td>
            <td className="border-b-[1px] border-gray-200 p-4 space-x-1 dark:border-gray-700">
              <span>
                {numberWithCommas(Number(totalAnnualCashFlow.toFixed(2)))}
              </span>
              {totalAnnualIncome > totalAnnualExpenses ? (
                <img className="w-[30px]" src={assets.happyImg} alt="happy" />
              ) : totalAnnualIncome < totalAnnualExpenses ? (
                <img className="w-[30px]" src={assets.sadImg} alt="sad" />
              ) : (
                <img className="w-[30px]" src={assets.neutralImg} alt="neutral" />
              )}
            </td>
          </tr>
        </tfoot>
      </table>
      {totalAnnualIncome > totalAnnualExpenses ? (
        <p className="font-medium mt-[0.5rem] text-[1.2rem] dark:text-white">
          Great job! You have{" "}
          <span className="text-[#06D206] dark:text-green-400">
            {numberWithCommas(Number(totalAnnualCashFlow.toFixed(2)))} annually
          </span>{" "}
          or{" "}
          <span className="text-[#06D206] dark:text-green-400">
            {numberWithCommas(Number(totalMonthlyCashFlow.toFixed(2)))} monthly
          </span>{" "}
          left to save or invest.
        </p>
      ) : totalAnnualIncome < totalAnnualExpenses ? (
        <p className="font-medium mt-[0.5rem] text-[1.2rem] dark:text-white">
          Heads up! Your expenses exceed your income by{" "}
          <span className="text-red-700 dark:text-red-400">
            {numberWithCommas(Number(Math.abs(totalAnnualCashFlow).toFixed(2)))}{" "}
            annually{" "}
          </span>
          or{" "}
          <span className="text-red-700 dark:text-red-400">
            {numberWithCommas(
              Math.abs(Number(totalMonthlyCashFlow.toFixed(2))),
            )}{" "}
            monthly.
          </span>
        </p>
      ) : (
        <p className="font-medium mt-[0.5rem] text-[1.2rem] dark:text-white">
          Your income matches your expenses. Consider saving for unexpected
          costs or future goals.
        </p>
      )}
    </div>
  );
}