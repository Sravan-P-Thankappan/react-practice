// import { createStore } from 'redux';
import { createSlice, configureStore } from '@reduxjs/toolkit';


/* 
redux tool kit is a tool for using redux in react by providing in built meathods.
We don't need to install redux package sepratley , which is available in redux by
default.
we need react-redux package to provide store globally.

state = {counter:0}
in redux we shouldn't mutate the states like state.counter+=1, instead do stat.counter = state.counter+1;

but in redux we can mutate the state like state.counter+=1; this will be managed in the package
by the library itself.

*/

const initialCounterState = { counter: 0, showCounter: true };
const initialAuthStatae = { isAuthenticated: false };
const counterSlice = createSlice({
    name: 'counter',
    initialState: initialCounterState,
    reducers: {
        increment(state) {
            state.counter += 1;
        },
        decrement(state) {
            state.counter -= 1;
        },
        increase(state, action) {
            state.counter += action.payload;
        },
        toggleCounter(state) {
            state.showCounter = !state.showCounter;
        }
    }
});

const authSlice = createSlice({
    name: 'authentication',
    initialState: initialAuthStatae,
    reducers: {
        login(state) {
            state.isAuthenticated = true;
        },
        logout(state) {
            state.isAuthenticated = false;
        }
    }
})

const sotre = configureStore({
    // reducer: counterSlice.reducer  // for single reducer (slice) we can use like this
    reducer: {
        counter: counterSlice.reducer, // key name can be any meaningfull name.
        auth: authSlice.reducer
    }
});

export default sotre;

export const counterActions = counterSlice.actions;
export const authActions = authSlice.actions;





// ----------- basic redux store with the redux only -----------

/* const counterReducer = (state = initialState, action) => {
    if (action.type == 'inc') {
        return {
            ...state,
            counter: state.counter + 1
        }
    }
    if (action.type == 'dec') {
        return {
            ...state,
            counter: state.counter - 1
        }
    }
    if (action.type == 'increase') {
        return {
            ...state,
            counter: state.counter + action.amount
        }
    }

    if (action.type == 'toggle') {
        return {
            ...state,
            showCounter: !state.showCounter
        }
    }

    return state;


const store = configureStore(counterReducer);

export default store;

} */