import { useMemo } from "react";
import { FiShoppingCart } from "react-icons/fi";
import { useBundle } from "../../context/BundleContext";
import QuantityStepper from "../common/QuantityStepper/QuantityStepper";
import ColorSelector from "../common/ColorSelector/ColorSelector";

export default function ProductCard({ product }) {
  const { state, dispatch } = useBundle();
  const activeVariant = state.activeVariant[product.id];
  const quantities = state.quantities[product.id] || {};
  const visibleQuantity = quantities[activeVariant] || 0;

  const productSelected = useMemo(
    () => Object.values(quantities).some((qty) => qty > 0),
    [quantities]
  );

  const handleVariantSelect = (variantId) => {
    dispatch({
      type: "SET_ACTIVE_VARIANT",
      payload: { productId: product.id, variantId },
    });
  };

  const handleQuantityChange = (quantity) => {
    dispatch({
      type: "SET_QUANTITY",
      payload: { productId: product.id, variantId: activeVariant, quantity },
    });
  };

  return (
    <article className={`product-card ${productSelected ? "selected" : ""}`}>
      {product.badge && <span className="product-badge">{product.badge}</span>}
      <div className="product-image">
        <img src={product.image} alt={product.title} />
      </div>
      <div className="product-content">
        <div className="product-title-row">
          <div>
            <h3>{product.title}</h3>
            <p>{product.description}</p>
          </div>
          <FiShoppingCart />
        </div>

        {product.variants?.length > 1 && (
          <ColorSelector
            variants={product.variants}
            activeVariant={activeVariant}
            onSelect={handleVariantSelect}
          />
        )}

        <a href="#" className="learn-more">Learn More</a>

        <div className="product-action-row">
          <QuantityStepper value={visibleQuantity} onChange={handleQuantityChange} />
          <div className="price-block">
            <span className="compare-at">${product.compareAt.toFixed(2)}</span>
            <strong>${product.price.toFixed(2)}</strong>
          </div>
        </div>
      </div>
    </article>
  );
}
