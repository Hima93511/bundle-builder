import { createContext, useContext, useReducer, useCallback } from "react";
import { bundleReducer, initialState } from "../reducers/bundleReducer";

const BundleContext = createContext();
const STORAGE_KEY = "bundle-builder-state";

function loadSavedState() {
  if (typeof window === "undefined") return initialState;
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (!saved) return initialState;

  try {
    return JSON.parse(saved);
  } catch (error) {
    return initialState;
  }
}

export function BundleProvider({ children }) {
  const [state, dispatch] = useReducer(bundleReducer, undefined, loadSavedState);

  const saveSystem = useCallback(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    dispatch({ type: "SET_SAVED_AT", payload: new Date().toISOString() });
  }, [state]);

  return (
    <BundleContext.Provider value={{ state, dispatch, saveSystem }}>
      {children}
    </BundleContext.Provider>
  );
}

export function useBundle() {
  return useContext(BundleContext);
}
