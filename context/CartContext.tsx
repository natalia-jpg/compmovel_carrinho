import { createContext, useCallback, useMemo, useState } from "react";

// cria o contexto
export const CartContext = createContext({} as any);

// provider (onde fica a lógica)
export function CartProvider({ children }: any) {
  const [cart, setCart] = useState<any[]>([]);

  // adicionar no carrinho (useCallback)
  const addToCart = useCallback((produto: any) => {
    setCart((prev) => [...prev, produto]);
  }, []);

  // total do carrinho (useMemo)
  const total = useMemo(() => {
    return cart.reduce((soma, item) => soma + item.preco, 0);
  }, [cart]);

  return (
    <CartContext.Provider value={{ cart, addToCart, total }}>
      {children}
    </CartContext.Provider>
  );
}