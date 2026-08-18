import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Database,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { customers } from "../../data/customers";
import { buildNextBestActionRecords } from "../../data/nextBestActions";
import { useBankingPlatform } from "../../hooks/useBankingPlatform";
import { useAssistantControl } from "../../hooks/useAssistantControl";
import { formatINR } from "../../utils/format";
import type { Customer } from "../../types";
import type {
  CustomerWorkflow,
  GeneratedReport,
  OfferWorkflowStatus,
  PlatformEvent,
} from "../../state/BankingPlatformContext";
import type { ActionStatus } from "../../data/nextBestActions";

interface SourceCard {
  title: string;
  detail: string;
}

interface QuickAction {
  label: string;
  path: string;
}

interface AssistantResponse {
  text: string;
  confidence: number;
  sources: SourceCard[];
  followUps: string[];
  quickActions?: QuickAction[];
}

interface Message {
  id: number;
  role: "user" | "assistant";
  text: string;
  confidence?: number;
  sources?: SourceCard[];
  followUps?: string[];
  quickActions?: QuickAction[];
  streaming?: boolean;
}

const SUGGESTED = [
  "Why is Raj Kumar eligible?",
  "Which customer should I contact today?",
  "Show customers with LRS above 90.",
  "Compare Raj and Priya.",
  "Generate a personalized home loan pitch for Raj.",
  "Summarize today's opportunities.",
  "Create a weekly RM report.",
];

interface AssistantRuntimeContext {
  lrsByCustomer: Record<string, number>;
  workflows: Record<string, CustomerWorkflow>;
  actionStatuses: Record<string, ActionStatus>;
  offerStatuses: Record<string, OfferWorkflowStatus>;
  events: PlatformEvent[];
  generatedReports: GeneratedReport[];
}

function findCustomer(query: string): Customer | undefined {
  const normalized = query.toLowerCase();
  return customers.find((customer) => {
    const [firstName, lastName] = customer.name.toLowerCase().split(" ");
    return normalized.includes(customer.name.toLowerCase())
      || normalized.includes(firstName)
      || normalized.includes(lastName);
  });
}

function liveLrs(customer: Customer, runtime: AssistantRuntimeContext): number {
  return runtime.lrsByCustomer[customer.id] ?? customer.lri;
}

function customerSources(customer: Customer, runtime: AssistantRuntimeContext): SourceCard[] {
  return [
    { title: "Lending Readiness Score", detail: `${liveLrs(customer, runtime)}/100 · ${customer.evidenceStrength} evidence` },
    { title: "Financial Digital Twin", detail: `${formatINR(customer.disposableIncome, true)} disposable income` },
    { title: "Connected Workflow", detail: `${runtime.workflows[customer.id]?.currentStage ?? "Opportunity Identified"} · ${runtime.actionStatuses[customer.id] ?? "Recommended"}` },
  ];
}

