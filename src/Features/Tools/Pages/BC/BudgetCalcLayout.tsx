import { Outlet } from "react-router-dom";
import Stepper from "./Stepper";
import BudgetCalulcationCard from "./BudgetCalulcationCard";

export default function BudgetCalcLayout() {
  return (
    <section>
      <Stepper steps={[1, 2, 3, 4, 5, 6, 7, 8]} />
      <div className="md:grid md:grid-cols-2 gap-8">
        <div className="border-[1px] border-gray-300 rounded-md p-3 dark:bg-slate-900 shadow-lg">
          <Outlet />
        </div>
        <BudgetCalulcationCard />
      </div>
    </section>
  );
}
