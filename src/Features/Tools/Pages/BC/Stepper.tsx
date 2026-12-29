import { useAppSelector } from "../../../../redux/hooks";

const NAMES = ["Income", "Housing", "Transport", "Education", "Other", "Loans", "Savings", "Summary"];

/** Where you are in the budget, by name. */
export default function Stepper({ steps }: { steps: number[] }) {
  const activeStep = useAppSelector((state) => state.stepper.activeStep);
  return (
    <div className="c-stepper">
      <p>Step {activeStep + 1} of {steps.length}: <strong>{NAMES[activeStep]}</strong></p>
      <ol>
        {steps.map((step, i) => (
          <li key={step} className={i < activeStep ? "is-done" : i === activeStep ? "is-now" : undefined} aria-current={i === activeStep ? "step" : undefined}>{NAMES[i]}</li>
        ))}
      </ol>
    </div>
  );
}
