import { Icon } from "@iconify/react/dist/iconify.js";

export default function COLDescription() {
  return (
    <article className="no-print text-xl">
      <section>
        <h2 className="font-semibold text-3xl dark:text-darkModeHeadingTextColor">
          What is Cost of Living?
        </h2>
        <p className="text-[#696969] mt-[0.5rem]  ">
          A cost of living calculator is a tool that helps individuals or
          families assess the financial implications of living in different
          locations. It provides an estimate of how much money is needed to
          maintain a certain standard of living in various cities or regions by
          comparing expenses related to housing, transportation, food,
          healthcare, and other necessities. This tool is especially useful for
          those considering relocation, planning a budget, or evaluating job
          offers in different areas.
        </p>
      </section>

      <section className="mt-[3rem]">
        <h2 className="font-semibold text-3xl dark:text-darkModeHeadingTextColor">
          How to Calculate Cost of Living?
        </h2>
        <p className="text-[#696969] mt-[0.5rem]  ">
          The general formula for estimating the cost of living involves
          comparing the expenses in one location to another. The formula can be
          simplified as follows:
        </p>
        <p className="font-semibold mt-[0.5rem]   dark:text-darkModeNormalTextColor">
          Cost of Living Index ={" "}
          {`{(Total Expenses in City B - Total Expenses in City A)/Total Expenses in City A}`}{" "}
          × 100
        </p>
        <p className="text-[#696969] mt-[0.5rem]  ">
          Where: <br />
          Total Expenses include housing, transportation, food, healthcare, and
          other essential costs. <br />
          The result indicates how much more (or less) expensive one location is
          compared to another.
        </p>
      </section>

      <section className="mt-[3rem]">
        <h2 className="font-semibold text-3xl dark:text-darkModeHeadingTextColor">
          Cost of Living Calculation Example
        </h2>
        <div className="grid md:grid-cols-2 gap-3">
          <div className="mt-[1.5rem] border-[1px] border-gray-200 dark:border-gray-600 p-3 rounded-lg">
            <p className="flex items-center gap-1 font-semibold   dark:text-darkModeNormalTextColor mb-2">
              {" "}
              <Icon icon="guidance:left-arrow" width="24" height="24" />{" "}
              Location A: Mumbai (Example):
            </p>
            <div className="text-[#696969]   space-y-1">
              <p>Total Monthly Income: 100,000 </p>
              <p>Housing Costs: 30,000 </p>
              <p>Transportation Costs: 8,000 </p>
              <p>Food Costs: 12,000 </p>
              <p>Healthcare Costs: 5,000 </p>
              <p>Utilities: 4,000 </p>
              <p>Miscellaneous: 10,000 </p>
              <p className="font-semibold text-black dark:text-darkModeNormalTextColor">
                Total Expenses: 69,000
              </p>
            </div>
          </div>
          <div className="mt-[1.5rem] border-[1px] border-gray-200 dark:border-gray-600 p-3 rounded-lg  ">
            <p className="flex items-center gap-1 font-semibold dark:text-darkModeNormalTextColor mb-2">
              {" "}
              <Icon icon="guidance:left-arrow" width="24" height="24" />{" "}
              Location B: Bangalore (Example):
            </p>
            <div className="text-[#696969] space-y-2">
              <p> Total Monthly Income: 90,000 </p>
              <p> Housing Costs: 25,000 </p>
              <p> Transportation Costs: 6,000 </p>
              <p> Food Costs: 10,000 </p>
              <p> Healthcare Costs: 4,000 </p>
              <p> Utilities: 3,500 (Blue) </p>
              <p> Miscellaneous: 8,000 </p>
              <p className="font-semibold text-black dark:text-darkModeNormalTextColor">
                Total Expenses: 56,500
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-[1.5rem]  ">
        <p className="flex items-center gap-1 font-semibold dark:text-darkModeNormalTextColor">
          {" "}
          <Icon icon="guidance:left-arrow" width="24" height="24" /> Cost of
          Living Comparison:
        </p>
        <p className="text-[#696969] dark:text-darkModeNormalTextColor">
          Cost of Living Index: <br />
          {`{(56,500-69,000)/69000}`}×100=18.12% <br />
          Living in Bangalore is approximately 18.12% cheaper than living in
          Mumbai.
        </p>
      </div>
    </article>
  );
}
