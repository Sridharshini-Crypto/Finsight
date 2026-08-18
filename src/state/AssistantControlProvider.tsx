import { useCallback, useState, type ReactNode } from "react";
import { AssistantControlContext } from "./AssistantControlContext";

export function AssistantControlProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [queuedPrompt, setQueuedPrompt] = useState<string | null>(null);

  const openAssistant = useCallback((prompt?: string) => {
    setOpen(true);
    if (prompt) setQueuedPrompt(prompt);
  }, []);

  const closeAssistant = useCallback(() => setOpen(false), []);
  const toggleAssistant = useCallback(() => setOpen((current) => !current), []);
  const consumeQueuedPrompt = useCallback(() => setQueuedPrompt(null), []);

  return (
    <AssistantControlContext.Provider
      value={{ open, queuedPrompt, openAssistant, closeAssistant, toggleAssistant, consumeQueuedPrompt }}
    >
      {children}
    </AssistantControlContext.Provider>
  );
}
