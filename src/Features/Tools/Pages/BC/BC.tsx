import BudgetCalcLayout from "./BudgetCalcLayout";
import BudgetDescription from "./BudgetDescription";
import "./BCDarkmodeStyle.css";
import { ConfigProvider, theme as antdTheme } from "antd";
import { assets } from "../../../../assets/assets";
import useTitle from "../../../../hooks/useTitle";
import PageHero from "../../../../components/UI/PageHero";

const data = {
  title: "Budget Planner",
  description:
    "Add up what comes in and what goes out, one step at a time, to see what is left.",
  image: assets.budget,
};

export default function BC() {
  useTitle("Dollarfar | Budget Calculator");

  const isDarkMode = document.documentElement.classList.contains("dark");

  return (
    <ConfigProvider
      theme={{
        algorithm: isDarkMode
          ? antdTheme.darkAlgorithm
          : antdTheme.defaultAlgorithm,
      }}
    >
      <>
        <PageHero data={data} />
        <div className="mb-[5rem] md:px-10 px-3">
          <section
            id="NWReport"
            className="border-[1px] border-[#EAECF0] rounded-[10px] mt-5 md:p-5"
          >
            <BudgetCalcLayout />
          </section>

          <BudgetDescription />
        </div>
      </>
    </ConfigProvider>
  );
}
