import { createContext, useContext } from 'react';
import { create } from 'zustand';

export const useCart = create((set) => ({
    cart: [],
    setCart: () => set((state) => ({ cart: state.cart })),
    clear: () => set(() => ({ cart: [] })),
    deleteOne: (id) => set((state) => ({ cart: state.cart.filter((item) => item.id !== id) })),
    addToCart: (item) => set((state) => ({ cart: [...state.cart, item] }))

}))

const ProviderContext = createContext();

export const Provider = ({ children }) => {
    const {cart} = useCart()
    const count = cart.length || 0
    
    return <ProviderContext.Provider value={{count}}>
        {children}
    </ProviderContext.Provider>

}

export const useProvider = () => useContext(ProviderContext)