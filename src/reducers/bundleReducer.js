export const initialState = {
  currentStep: 1,
  activeVariant: {
    "wyze-cam-v4": "white",
    "wyze-cam-pan-v3": "default",
    "wyze-cam-floodlight-v2": "default",
    "wyze-doorbell-wireless": "default",
    "cam-unlimited": "default",
    "earth-protect": "default",
    "wyze-sense-motion-sensor": "default",
    "wyze-sense-hub": "default",
    "wyze-battery-cam-pro": "black",
    "wyze-smart-plug": "default"
  },
  quantities: {
    "wyze-cam-v4": { "white": 1, "black": 0 },
    "wyze-cam-pan-v3": { "default": 1 },
    "wyze-cam-floodlight-v2": { "default": 0 },
    "wyze-doorbell-wireless": { "default": 0 },
    "cam-unlimited": { "default": 1 },
    "earth-protect": { "default": 0 },
    "wyze-sense-motion-sensor": { "default": 2 },
    "wyze-sense-hub": { "default": 1 },
    "wyze-battery-cam-pro": { "black": 1, "white": 0 },
    "wyze-smart-plug": { "default": 0 }
  },
  lastSavedAt: null
};

export function bundleReducer(state, action) {
  switch (action.type) {
    case "SET_STEP":
      return {
        ...state,
        currentStep: action.payload,
      };

    case "SET_ACTIVE_VARIANT":
      return {
        ...state,
        activeVariant: {
          ...state.activeVariant,
          [action.payload.productId]: action.payload.variantId,
        },
      };

    case "SET_QUANTITY": {
      const { productId, variantId, quantity } = action.payload;
      return {
        ...state,
        quantities: {
          ...state.quantities,
          [productId]: {
            ...state.quantities[productId],
            [variantId]: quantity,
          },
        },
      };
    }

    case "SET_SAVED_AT":
      return {
        ...state,
        lastSavedAt: action.payload,
      };

    case "LOAD_STATE":
      return {
        ...state,
        ...action.payload,
      };

    default:
      return state;
  }
}
