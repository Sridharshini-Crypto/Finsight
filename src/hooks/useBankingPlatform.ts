import { useContext } from "react";
import { BankingPlatformContext } from "../state/BankingPlatformContext";

export function useBankingPlatform() {
  const context = useContext(BankingPlatformContext);
  if (!context) {
    throw new Error("useBankingPlatform must be used inside BankingPlatformProvider");
  }
  return context;
}
