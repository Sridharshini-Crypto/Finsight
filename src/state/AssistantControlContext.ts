import { createContext } from "react";

export interface AssistantControlValue {
  open: boolean;
  queuedPrompt: string | null;
  openAssistant: (prompt?: string) => void;
  closeAssistant: () => void;
  toggleAssistant: () => void;
  consumeQueuedPrompt: () => void;
}

export const AssistantControlContext = createContext<AssistantControlValue | null>(null);
