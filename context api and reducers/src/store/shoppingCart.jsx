import { createContext, useReducer } from "react";
import { DUMMY_PRODUCTS } from "../dummy-products";
export const CartContext = createContext({
  items: [],
  addToCart: () => {},
  updateCart: () => {},
});

function stateReducer(state, action) {
  if (action.type === "ADD-ITEM") {
    const updatedItems = [...state.items];

    const existingCartItemIndex = updatedItems.findIndex(
      (cartItem) => cartItem.id === action.payload,
    );
    const existingCartItem = updatedItems[existingCartItemIndex];

    if (existingCartItem) {
      const updatedItem = {
        ...existingCartItem,
        quantity: existingCartItem.quantity + 1,
      };
      updatedItems[existingCartItemIndex] = updatedItem;
    } else {
      const product = DUMMY_PRODUCTS.find(
        (product) => product.id === action.payload,
      );
      updatedItems.push({
        id: action.payload,
        name: product.title,
        price: product.price,
        quantity: 1,
      });
    }

    return {
      items: updatedItems,
    };
  } else if (action.type === "UPDATE-ITEM") {
    const updatedItems = [...state.items];
    const updatedItemIndex = updatedItems.findIndex(
      (item) => item.id === action.payload.productId,
    );

    const updatedItem = {
      ...updatedItems[updatedItemIndex],
    };

    updatedItem.quantity += action.payload.amount;

    if (updatedItem.quantity <= 0) {
      updatedItems.splice(updatedItemIndex, 1);
    } else {
      updatedItems[updatedItemIndex] = updatedItem;
    }

    return {
      items: updatedItems,
    };
  }
}
export default function CartContextProvider({ children }) {
  //   const [shoppingCart, setShoppingCart] = useState({
  //     items: [],
  //   });
  const [cartReducer, reducerDispatch] = useReducer(stateReducer, {
    items: [],
  });

  function handleAddItemToCart(id) {
    reducerDispatch({ type: "ADD-ITEM", payload: id });
  }

  function handleUpdateCartItemQuantity(productId, amount) {
    reducerDispatch({
      type: "UPDATE-ITEM",
      payload: {
        productId,
        amount,
      },
    });
  }
  const context = {
    items: cartReducer.items,
    addToCart: handleAddItemToCart,
    updateCart: handleUpdateCartItemQuantity,
  };
  return <CartContext value={context}>{children}</CartContext>;
}
