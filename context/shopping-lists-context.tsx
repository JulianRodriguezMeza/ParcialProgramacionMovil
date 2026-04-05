import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

export type Product = {
  id: string;
  name: string;
  quantity: number;
  category: string;
  purchased: boolean;
};

export type ShoppingList = {
  id: string;
  name: string;
  description: string;
  products: Product[];
};

type ShoppingListsContextValue = {
  lists: ShoppingList[];
  createList: (name: string, description: string) => string;
  addProduct: (
    listId: string,
    product: { name: string; quantity: number; category: string }
  ) => void;
  toggleProductPurchased: (listId: string, productId: string) => void;
  deleteList: (listId: string) => void;
  getList: (listId: string) => ShoppingList | undefined;
};

const ShoppingListsContext = createContext<ShoppingListsContextValue | null>(null);

function randomId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

export function ShoppingListsProvider({ children }: { children: React.ReactNode }) {
  const [lists, setLists] = useState<ShoppingList[]>([]);

  const createList = useCallback((name: string, description: string) => {
    const id = randomId();
    setLists((prev) => [...prev, { id, name, description, products: [] }]);
    return id;
  }, []);

  const addProduct = useCallback(
    (listId: string, product: { name: string; quantity: number; category: string }) => {
      const pid = randomId();
      setLists((prev) =>
        prev.map((l) =>
          l.id === listId
            ? {
                ...l,
                products: [
                  ...l.products,
                  { id: pid, name: product.name.trim(), quantity: product.quantity, category: product.category, purchased: false },
                ],
              }
            : l
        )
      );
    },
    []
  );

  const toggleProductPurchased = useCallback((listId: string, productId: string) => {
    setLists((prev) =>
      prev.map((l) =>
        l.id === listId
          ? {
              ...l,
              products: l.products.map((p) =>
                p.id === productId ? { ...p, purchased: !p.purchased } : p
              ),
            }
          : l
      )
    );
  }, []);

  const deleteList = useCallback((listId: string) => {
    setLists((prev) => prev.filter((l) => l.id !== listId));
  }, []);

  const getList = useCallback(
    (listId: string) => lists.find((l) => l.id === listId),
    [lists]
  );

  const value = useMemo(
    () => ({ lists, createList, addProduct, toggleProductPurchased, deleteList, getList }),
    [lists, createList, addProduct, toggleProductPurchased, deleteList, getList]
  );

  return <ShoppingListsContext.Provider value={value}>{children}</ShoppingListsContext.Provider>;
}

export function useShoppingLists() {
  const ctx = useContext(ShoppingListsContext);
  if (!ctx) {
    throw new Error('useShoppingLists debe usarse dentro de ShoppingListsProvider');
  }
  return ctx;
}
