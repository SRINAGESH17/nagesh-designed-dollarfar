import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import BudgetPieChart from "./BudgetPieChart";
import BudgetCalulcationCard from "../BudgetCalulcationCard";
import Stepper from "../Stepper";
import { assets } from "../../../../../assets/assets";
import { useAppDispatch } from "../../../../../redux/hooks";
import { previousStep } from "../../../../../redux/features/stepperSlice/stepperSclie";
import PageHero from "../../../../../components/UI/PageHero";
import { PrintModal } from "../../../../../components/UI/PrintModal";
const data = {
  title: "Budget calculator/cash flow calculator",
  description:
    "This calculator aids in managing personal finances by tracking income and expenses. It helps you allocate your funds wisely and ensure you’re living within your means while saving for future goals.",
  image: assets.budget,
};

export default function BCSummary() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const handleBack = () => {
    dispatch(previousStep());
    navigate(-1);
  };
  useEffect(() => {
    window.scrollTo({ top: 200, behavior: "smooth" });
  }, []);

  return (
    <div>
      <PageHero data={data} />
      <section className="md:mx-[5rem] mx-[1rem] md:my-5 my-2">
        <Stepper steps={[1, 2, 3, 4, 5, 6, 7, 8]} />
        <div>
          <h3 className="text-2xl font-bold my-5">Budget Overview</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <BudgetPieChart />
            <BudgetCalulcationCard />
          </div>
        </div>
        <div className="flex items-center gap-5 mt-5">
          <button
          onClick={handleBack}
           className="bg-brand-navy text-text-white hover:bg-brand-navyHover active:scale-95 rounded-button px-6 py-3 transition font-bold w-full"
        >
          Back
        </button>
        <PrintModal title="Budget Calculator Report"/>
        </div>
      </section>
    </div>
  );
}
