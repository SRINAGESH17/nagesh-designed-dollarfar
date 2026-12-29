import { Outlet } from "react-router-dom";
import { Calc } from "../../../../site/calc";
import Stepper from "./Stepper";
import BudgetCalulcationCard from "./BudgetCalulcationCard";

export default function BudgetCalcLayout() {
  return (
    <>
      <div className="c-under"><Stepper steps={[1, 2, 3, 4, 5, 6, 7, 8]} /></div>
      <Calc form={<div className="c-old"><Outlet /></div>} result={<BudgetCalulcationCard />} />
    </>
  );
}
