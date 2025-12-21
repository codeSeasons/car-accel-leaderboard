import React, { createContext, useMemo, useState } from "react";

export const AppContext = createContext(null);

export function AppProvider({ children }) {
  // CarQuery proxy base:
  const [proxyBase] = useState("http://localhost:4000");
  // json-server base:
  const [dbBase] = useState("http://localhost:4001");

  const [role, setRole] = useState("user"); // "user" | "admin"

  const value = useMemo(() => ({ proxyBase, dbBase, role, setRole }), [proxyBase, dbBase, role]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}