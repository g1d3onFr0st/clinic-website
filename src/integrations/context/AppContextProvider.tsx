import { type ReactNode } from "react";
import { myContext } from "./appContext";
import { useAppContextValues } from "./useAppContextValues";

export function AppContextProvider({ children }: { children: ReactNode }) {
  const value = useAppContextValues();
  return <myContext.Provider value={value}>{children}</myContext.Provider>;
}
