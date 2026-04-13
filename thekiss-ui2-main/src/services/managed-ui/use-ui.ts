import React from "react";
import { ManagedUIContext } from ".";

export const useUI = () => {
  const context = React.useContext(ManagedUIContext);
  if (context === undefined) {
    throw new Error(`useUI must be used within a UIProvider`);
  }
  return context;
};
