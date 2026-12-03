
import { createContext, useReducer, useState } from "react";
import { DUMMY_PRODUCTS } from "../dummy-products";

// reducer function
// better to be written outside component because we don't need to load this fn. every time whe component rendered.
const cartReducer = (state, action) => {
    // this state is the latest  and retun a new state
    if (action.type === 'ADD_ITEM') {
        const updatedItems = [...state.items];
        const id = action.payload;

        const existingCartItemIndex = updatedItems.findIndex(
            (cartItem) => cartItem.id === id
        );
        const existingCartItem = updatedItems[existingCartItemIndex];

        if (existingCartItem) {
            const updatedItem = {
                ...existingCartItem,
                quantity: existingCartItem.quantity + 1,
            };
            updatedItems[existingCartItemIndex] = updatedItem;
        } else {
            const product = DUMMY_PRODUCTS.find((product) => product.id === id);
            updatedItems.push({
                id: id,
                name: product.title,
                price: product.price,
                quantity: 1,
            });
        }

        return {
            ...state, // not necessary  because only one property items is there.
            items: updatedItems,
        };
    }

    if (action.type === 'UPDATE_ITEM') {
        const updatedItems = [...state.items];
        const updatedItemIndex = updatedItems.findIndex(
            (item) => item.id === action.payload.productId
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

export const CartContext = createContext({
    items: [],
    addItemToCart: () => { },
    updateCartItem: () => { }
});

export const CartContextProvider = function ({ children }) {

    // Replacing state with useReducer (to manage complex state). It accept a reducer fn and a default state 
    const [shoppingCartState, cartDispacher] = useReducer(cartReducer, { items: [] });
    const [shoppingCart, setShoppingCart] = useState({
        items: [],
    });

    function handleAddItemToCart(id) {
        // dispatcher function called with action we can give any type as action argument
        cartDispacher({
            type: 'ADD_ITEM',
            payload: id
        })
        /*  setShoppingCart((prevShoppingCart) => {
             const updatedItems = [...prevShoppingCart.items];
 
             const existingCartItemIndex = updatedItems.findIndex(
                 (cartItem) => cartItem.id === id
             );
             const existingCartItem = updatedItems[existingCartItemIndex];
 
             if (existingCartItem) {
                 const updatedItem = {
                     ...existingCartItem,
                     quantity: existingCartItem.quantity + 1,
                 };
                 updatedItems[existingCartItemIndex] = updatedItem;
             } else {
                 const product = DUMMY_PRODUCTS.find((product) => product.id === id);
                 updatedItems.push({
                     id: id,
                     name: product.title,
                     price: product.price,
                     quantity: 1,
                 });
             }
 
             return {
                 items: updatedItems,
             };
         }); */
    }

    function handleUpdateCartItemQuantity(productId, amount) {
        cartDispacher({
            type: 'UPDATE_ITEM',
            payload: {
                productId,
                amount
            }
        });
        /* setShoppingCart((prevShoppingCart) => {
            const updatedItems = [...prevShoppingCart.items];
            const updatedItemIndex = updatedItems.findIndex(
                (item) => item.id === productId
            );

            const updatedItem = {
                ...updatedItems[updatedItemIndex],
            };

            updatedItem.quantity += amount;

            if (updatedItem.quantity <= 0) {
                updatedItems.splice(updatedItemIndex, 1);
            } else {
                updatedItems[updatedItemIndex] = updatedItem;
            }

            return {
                items: updatedItems,
            };
        }); */
    }
    const ctxValue = {
        items: shoppingCartState.items,
        addItemToCart: handleAddItemToCart,
        updateCartItem: handleUpdateCartItemQuantity
    }
    return (
        <CartContext.Provider value={ctxValue}>
            {children}
        </CartContext.Provider>
    )
}