export default function BudgetDescription() {
  return (
    <article data-html2canvas-ignore className="mt-10 space-y-8 text-xl">
      <section>
        <h3 className="font-extrabold text-3xl mb-2">
          What is a Budget Calculator?
        </h3>
        <p>
          A budget calculator is a tool used to help individuals or households
          plan their finances by tracking income, expenses, and savings. It
          allows users to allocate funds to different spending categories,
          helping them manage their money more effectively and ensure that
          expenses do not exceed income. It’s useful for setting financial
          goals, reducing unnecessary spending, and saving for future needs.
        </p>
      </section>

      <section className="space-y-3">
        <h3 className="font-extrabold text-3xl">
          Formula to Calculate a Budget
        </h3>
        <p>
          The general formula for a budget is based on balancing income with
          expenses and savings:
        </p>
        <p className="font-semibold">
          Net Income − Expenses = Surplus (Savings) or Deficit (Overspending)
        </p>

        <p>Where:</p>
        <ul className="list-disc list-inside space-y-3">
          <li>
            <span className="font-bold mx-1">Net Income:</span>
            <span>is your total take-home pay after taxes.</span>
          </li>
          <li>
            <span className="font-bold mx-1">Expenses:</span>
            <span>are the total of all fixed and variable costs.</span>
          </li>
          <li>
            <span className="font-bold mx-1">Savings:</span>
            <span>
              represent any money left over after expenses, which can be saved
              or invested.
            </span>
          </li>
        </ul>

        <p>
          A simple budget formula is the{" "}
          <span className="font-semibold">50/30/20 rule:</span>
        </p>
        <ul className="list-disc list-inside space-y-3">
          <li>
            <span className=" font-bold mx-1">50%</span>
            <span>
              of income for <span className=" font-semibold">needs</span> (e.g.,
              rent, utilities, groceries).
            </span>
          </li>
          <li>
            <span className=" font-bold mx-1">30%</span>
            <span>
              for <span className=" font-semibold">wants</span> (e.g.,
              entertainment, dining out).
            </span>
          </li>
          <li>
            <span className=" font-bold mx-1">20%</span>
            <span>
              for <span className=" font-semibold">savings.</span>
            </span>
          </li>
        </ul>
      </section>

      <section>
        <h3 className="font-extrabold text-3xl mb-3">
          Budget Calculation Example
        </h3>
        <ul className="list-decimal list-inside space-y-3">
          <li>
            <span className="font-bold">Income: </span>
            <span>80,000 (Green)</span>
          <ul className="space-y-3 mt-3">
            <li> - Primary Salary: 60,000</li>
            <li> - Secondary & Freelance: 20,000</li>
          </ul>
          </li>

          <li>
            <span className=" font-bold">House Savings: </span>
            <span> 22,500 (Blue)</span>
          <ul className="space-y-3 mt-3">
            <li> - Rent: 18,000</li>
            <li> - Utilities & Internet: 4,500</li>
          </ul>
          </li>

          <li>
            <span className=" font-bold">Transport Expenses: </span>
            <span>5,500 (Orange)</span>
          <ul className="space-y-3 mt-3">
            <li> - Fuel & Public Transport: 5,500</li>
          </ul>
          </li>

          <li>
            <span className=" font-bold">Educational Expenses: </span>
            <span> 11,500 (Blue)</span>
          <ul className="space-y-3 mt-3">
            <li> - Tuition & Supplies: 11,500</li>
          </ul>
          </li>

          <li>
            <span className=" font-bold">Other Expenses: </span>
            <span>15,000 (Orange)</span>
          <ul className="space-y-3 mt-3">
            <li> - Groceries, Entertainment, Misc: 15,000</li>
          </ul>
          </li>

          <li>
            <span className=" font-bold">Loans: </span>
            <span>16,000 (Red)</span>
          <ul className="space-y-3 mt-3">
            <li> - Home & Personal Loan EMIs: 16,000</li>
          </ul>
          </li>

          <li>
            <span className=" font-bold">Savings: </span>
            <span>8,000 (Purple)</span>
          <ul className="space-y-3 mt-3">
            <li> - Emergency & Retirement Funds: 8,000</li>
          </ul>
          </li>

          <li>
            <span className=" font-bold">Cashflow Surplus: </span>
            <span>1,500 (Teal)</span>
          <ul className="space-y-3 mt-3">
            <li>- Total Expenses: 78,500</li>
            <li> - Surplus: 1,500</li>
          </ul>
          </li>
        </ul>
        <p className="mt-3">
          <span className="font-semibold">Surplus:</span> After covering
          expenses, loans, and savings, there's 1,500 left.
        </p>
      </section>
    </article>
  );
}
