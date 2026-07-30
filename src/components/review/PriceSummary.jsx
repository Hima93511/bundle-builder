export default function PriceSummary({ total }) {
  return (
    <div className="price-summary">
      <div className="price-row">
        <span>Subtotal</span>
        <span>${total.subtotal.toFixed(2)}</span>
      </div>
      <div className="price-row">
        <span>Original price</span>
        <span className="price-original">${total.original.toFixed(2)}</span>
      </div>
      <div className="price-row total-row">
        <span>Total</span>
        <span>${total.subtotal.toFixed(2)}</span>
      </div>
      <div className="savings-note">
        You save ${total.savings.toFixed(2)} today.
      </div>
    </div>
  );
}
