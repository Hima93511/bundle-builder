import {
  FiChevronDown,
  FiChevronUp,
  FiCamera,
  FiShield,
  FiPackage,
  FiRadio,
} from "react-icons/fi";
import ProductCard from "./ProductCard";

const stepIcons = {
  1: FiCamera,
  2: FiPackage,
  3: FiRadio,
  4: FiShield,
};

export default function BuilderStep({ step, isOpen, selectedCount, onToggle, onNext, nextTitle }) {
  const Icon = stepIcons[step.id] || FiPackage;

  return (
    <section className={`builder-step ${isOpen ? "open" : "collapsed"}`}>
      <button type="button" className="step-header" onClick={onToggle}>
        <div className="step-title-block">
          <span className="step-icon">
            <Icon />
          </span>
          <div>
            <p className="step-meta">STEP {step.id} OF 4</p>
            <h2>{step.title}</h2>
          </div>
        </div>

        <div className="step-state">
          <span>{selectedCount} selected</span>
          {isOpen ? <FiChevronUp /> : <FiChevronDown />}
        </div>
      </button>

      {isOpen && (
        <div className="step-body">
          <div className="product-grid">
            {step.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <button type="button" className="next-button" onClick={onNext}>
            {nextTitle ? `Next: ${nextTitle}` : "Review"}
          </button>
        </div>
      )}
    </section>
  );
}
