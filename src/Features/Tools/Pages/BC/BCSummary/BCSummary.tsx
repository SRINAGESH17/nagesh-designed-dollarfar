import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import BudgetCalulcationCard from "../BudgetCalulcationCard";
import Stepper from "../Stepper";
import { assets } from "../../../../../assets/assets";
import { useAppDispatch } from "../../../../../redux/hooks";
import { previousStep } from "../../../../../redux/features/stepperSlice/stepperSclie";
import PageHero from "../../../../../components/UI/PageHero";
import { PrintModal } from "../../../../../components/UI/PrintModal";
const data = {
  title: "Your budget",
  description:
    "Here is what comes in, what goes out and what is left.",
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
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div>
      <PageHero data={data} />
      <div className="c-under"><Stepper steps={[1, 2, 3, 4, 5, 6, 7, 8]} /></div>
      <section className="c-calc is-one" aria-label="Your result">
        <div className="c-result">
          <BudgetCalulcationCard />
          <div className="c-tools">
            <button type="button" className="s-btn s-btn-line" onClick={handleBack}>Back</button>
            <PrintModal title="Budget Calculator Report" />
          </div>
        </div>
      </section>
    </div>
  );
}
