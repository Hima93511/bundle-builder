export default function QuantityStepper({ value, onChange, min = 0 }) {
  return (
    <div className="quantity-stepper">
      <button
        type="button"
        className="stepper-button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
      >
        −
      </button>
      <span className="stepper-value">{value}</span>
      <button
        type="button"
        className="stepper-button"
        onClick={() => onChange(value + 1)}
      >
        +
      </button>
    </div>
  );
}
