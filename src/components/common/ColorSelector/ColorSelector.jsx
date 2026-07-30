export default function ColorSelector({ variants, activeVariant, onSelect }) {
  return (
    <div className="color-selector">
      {variants.map((variant) => (
        <button
          key={variant.id}
          type="button"
          className={`color-chip ${activeVariant === variant.id ? "active" : ""}`}
          onClick={() => onSelect(variant.id)}
        >
          <span
            className="color-swatch"
            style={{ background: variant.swatch || "#d1d5db" }}
          />
          <span>{variant.label}</span>
        </button>
      ))}
    </div>
  );
}
