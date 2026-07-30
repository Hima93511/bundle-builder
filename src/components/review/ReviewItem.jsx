import QuantityStepper from "../common/QuantityStepper/QuantityStepper";
import { useBundle } from "../../context/BundleContext";

export default function ReviewItem({ item }) {
  const { dispatch } = useBundle();

  const handleQuantity = (qty) => {
    dispatch({
      type: "SET_QUANTITY",
      payload: { productId: item.product.id, variantId: item.variantId, quantity: qty },
    });
  };

  return (
    <div className="review-item">
      <div className="review-thumbnail">
        <img src={item.product.image} alt={item.product.title} />
      </div>
      <div className="review-details">
        <p className="review-title">{item.product.title}</p>
        <p className="review-variant">{item.variant.label}</p>
        <div className="review-line">
          <span>${(item.product.price * item.quantity).toFixed(2)}</span>
          <QuantityStepper value={item.quantity} onChange={handleQuantity} min={0} />
        </div>
      </div>
    </div>
  );
}
