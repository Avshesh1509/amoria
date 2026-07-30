"use client";

import { createContext, useContext, useEffect, useState } from "react";

const CustomOrderContext = createContext();

export function CustomOrderProvider({ children }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("customOrders");

    if (saved) {
      setOrders(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "customOrders",
      JSON.stringify(orders)
    );
  }, [orders]);

  const addOrder = (order) => {
    setOrders((prev) => [
      {
        id: Date.now().toString(),
        date: new Date().toLocaleString(),
        status: "Pending",
        ...order,
      },
      ...prev,
    ]);
  };

  const deleteOrder = (id) => {
    setOrders((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  const updateStatus = (id, status) => {
    setOrders((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status }
          : item
      )
    );
  };

  return (
    <CustomOrderContext.Provider
      value={{
        orders,
        addOrder,
        deleteOrder,
        updateStatus,
      }}
    >
      {children}
    </CustomOrderContext.Provider>
  );
}

export function useCustomOrders() {
  return useContext(CustomOrderContext);
}