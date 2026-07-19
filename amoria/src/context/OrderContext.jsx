"use client";

import { createContext, useContext, useState } from "react";
import defaultOrders from "@/data/orders";

const OrderContext = createContext();

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState(defaultOrders);

  const updateOrderStatus = (id, status) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === id
          ? { ...order, status }
          : order
      )
    );
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        updateOrderStatus,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  return useContext(OrderContext);
}