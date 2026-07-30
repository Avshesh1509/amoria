"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { supabase } from "@/lib/supabase";

const ProductContext = createContext();

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // ==========================================
  // LOAD PRODUCTS
  // ==========================================

  const fetchProducts = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", {
        ascending: false,
      });

    if (error) {
      console.error("FETCH PRODUCTS ERROR:", error);
      setProducts([]);
    } else {
      // Normalize stock
      const normalizedProducts = (data || []).map(
        (product) => ({
          ...product,
          stock: Number(product.stock) || 0,
        })
      );

      setProducts(normalizedProducts);
    }

    setLoading(false);
  };

  // ==========================================
  // INITIAL LOAD
  // ==========================================

  useEffect(() => {
    fetchProducts();
  }, []);

  // ==========================================
  // ADD PRODUCT
  // ==========================================

  const addProduct = async (product) => {
    try {
      const {
        id,
        created_at,
        updated_at,
        ...productData
      } = product;

      // Ensure stock is numeric
      productData.stock =
        Number(productData.stock) || 0;

      const { data, error } = await supabase
        .from("products")
        .insert([productData])
        .select()
        .single();

      if (error) {
        console.error("ADD PRODUCT ERROR:", error);
        return false;
      }

      console.log("PRODUCT ADDED:", data);

      await fetchProducts();

      return true;

    } catch (error) {
      console.error(
        "ADD PRODUCT EXCEPTION:",
        error
      );

      return false;
    }
  };

  // ==========================================
  // DELETE PRODUCT
  // ==========================================

  const deleteProduct = async (id) => {
    try {
      const { error } = await supabase
        .from("products")
        .delete()
        .eq("id", id);

      if (error) {
        console.error(
          "DELETE PRODUCT ERROR:",
          error
        );

        return false;
      }

      await fetchProducts();

      return true;

    } catch (error) {
      console.error(
        "DELETE PRODUCT EXCEPTION:",
        error
      );

      return false;
    }
  };

  // ==========================================
  // UPDATE PRODUCT
  // ==========================================

  const updateProduct = async (product) => {
    try {
      const {
        id,
        created_at,
        updated_at,
        ...productData
      } = product;

      if (!id) {
        console.error(
          "UPDATE PRODUCT ERROR: Product ID missing"
        );

        return false;
      }

      // Ensure stock is numeric
      if (productData.stock !== undefined) {
        productData.stock =
          Number(productData.stock) || 0;
      }

      const { error } = await supabase
        .from("products")
        .update(productData)
        .eq("id", id);

      if (error) {
        console.error(
          "UPDATE PRODUCT ERROR:",
          error
        );

        return false;
      }

      await fetchProducts();

      return true;

    } catch (error) {
      console.error(
        "UPDATE PRODUCT EXCEPTION:",
        error
      );

      return false;
    }
  };

  // ==========================================
  // CONTEXT
  // ==========================================

  return (
    <ProductContext.Provider
      value={{
        products,
        loading,
        fetchProducts,
        addProduct,
        deleteProduct,
        updateProduct,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

// ==========================================
// HOOK
// ==========================================

export function useProducts() {
  const context = useContext(ProductContext);

  if (!context) {
    throw new Error(
      "useProducts must be used inside ProductProvider"
    );
  }

  return context;
}