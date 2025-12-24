// src/context/AppContext.jsx
import React, { createContext } from 'react';

// Create the context
export const AppContext = createContext();

// Context Provider component
export const AppProvider = ({ children }) => {
  const contextValues = {
    a: "Value A",
    b: "Value B",
    c: "Value C",
    d: "Value D",
    e: "Value E",
    f: "Value F"
  };

  return (
    <AppContext.Provider value={contextValues}>
      {children}
    </AppContext.Provider>
  );
};
