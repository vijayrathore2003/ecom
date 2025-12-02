
import { createContext, useState } from 'react';
import type { ReactNode } from 'react';

interface ICartContext {
  cartData: string[],
  addToCart: (newVal: string) => void,
}

// cart context
export const CartContext = createContext<ICartContext>({
  cartData: [],
  addToCart: () => {},
});

// cart provider
export const CartContextProvider = ({ children }: { children: ReactNode }) => {

  const [cartData, setCartData] = useState<string[]>([]);

  const addToCart = (newVal: string) => {setCartData(prevData => [...prevData, newVal])};

  const contextValue = { cartData, addToCart, };

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
};