function respond(query: string, runtime: AssistantRuntimeContext): AssistantResponse {
  const normalized = query.toLowerCase();
  const namedCustomers = customers.filter((customer) =>
    normalized.includes(customer.name.split(" ")[0].toLowerCase()),
  );
  const customer = findCustomer(query);

  if (normalized.includes("compare") && namedCustomers.length >= 2) {
    const [first, second] = namedCustomers;
    const firstLrs = liveLrs(first, runtime);
    const secondLrs = liveLrs(second, runtime);
    const recommended = firstLrs >= secondLrs ? first : second;
    return {
      text: `${first.name} vs ${second.name}\n\n`
        + `• Live LRS: ${firstLrs} vs ${secondLrs}\n`
        + `• Product: ${first.recommendedProduct} vs ${second.recommendedProduct}\n`
        + `• AI confidence: ${first.recommendationConfidence}% vs ${second.recommendationConfidence}%\n`
        + `• Expected conversion: ${first.expectedAcceptance}% vs ${second.expectedAcceptance}%\n`
        + `• Workflow: ${runtime.workflows[first.id]?.currentStage ?? "Opportunity Identified"} vs ${runtime.workflows[second.id]?.currentStage ?? "Opportunity Identified"}\n`
        + `• Risk: ${first.riskCategory} vs ${second.riskCategory}\n\n`
        + `${recommended.name} should be contacted first because the current readiness and conversion signals are stronger.`,
      confidence: 96,
      sources: [
        { title: first.name, detail: `LRS ${firstLrs} · ${formatINR(first.recommendedAmount, true)} opportunity` },
        { title: second.name, detail: `LRS ${secondLrs} · ${formatINR(second.recommendedAmount, true)} opportunity` },
      ],
      followUps: [
        `Generate a pitch for ${recommended.name}.`,
        `Why is ${second.name.split(" ")[0]} ranked lower?`,
      ],
      quickActions: [
        { label: `Open ${first.name}`, path: `/customer-360?id=${first.id}` },
        { label: `Open ${second.name}`, path: `/customer-360?id=${second.id}` },
      ],
    };
  }

  const thresholdMatch = normalized.match(/(?:lrs|readiness).*(?:above|over|greater than)\s*(\d{2})/);
  if (thresholdMatch) {
    const threshold = Number(thresholdMatch[1]);
    const matches = customers.filter((item) => liveLrs(item, runtime) > threshold).sort((a, b) => liveLrs(b, runtime) - liveLrs(a, runtime));
    return {
      text: `${matches.length} customers have LRS above ${threshold}:\n\n${matches
        .slice(0, 8)
        .map((item, index) => `${index + 1}. ${item.name} — LRS ${liveLrs(item, runtime)} · ${item.recommendedProduct} · ${item.expectedAcceptance}% conversion`)
        .join("\n")}\n\nThey are ready for immediate relationship-manager prioritisation.`,
      confidence: 99,
      sources: [
        { title: "Signal Engine", detail: "Latest portfolio-level LRS ranking" },
        { title: "Next Best Action", detail: `${matches.filter((item) => item.priority === 1).length} priority-one customers` },
      ],
      followUps: ["Which one should I contact first?", "Show only home loan customers."],
      quickActions: [{ label: "Open Next Best Action", path: "/next-best-action" }],
    };
  }

  if (normalized.includes("contact today") || normalized.includes("who should i")) {
    const top = [...customers]
      .filter((item) => runtime.actionStatuses[item.id] !== "Accepted" && runtime.actionStatuses[item.id] !== "Rejected")
      .sort((a, b) => a.priority - b.priority || liveLrs(b, runtime) - liveLrs(a, runtime))
      .slice(0, 4);
    return {
      text: `Your highest-value outreach sequence today:\n\n${top
        .map((item, index) => `${index + 1}. ${item.name} — ${item.nextBestAction.headline}\n   ${item.expectedAcceptance}% conversion · Best window ${item.nextBestAction.suggestedContactWindow}`)
        .join("\n\n")}\n\nStart with ${top[0].name}; the opportunity combines urgency, readiness, and business impact.`,
      confidence: 97,
      sources: [
        { title: "Next Best Action Engine", detail: "Ranked by urgency, conversion, and revenue" },
        { title: "RM Work Queue", detail: `${top.length} immediate outreach actions` },
      ],
      followUps: [`Why is ${top[0].name.split(" ")[0]} first?`, "Draft messages for the top three."],
      quickActions: [{ label: "Open action queue", path: "/next-best-action" }],
    };
  }

  if (normalized.includes("weekly") && normalized.includes("report")) {
    const completedActions = Object.values(runtime.actionStatuses).filter((status) => ["Offer Sent", "Viewed", "Accepted"].includes(status)).length;
    const acceptedOffers = Object.values(runtime.offerStatuses).filter((status) => status === "Accepted").length;
    return {
      text: `Weekly RM performance report\n\n`
        + `• ${runtime.events.length} customer and workflow events recorded\n`
        + `• ${completedActions} customer actions progressed to offer or response\n`
        + `• ${acceptedOffers} offers accepted\n`
        + `• ${Object.values(runtime.actionStatuses).filter((status) => status === "Follow-up Due").length} follow-ups remain due\n`
        + `• ${runtime.generatedReports.length} reports are available in Report Center\n\n`
        + `Recommended focus next week: convert viewed offers, complete document collection, and escalate high-value credit files nearing deadline.`,
      confidence: 97,
      sources: [
        { title: "Connected Workflow", detail: `${Object.keys(runtime.workflows).length} customer journeys monitored` },
        { title: "Live Event System", detail: `${runtime.events.length} recent events available` },
        { title: "Report Center", detail: `${runtime.generatedReports.length} generated outputs` },
      ],
      followUps: ["Show overdue follow-ups.", "Summarize accepted offers."],
      quickActions: [{ label: "Open Report Center", path: "/reports" }],
    };
  }

  if (normalized.includes("highest revenue")) {
    const top = buildNextBestActionRecords(customers).sort((a, b) => b.expectedRevenue - a.expectedRevenue)[0];
    return {
      text: `${top.customer.name} is the highest expected-revenue customer.\n\n`
        + `• Opportunity: ${formatINR(top.customer.recommendedAmount, true)} ${top.customer.recommendedProduct}\n`
        + `• Estimated relationship revenue: ${formatINR(top.expectedRevenue, true)}\n`
        + `• Live LRS: ${liveLrs(top.customer, runtime)}\n`
        + `• Conversion probability: ${top.conversionProbability}%\n`
        + `• Current workflow: ${runtime.workflows[top.customer.id]?.currentStage ?? "Opportunity Identified"}\n\n`
        + `Recommended action: ${top.actionInstruction}`,
      confidence: 98,
      sources: customerSources(top.customer, runtime),
      followUps: [`Generate a proposal for ${top.customer.name}.`, `Why is ${top.customer.name.split(" ")[0]} eligible?`],
      quickActions: [{ label: "Open recommended action", path: `/next-best-action?customer=${top.customer.id}` }],
    };
  }

  if (normalized.includes("cross-sell") && customer) {
    const products = customer.recommendedProduct === "Home Loan"
      ? ["Home insurance", "Premium credit card", "Recurring deposit"]
      : customer.recommendedProduct === "Business Loan"
        ? ["Current account", "POS finance", "Key-person insurance"]
        : ["Credit card", "Loan protection insurance", "Wealth advisory"];
    return {
      text: `Cross-sell recommendations for ${customer.name}\n\n${products.map((product, index) => `${index + 1}. ${product}`).join("\n")}\n\n`
        + `These recommendations reflect the customer's ${customer.persona.toLowerCase()} profile, ${customer.relationshipYears}-year relationship, and current ${customer.recommendedProduct.toLowerCase()} journey.`,
      confidence: 91,
      sources: customerSources(customer, runtime),
      followUps: [`Draft a cross-sell message for ${customer.name.split(" ")[0]}.`, "Show product holdings."],
      quickActions: [{ label: "Open Customer 360", path: `/customer-360?id=${customer.id}` }],
    };
  }

  if ((normalized.includes("pitch") || normalized.includes("proposal")) && customer) {
    return {
      text: `Personalised ${customer.recommendedProduct} pitch for ${customer.name}\n\n`
        + `Hi ${customer.name.split(" ")[0]}, based on your valued ${customer.relationshipYears}-year relationship with us and your strong financial profile, we can offer a personalised ${formatINR(customer.recommendedAmount, true)} ${customer.recommendedProduct} with an estimated ${customer.nextBestAction.interestRate}% interest rate. The structure is designed around your healthy disposable income and positive credit behaviour. I would be happy to walk you through the terms and complete a quick eligibility review at your convenience.\n\n`
        + `Suggested close: “Would ${customer.nextBestAction.suggestedContactWindow} work for a 10-minute conversation?”`,
      confidence: customer.recommendationConfidence,
      sources: customerSources(customer, runtime),
      followUps: ["Make it shorter for WhatsApp.", "Generate a formal email version."],
      quickActions: [
        { label: "Generate full offer", path: "/next-best-action" },
        { label: "Open Customer 360", path: `/customer-360?id=${customer.id}` },
      ],
    };
  }

  if (customer && (normalized.includes("why") || normalized.includes("eligible") || normalized.includes("recommend") || normalized.includes("explain lrs"))) {
    const score = liveLrs(customer, runtime);
    return {
      text: `${customer.name} is eligible for a ${customer.recommendedProduct} of ${formatINR(customer.recommendedAmount, true)}.\n\n`
        + `Key reasons:\n${customer.evidence.slice(0, 5).map((evidence) => `• ${evidence.label}`).join("\n")}\n\n`
        + `Live LRS is ${score}/100, AI confidence is ${customer.recommendationConfidence}%, and expected conversion is ${customer.expectedAcceptance}%. `
        + `${customer.riskCategory === "Low Risk" ? "Repayment risk is low." : `Risk is currently classified as ${customer.riskCategory.toLowerCase()}.`} `
        + `The connected workflow is currently at ${runtime.workflows[customer.id]?.currentStage ?? "Opportunity Identified"}.`,
      confidence: customer.recommendationConfidence,
      sources: customerSources(customer, runtime),
      followUps: [
        `Generate a personalised pitch for ${customer.name.split(" ")[0]}.`,
        `What should I do next for ${customer.name.split(" ")[0]}?`,
      ],
      quickActions: [
        { label: "View explanation", path: `/customer-360?id=${customer.id}` },
        { label: "Open recommended action", path: "/next-best-action" },
      ],
    };
  }

  if (normalized.includes("summar")) {
    const highIntent = customers.filter((item) => item.intentScore > 80).length;
    const totalValue = customers.reduce((sum, item) => sum + item.recommendedAmount * (item.expectedAcceptance / 100), 0);
    const top = [...customers].sort((a, b) => liveLrs(b, runtime) - liveLrs(a, runtime))[0];
    return {
      text: `Today's opportunity brief\n\n`
        + `• ${customers.length} active customers monitored\n`
        + `• ${highIntent} customers show high borrowing intent\n`
        + `• ${formatINR(totalValue, true)} weighted lending pipeline\n`
        + `• ${top.name} is the strongest current opportunity at LRS ${liveLrs(top, runtime)}\n`
        + `• ${Object.values(runtime.actionStatuses).filter((status) => status === "Follow-up Due").length} follow-ups are due\n`
        + `• Best portfolio contact window: 10:00 AM–1:00 PM\n\n`
        + `Recommended focus: complete priority calls first, send approved offers next, then clear overdue follow-ups.`,
      confidence: 98,
      sources: [
        { title: "Portfolio Analytics", detail: `${customers.length} customer profiles aggregated` },
        { title: "Next Best Action", detail: "Live RM workload and response outcomes" },
        { title: "Opportunity Hub", detail: `${formatINR(totalValue, true)} weighted pipeline` },
      ],
      followUps: ["List today's priority calls.", "Show the revenue by product."],
      quickActions: [
        { label: "Open Next Best Action", path: "/next-best-action" },
        { label: "Open Analytics", path: "/analytics" },
      ],
    };
  }

  if (customer) {
    const score = liveLrs(customer, runtime);
    return {
      text: `${customer.name}'s live LRS is ${score}. FinSight recommends a ${formatINR(customer.recommendedAmount, true)} ${customer.recommendedProduct} with ${customer.expectedAcceptance}% expected conversion. The next action is: ${customer.nextBestAction.headline}. Workflow stage: ${runtime.workflows[customer.id]?.currentStage ?? "Opportunity Identified"}.`,
      confidence: customer.recommendationConfidence,
      sources: customerSources(customer, runtime),
      followUps: [`Why is ${customer.name.split(" ")[0]} eligible?`, `Generate a pitch for ${customer.name.split(" ")[0]}.`],
      quickActions: [{ label: "Open Customer 360", path: `/customer-360?id=${customer.id}` }],
    };
  }

  return {
    text: "I can rank customers, explain eligibility, compare opportunities, generate personalised pitches, or summarise the portfolio. Try asking about Raj Kumar or request customers above a specific LRS.",
    confidence: 92,
    sources: [
      { title: "FinSight Knowledge", detail: "Customer, lending, underwriting, and opportunity modules" },
    ],
    followUps: ["Which customer should I contact today?", "Summarize today's opportunities."],
  };
}

