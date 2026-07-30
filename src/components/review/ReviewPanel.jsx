import { useMemo } from "react";
import { useBundle } from "../../context/BundleContext";
import productsData from "../../data/products.json";
import ReviewItem from "./ReviewItem";
import PriceSummary from "./PriceSummary";

export default function ReviewPanel() {
  const { state, saveSystem } = useBundle();

  const selectedItems = useMemo(() => {
    const groups = productsData.steps.reduce((acc, step) => {
      const items = [];
      step.products.forEach((product) => {
        const productQty = state.quantities[product.id] || {};
        const activeVariantId = state.activeVariant[product.id];
        Object.entries(productQty).forEach(([variantId, qty]) => {
          if (qty > 0) {
            const variant = product.variants.find((v) => v.id === variantId) || { label: "Standard" };
            items.push({
              product,
              variant,
              quantity: qty,
              variantId,
              stepKey: step.key,
              activeVariantId,
            });
          }
        });
      });
      if (items.length > 0) acc[step.key] = items;
      return acc;
    }, {});

    return groups;
  }, [state.quantities, state.activeVariant]);

  const total = useMemo(() => {
    const subtotal = Object.values(selectedItems).flat().reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const original = Object.values(selectedItems).flat().reduce((sum, item) => sum + item.product.compareAt * item.quantity, 0);
    return { subtotal, original, savings: original - subtotal };
  }, [selectedItems]);

  const handleCheckout = () => {
    window.alert("Checkout placeholder — system ready to purchase.");
  };

  const handleSave = () => {
    saveSystem();
    window.alert("System saved for later.");
  };

  return (
    <div className="review-panel">
      <div className="review-header">
        <p className="step-meta">Your security system</p>
        <h2>Order summary</h2>
      </div>

      <div className="review-body">
        {Object.entries(selectedItems).map(([section, items]) => (
          <div key={section} className="review-section">
            <h3 className="section-title">
              {section === "cameras"
                ? "Cameras"
                : section === "sensors"
                ? "Sensors"
                : section === "accessories"
                ? "Accessories"
                : "Plan"}
            </h3>
            {items.map((item) => (
              <ReviewItem key={`${item.product.id}-${item.variantId}`} item={item} />
            ))}
          </div>
        ))}

        <div className="review-fees">
          <div className="fee-row">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="fee-row">
            <span>Financing available</span>
            <span>0% APR</span>
          </div>
        </div>

        <div className="review-note">
          <p>30-day hassle-free returns</p>
          <span>Your system is backed by our satisfaction guarantee.</span>
        </div>

        <PriceSummary total={total} />

        <button type="button" className="checkout-button" onClick={handleCheckout}>
          Checkout
        </button>

        <button type="button" className="save-system" onClick={handleSave}>
          Save my system for later
        </button>
      </div>
    </div>
  );
}
