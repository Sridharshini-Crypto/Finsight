import { customers } from "../data/customers";

export interface PagePrompt {
  label: string;
  prompt: string;
}

function customerFromParams(search: string, key: string): string | undefined {
  const id = new URLSearchParams(search).get(key);
  if (!id) return undefined;
  return customers.find((customer) => customer.id === id)?.name;
}

export function pagePrompt(pathname: string, search = ""): PagePrompt {
  if (pathname.startsWith("/customer-360")) {
    const name = customerFromParams(search, "id") ?? customers[0].name;
    return { label: `Explain ${name}`, prompt: `Why is ${name} eligible?` };
  }
  if (pathname.startsWith("/underwriting")) {
    const name = customerFromParams(search, "customer");
    return name
      ? { label: `Explain ${name}`, prompt: `Why is ${name} eligible?` }
      : { label: "Explain this file", prompt: "Which customer should I contact today?" };
  }
  if (pathname.startsWith("/next-best-action")) {
    return { label: "Ask AI about actions", prompt: "Which customer should I contact today?" };
  }
  if (pathname.startsWith("/opportunity-hub")) {
    return { label: "Ask AI about opportunities", prompt: "Summarize today's opportunities." };
  }
  if (pathname.startsWith("/analytics")) {
    return { label: "Ask AI about analytics", prompt: "Summarize today's opportunities." };
  }
  if (pathname.startsWith("/reports")) {
    return { label: "Ask AI for a report", prompt: "Create a weekly RM report." };
  }
  return { label: "Ask AI about this page", prompt: "Summarize today's opportunities." };
}
