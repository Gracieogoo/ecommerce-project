import { createContext, useReducer, useEffect, useContext } from "react"

// 1️⃣ Initial State (from localStorage or defaults)
const initialState = {
  cart: JSON.parse(localStorage.getItem("cart")) || [],
  user: JSON.parse(localStorage.getItem("user")) || null,
  isLoggedIn: !!JSON.parse(localStorage.getItem("user"))
}

// 2️⃣ Reducer function
function reducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART":
      return { ...state, cart: [...state.cart, action.payload] }
    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== action.payload),
      }
    case "CLEAR_CART":
      return { ...state, cart: [] }
    case "SET_USER":
      return { ...state, user: action.payload }
    case "LOGOUT":
      return { ...state, user: null }
    default:
      return state
  }
}

// 3️⃣ Create Context
export const GlobalContext = createContext()

// 4️⃣ Provider Component
export function GlobalProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  // 5️⃣ Sync state with localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(state.cart))
    localStorage.setItem("user", JSON.stringify(state.user))
  }, [state.cart, state.user])

  return (
    <GlobalContext.Provider value={{ state, dispatch }}>
      {children}
    </GlobalContext.Provider>
  )
}

export function useGlobalState() {
  const context = useContext(GlobalContext)
  if (context === undefined) {
    throw new Error("useGlobalState must be used within a GlobalStateProvider")
  }
  return context
}