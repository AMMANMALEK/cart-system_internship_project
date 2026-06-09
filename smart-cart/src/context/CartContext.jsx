import { createContext, useContext, useReducer, useEffect } from "react";

const CartContext = createContext();

const MAX_QTY = 10;

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.find((item) => item.id === action.product.id);
      if (existing) {
        return state.map((item) =>
          item.id === action.product.id
            ? { ...item, quantity: Math.min(item.quantity + 1, MAX_QTY) }
            : item
        );
      }
      return [...state, { ...action.product, quantity: 1 }];
    }
    case "INCREASE": {
      return state.map((item) =>
        item.id === action.id
          ? { ...item, quantity: Math.min(item.quantity + 1, MAX_QTY) }
          : item
      );
    }
    case "DECREASE": {
      return state
        .map((item) =>
          item.id === action.id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity >= 1);
    }
    case "REMOVE":
      return state.filter((item) => item.id !== action.id);
    case "LOAD":
      return action.items;
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const stored = localStorage.getItem("cart");
  const initial = stored ? JSON.parse(stored) : [];

  const [cart, dispatch] = useReducer(cartReducer, initial);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addItem = (product) => dispatch({ type: "ADD_ITEM", product });
  const increase = (id) => dispatch({ type: "INCREASE", id });
  const decrease = (id) => dispatch({ type: "DECREASE", id });
  const removeItem = (id) => dispatch({ type: "REMOVE", id });

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addItem, increase, decrease, removeItem, totalItems }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
