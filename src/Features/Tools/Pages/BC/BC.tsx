import BudgetCalcLayout from "./BudgetCalcLayout";
import BudgetDescription from "./BudgetDescription";
import "./BCDarkmodeStyle.css";
import { ConfigProvider, theme as antdTheme } from "antd";
import { assets } from "../../../../assets/assets";
import useTitle from "../../../../hooks/useTitle";
import { Fold } from "../../../../site/calc";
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
        <BudgetCalcLayout />
        <div className="c-under"><Fold title="How budgeting works" className="c-read"><BudgetDescription /></Fold></div>
      </>
    </ConfigProvider>
  );
}
