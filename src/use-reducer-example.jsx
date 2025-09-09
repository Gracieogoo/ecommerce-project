// useContext
// useReducer

import { useContext, createContext, useReducer } from "react";

const initialState = {
    name: 'Ada',
    email: 'ada"gmail.com',
    cart: [],
    creditCardInfo: {
        card_no: '1234567890',
        card_type: 'Mastercard'
    }
}

const UserContext = createContext(initialState)

const stateActions = (state, action) => {

    switch (action.type) {
        case 'ADD_TO_CART':
            return { ...state, cart: [...state.cart, action.payload] }
    
        case "CHANGE_USER_NAME":
            return { ...state, name: action.payload }

        default:
            return state;
    }
}

export const UserDataProvider = ({ children }) => {
    const [state, dispatch] = useReducer(stateActions, initialState);

    return (
        <UserContext.Provider value={{ dispatch, state }}>
            {children}
        </UserContext.Provider>
    )
}

export const useUser = () => useContext(UserContext)