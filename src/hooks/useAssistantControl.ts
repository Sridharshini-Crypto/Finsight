import { useContext } from "react";
import { AssistantControlContext } from "../state/AssistantControlContext";

export function useAssistantControl() {
  const context = useContext(AssistantControlContext);
  if (!context) {
    throw new Error("useAssistantControl must be used inside AssistantControlProvider");
  }
  return context;
}
