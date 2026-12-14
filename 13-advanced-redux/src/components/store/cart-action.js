import { cartActions } from "./cart-slice";
import { uiActions } from "./ui-slice";

//----- Action creator --
export const sendCartData = (cart) => {
    return async (dispatch) => {

        //---- dispatching notificaiton
        dispatch(uiActions.showNotification({
            status: 'pending',
            title: 'Sending...',
            message: 'Sending cart data'
        }));

        try {
            //--- calling api ---
            const response = await fetch('https://react-5ed7b-default-rtdb.asia-southeast1.firebasedatabase.app/cart.json', {
                method: 'PUT',
                body: JSON.stringify(cart)
            });

            if (!response.ok) {
                throw new Error('Sending cart data failed.')
            }

            dispatch(uiActions.showNotification({
                status: 'success',
                title: 'Sucess!',
                message: 'Sent cart data successfully'
            }));

        } catch (error) {
            dispatch(uiActions.showNotification({
                status: 'error',
                title: 'Error!',
                message: 'Sending cart data failed'
            }));
        }
    }
}

export const fetchCartData = () => {
    return async (dispatch) => {
        try {
            const response = await fetch('https://react-5ed7b-default-rtdb.asia-southeast1.firebasedatabase.app/cart.json');
            const data = await response.json();
            if (!response.ok) {
                throw new Error('Error in fetching cart data');
            }

            dispatch(cartActions.replaceCart(data));
        } catch (error) {
            dispatch(uiActions.showNotification({
                status: 'error',
                title: 'Error!',
                message: 'Fetching cart data failed'
            }));

        }

    }
}