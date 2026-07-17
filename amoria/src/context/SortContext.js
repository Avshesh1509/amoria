"use client";

import { createContext, useContext, useState } from "react";

const SortContext = createContext();

export function SortProvider({ children }) {
  const [sortBy, setSortBy] = useState("default");

  return (
    <SortContext.Provider
      value={{
        sortBy,
        setSortBy,
      }}
    >
      {children}
    </SortContext.Provider>
  );
}

export function useSort() {
  const context = useContext(SortContext);

  if (!context) {
    throw new Error("useSort must be used inside SortProvider");
  }

  return context;
}