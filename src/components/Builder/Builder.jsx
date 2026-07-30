import { useMemo } from "react";
import { useBundle } from "../../context/BundleContext";
import productsData from "../../data/products.json";
import BuilderStep from "./BuilderStep";

export default function Builder() {
  const { state, dispatch } = useBundle();
  const steps = productsData.steps;

  const selectedCounts = useMemo(() => {
    return steps.reduce((acc, step) => {
      const count = step.products.reduce((stepCount, product) => {
        const productQty = state.quantities[product.id] || {};
        const hasAnySelected = Object.values(productQty).some((q) => q > 0);
        return stepCount + (hasAnySelected ? 1 : 0);
      }, 0);
      acc[step.id] = count;
      return acc;
    }, {});
  }, [steps, state.quantities]);

  return (
    <div className="builder-shell">
      {steps.map((step, index) => (
        <BuilderStep
          key={step.id}
          step={step}
          isOpen={state.currentStep === step.id}
          selectedCount={selectedCounts[step.id]}
          onToggle={() => dispatch({ type: "SET_STEP", payload: step.id })}
          onNext={() => dispatch({ type: "SET_STEP", payload: Math.min(step.id + 1, steps.length) })}
          nextTitle={steps[index + 1]?.title}
        />
      ))}
    </div>
  );
}
