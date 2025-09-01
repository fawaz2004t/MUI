import { createContext, useReducer, useContext } from "react";
import type { ReactNode } from "react";   // 👈 type-only import
import type { CartItem, Product } from "../types";

interface CartState {
  items: CartItem[];
}

interface CartContextProps extends CartState {
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  increaseQuantity: (id: number) => void;
  decreaseQuantity: (id: number) => void;
}

const CartContext = createContext<CartContextProps | undefined>(undefined);


const initialState: CartState = { items: [] };


function cartReducer(state: CartState, action: any): CartState {
switch (action.type) {
case "ADD": {
const existing = state.items.find(item => item.id === action.payload.id)
if (existing) {
return {
items: state.items.map(item =>
item.id === action.payload.id
? { ...item, quantity: item.quantity + 1 }
: item
)
};
}
return { items: [...state.items, { ...action.payload, quantity: 1 }] };
}
case "REMOVE":
return { items: state.items.filter(item => item.id !== action.payload) };
case "INCREASE":
return {
items: state.items.map(item =>
item.id === action.payload ? { ...item, quantity: item.quantity + 1 } : item
)
};
case "DECREASE":
return {
items: state.items
.map(item =>
item.id === action.payload ? { ...item, quantity: item.quantity - 1 } : item
)
.filter(item => item.quantity > 0)
};
default:
return state;
}
}


export const CartProvider = ({ children }: { children: ReactNode }) => {
const [state, dispatch] = useReducer(cartReducer, initialState);


const addToCart = (product: Product) => dispatch({ type: "ADD", payload: product });
const removeFromCart = (id: number) => dispatch({ type: "REMOVE", payload: id });
const increaseQuantity = (id: number) => dispatch({ type: "INCREASE", payload: id });
const decreaseQuantity = (id: number) => dispatch({ type: "DECREASE", payload: id });


return (
<CartContext.Provider value={{ ...state, addToCart, removeFromCart, increaseQuantity, decreaseQuantity }}>
{children}
</CartContext.Provider>
);
};


export const useCart = () => {
const context = useContext(CartContext);
if (!context) throw new Error("useCart must be used within a CartProvider");
return context;
};
