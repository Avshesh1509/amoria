"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { supabase } from "@/lib/supabase";
import toast from "react-hot-toast";

const OrderContext = createContext();

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // ===========================
  // Fetch Orders
  // ===========================

  const fetchOrders = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", {
        ascending: false,
      });

    if (error) {
      console.error(error);
      toast.error("Failed to load orders");
      setLoading(false);
      return;
    }

    setOrders(data || []);
    setLoading(false);
  };

  // ===========================
  // Load Orders
  // ===========================

  useEffect(() => {
    fetchOrders();
  }, []);

  // ===========================
  // Update Status
  // ===========================

  const updateOrderStatus = async (
    id,
    status
  ) => {
    const { error } = await supabase
      .from("orders")
      .update({
        status,
      })
      .eq("id", id);

    if (error) {
      console.error(error);
      toast.error("Failed to update order");
      return false;
    }

    toast.success("Order Updated");

    await fetchOrders();

    return true;
  };

  // ===========================
  // Delete Order
  // ===========================

  const deleteOrder = async (id) => {
    const { error } = await supabase
      .from("orders")
      .delete()
      .eq("id", id);

    if (error) {
      console.error(error);
      toast.error("Delete Failed");
      return false;
    }

    toast.success("Order Deleted");

    await fetchOrders();

    return true;
  };

  // ===========================
  // Provider
  // ===========================

  return (
    <OrderContext.Provider
      value={{
        orders,
        loading,
        fetchOrders,
        updateOrderStatus,
        deleteOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrderContext);

  if (!context) {
    throw new Error(
      "useOrders must be used inside OrderProvider"
    );
  }

  return context;
}