export function FinSightAssistant() {
  const {
    lrsByCustomer,
    workflows,
    actionStatuses,
    offerStatuses,
    events,
    generatedReports,
  } = useBankingPlatform();
  const { open, queuedPrompt, closeAssistant, toggleAssistant, consumeQueuedPrompt } = useAssistantControl();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: "assistant",
      text: "Good morning, Sarah. I can explain eligibility, rank today's customers, compare opportunities, and generate personalised lending pitches.",
      confidence: 98,
      sources: [{ title: "Live portfolio", detail: `${customers.length} customer profiles connected` }],
      followUps: ["Which customer should I contact today?", "Summarize today's opportunities."],
    },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const navigate = useNavigate();
  const scrollRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open, thinking]);

  useEffect(() => () => timersRef.current.forEach((timer) => window.clearTimeout(timer)), []);

  function streamResponse(response: AssistantResponse) {
    const messageId = Date.now() + 1;
    const message: Message = {
      id: messageId,
      role: "assistant",
      text: "",
      confidence: response.confidence,
      sources: response.sources,
      followUps: response.followUps,
      quickActions: response.quickActions,
      streaming: true,
    };
    setMessages((current) => [...current, message]);

    let characterIndex = 0;
    const streamTimer = window.setInterval(() => {
      characterIndex = Math.min(characterIndex + 5, response.text.length);
      setMessages((current) => current.map((item) =>
        item.id === messageId
          ? { ...item, text: response.text.slice(0, characterIndex), streaming: characterIndex < response.text.length }
          : item,
      ));
      if (characterIndex >= response.text.length) {
        window.clearInterval(streamTimer);
      }
    }, 12);
    timersRef.current.push(streamTimer);
  }

  function send(text: string) {
    if (!text.trim() || thinking) return;
    setMessages((current) => [...current, { id: Date.now(), role: "user", text }]);
    setInput("");
    setThinking(true);

    const timer = window.setTimeout(() => {
      setThinking(false);
      streamResponse(respond(text, {
        lrsByCustomer,
        workflows,
        actionStatuses,
        offerStatuses,
        events,
        generatedReports,
      }));
    }, 550);
    timersRef.current.push(timer);
  }

  useEffect(() => {
    if (open && queuedPrompt && !thinking) {
      send(queuedPrompt);
      consumeQueuedPrompt();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, queuedPrompt]);

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-50 flex h-[650px] max-h-[calc(100vh-8rem)] w-[430px] max-w-[calc(100vw-3rem)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="flex shrink-0 items-center gap-2.5 border-b border-blue-700 bg-gradient-to-r from-blue-700 to-blue-600 px-4 py-3.5 text-white">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
                <Sparkles size={17} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold leading-tight">AI Relationship Manager Copilot</p>
                <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-white/80">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" /> Portfolio intelligence connected
                </p>
              </div>
              <button onClick={closeAssistant} className="flex h-8 w-8 items-center justify-center rounded-lg transition hover:bg-white/15" aria-label="Close Copilot">
                <X size={16} />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                  {message.role === "assistant" && (
                    <div className="mr-2 mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50">
                      <Bot size={13} className="text-blue-600" />
                    </div>
                  )}
                  <div className="max-w-[88%]">
                    <div
                      className={`rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                        message.role === "user"
                          ? "rounded-tr-sm bg-blue-600 text-white"
                          : "rounded-tl-sm border border-slate-100 bg-slate-50 text-slate-700"
                      }`}
                    >
                      {message.text}
                      {message.streaming && <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-blue-500 align-middle" />}
                    </div>

                    {message.role === "assistant" && !message.streaming && message.confidence && (
                      <div className="mt-2 space-y-2">
                        <div className="flex items-center justify-between rounded-lg border border-slate-100 bg-white px-3 py-2">
                          <span className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                            <CheckCircle2 size={12} className="text-emerald-600" /> AI confidence
                          </span>
                          <span className="text-xs font-bold text-emerald-700">{message.confidence}%</span>
                        </div>

                        {message.sources && message.sources.length > 0 && (
                          <div className="grid gap-1.5">
                            {message.sources.map((source) => (
                              <div key={`${message.id}-${source.title}`} className="flex items-start gap-2 rounded-lg border border-slate-100 bg-white px-3 py-2">
                                <Database size={12} className="mt-0.5 shrink-0 text-blue-500" />
                                <div>
                                  <p className="text-[11px] font-semibold text-slate-700">{source.title}</p>
                                  <p className="mt-0.5 text-[10px] leading-relaxed text-slate-400">{source.detail}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {message.quickActions && (
                          <div className="flex flex-wrap gap-1.5">
                            {message.quickActions.map((action) => (
                              <button
                                key={`${message.id}-${action.label}`}
                                onClick={() => {
                                  navigate(action.path);
                                  closeAssistant();
                                }}
                                className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-1.5 text-[11px] font-semibold text-blue-700 transition hover:bg-blue-100"
                              >
                                {action.label} <ArrowRight size={11} />
                              </button>
                            ))}
                          </div>
                        )}

                        {message.followUps && (
                          <div className="space-y-1">
                            <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Follow-up questions</p>
                            {message.followUps.map((followUp) => (
                              <button
                                key={`${message.id}-${followUp}`}
                                onClick={() => send(followUp)}
                                className="block w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-left text-[11px] text-slate-600 transition hover:border-blue-300 hover:bg-blue-50/40"
                              >
                                {followUp}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {thinking && (
                <div className="flex items-start">
                  <div className="mr-2 mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50">
                    <Bot size={13} className="text-blue-600" />
                  </div>
                  <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm border border-slate-100 bg-slate-50 px-4 py-3">
                    {[0, 1, 2].map((index) => (
                      <motion.span
                        key={index}
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.8, repeat: Infinity, delay: index * 0.12 }}
                        className="h-1.5 w-1.5 rounded-full bg-blue-500"
                      />
                    ))}
                  </div>
                </div>
              )}

              {messages.length <= 1 && (
                <div className="space-y-1.5 pt-2">
                  <p className="pb-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400">Suggested prompts</p>
                  {SUGGESTED.map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => send(suggestion)}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-left text-xs text-slate-600 transition hover:border-blue-300 hover:bg-blue-50/50"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                send(input);
              }}
              className="shrink-0 border-t border-slate-200 p-3"
            >
              <div className="flex items-center gap-2">
                <input
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Ask about a customer or opportunity…"
                  className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || thinking}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                  aria-label="Send message"
                >
                  <Send size={15} />
                </button>
              </div>
              <p className="mt-2 text-center text-[10px] text-slate-400">FinSight explains recommendations using synthetic demo data.</p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={toggleAssistant}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-teal-600 text-white shadow-xl"
        aria-label={open ? "Close AI Copilot" : "Open AI Copilot"}
      >
        {open ? <X size={22} /> : <Sparkles size={22} />}
      </motion.button>
    </>
  );
}
