import { useEffect, useRef, useState, type ReactNode } from "react";
import { customers } from "../data/customers";
import { buildNextBestActionRecords, type ActionStatus } from "../data/nextBestActions";
import {
  BankingPlatformContext,
  WORKFLOW_STAGES,
  type BankingPlatformContextValue,
  type CustomerWorkflow,
  type GeneratedReport,
  type OfferWorkflowStatus,
  type PlatformEvent,
  type PlatformNotification,
  type ReportKind,
  type UnderwritingWorkflowStatus,
  type WorkflowStage,
} from "./BankingPlatformContext";

const initialRecords = buildNextBestActionRecords(customers);

const featuredStages: Record<string, WorkflowStage> = {
  "Raj Kumar": "Offer Generated",
  "Priya Sharma": "Customer Contacted",
  "Arjun Patel": "Customer Responded",
  "Sneha Reddy": "Underwriting",
};

function timestamp(minutesAgo: number): string {
  return new Date(Date.now() - minutesAgo * 60_000).toISOString();
}

function createWorkflow(customerId: string, owner: string, stage: WorkflowStage): CustomerWorkflow {
  const currentIndex = WORKFLOW_STAGES.indexOf(stage);
  return {
    customerId,
    currentStage: stage,
    owner,
    updatedAt: timestamp(currentIndex * 8 + 2),
    outcome: stage === "Customer Responded" ? "Pending" : undefined,
    steps: WORKFLOW_STAGES.map((workflowStage, index) => ({
      stage: workflowStage,
      status: index < currentIndex ? "Completed" : index === currentIndex ? "In Progress" : "Pending",
      owner,
      timestamp: index <= currentIndex ? timestamp((currentIndex - index) * 35 + 2) : undefined,
    })),
  };
}

function initialWorkflowState(): Record<string, CustomerWorkflow> {
  return Object.fromEntries(customers.map((customer, index) => {
    const stage = featuredStages[customer.name] ?? WORKFLOW_STAGES[index % WORKFLOW_STAGES.length];
    return [customer.id, createWorkflow(customer.id, customer.relationshipManager, stage)];
  }));
}

function initialActionState(): Record<string, ActionStatus> {
  return Object.fromEntries(initialRecords.map((record) => [record.customer.id, record.status]));
}

function initialOfferState(): Record<string, OfferWorkflowStatus> {
  return Object.fromEntries(initialRecords.map((record) => {
    const status: OfferWorkflowStatus = record.status === "Accepted"
      ? "Accepted"
      : record.status === "Rejected"
        ? "Rejected"
        : record.status === "Viewed"
          ? "Viewed"
          : record.status === "Offer Sent"
            ? "Sent"
            : record.status === "In Progress"
              ? "Draft"
              : "Not Started";
    return [record.customer.id, status];
  }));
}

function initialUnderwritingState(): Record<string, UnderwritingWorkflowStatus> {
  return Object.fromEntries(customers.map((customer, index) => {
    const stage = featuredStages[customer.name] ?? WORKFLOW_STAGES[index % WORKFLOW_STAGES.length];
    const stageIndex = WORKFLOW_STAGES.indexOf(stage);
    const status: UnderwritingWorkflowStatus = stageIndex >= WORKFLOW_STAGES.indexOf("Approval")
      ? "Approved"
      : stage === "Underwriting"
        ? "In Review"
        : stage === "Documents Uploaded"
          ? "Recommended"
          : "Not Started";
    return [customer.id, status];
  }));
}

function initialEvents(): PlatformEvent[] {
  const examples = [
    ["Sneha Reddy", "Underwriting started", "KYC, AML, fraud, and credit checks opened.", "₹55.0 L business loan entered credit review.", ["Underwriting", "Analytics", "Reports"]],
    ["Raj Kumar", "Offer generated", "Personalised home-loan terms approved by the RM.", "₹48.0 L opportunity is ready for customer contact.", ["Next Best Action", "Morning Brief", "Reports"]],
    ["Priya Sharma", "Offer viewed", "Customer opened the education-loan proposal.", "Response probability increased to 91%.", ["Next Best Action", "Analytics", "AI Copilot"]],
    ["Arjun Patel", "Customer response recorded", "Vehicle-loan offer is awaiting final confirmation.", "Follow-up workflow scheduled for today.", ["Customer 360", "Next Best Action", "Morning Brief"]],
    ["Raj Kumar", "LRS recalculated", "Salary growth and property activity raised readiness.", "LRS increased from 88 to 92.", ["Customer 360", "Next Best Action", "Analytics", "AI Copilot"]],
    ["Sneha Reddy", "Document uploaded", "Latest GST return added to the credit file.", "Income verification is now 80% complete.", ["Underwriting", "Customer 360", "Reports"]],
  ] as const;

  return examples.map(([name, title, description, impact, affectedModules], index) => {
    const customer = customers.find((item) => item.name === name) ?? customers[index];
    return {
      id: `event-${index}`,
      customerId: customer.id,
      type: title,
      title,
      description,
      impact,
      affectedModules: [...affectedModules],
      createdAt: timestamp(index * 7 + 1),
    };
  });
}

function initialNotifications(): PlatformNotification[] {
  const raj = customers.find((customer) => customer.name === "Raj Kumar");
  const priya = customers.find((customer) => customer.name === "Priya Sharma");
  const sneha = customers.find((customer) => customer.name === "Sneha Reddy");
  return [
    { id: "notification-1", customerId: raj?.id, title: "High Priority Opportunity", message: "Raj Kumar's LRS increased to 92. Call before 2:00 PM.", priority: "High", read: false, createdAt: timestamp(2) },
    { id: "notification-2", customerId: priya?.id, title: "Offer Viewed", message: "Priya Sharma viewed her education-loan proposal.", priority: "Medium", read: false, createdAt: timestamp(11) },
    { id: "notification-3", customerId: sneha?.id, title: "Underwriting Started", message: "Sneha Reddy's business-loan file entered credit review.", priority: "High", read: false, createdAt: timestamp(18) },
    { id: "notification-4", title: "Branch Target Achieved", message: "Bandra Kurla Complex crossed 104% of today's opportunity target.", priority: "Low", read: true, createdAt: timestamp(42) },
  ];
}

export function BankingPlatformProvider({ children }: { children: ReactNode }) {
  const [workflows, setWorkflows] = useState(initialWorkflowState);
  const [actionStatuses, setActionStatuses] = useState(initialActionState);
  const [offerStatuses, setOfferStatuses] = useState(initialOfferState);
  const [underwritingStatuses, setUnderwritingStatuses] = useState(initialUnderwritingState);
  const [lrsByCustomer, setLrsByCustomer] = useState<Record<string, number>>(
    () => Object.fromEntries(customers.map((customer) => [customer.id, customer.lri])),
  );
  const [events, setEvents] = useState(initialEvents);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [generatedReports, setGeneratedReports] = useState<GeneratedReport[]>([
    { id: "generated-1", kind: "Daily RM Report", owner: "Sarah Thomas", generatedAt: timestamp(65), status: "Ready" },
    { id: "generated-2", kind: "Branch Report", owner: "Sarah Thomas", generatedAt: timestamp(180), status: "Ready" },
  ]);
  const idRef = useRef(100);
  const lrsRef = useRef(lrsByCustomer);

  function nextId(prefix: string): string {
    idRef.current += 1;
    return `${prefix}-${idRef.current}`;
  }

  function addEvent(customerId: string, title: string, description: string, impact: string, affectedModules: string[]) {
    setEvents((current) => [{
      id: nextId("event"),
      customerId,
      type: title,
      title,
      description,
      impact,
      affectedModules,
      createdAt: new Date().toISOString(),
    }, ...current].slice(0, 40));
  }

  function addNotification(customerId: string | undefined, title: string, message: string, priority: PlatformNotification["priority"]) {
    setNotifications((current) => [{
      id: nextId("notification"),
      customerId,
      title,
      message,
      priority,
      read: false,
      createdAt: new Date().toISOString(),
    }, ...current].slice(0, 30));
  }

  function advanceWorkflow(customerId: string, stage: WorkflowStage, title = `${stage} updated`) {
    const customer = customers.find((item) => item.id === customerId);
    if (!customer) return;
    const requestedIndex = WORKFLOW_STAGES.indexOf(stage);
    const existingIndex = WORKFLOW_STAGES.indexOf(workflows[customerId]?.currentStage ?? stage);
    const stageIndex = Math.max(requestedIndex, existingIndex);
    const effectiveStage = WORKFLOW_STAGES[stageIndex];
    const now = new Date().toISOString();
    setWorkflows((current) => {
      const existing = current[customerId] ?? createWorkflow(customerId, customer.relationshipManager, stage);
      return {
        ...current,
        [customerId]: {
          ...existing,
          currentStage: effectiveStage,
          updatedAt: now,
          steps: existing.steps.map((step, index) => ({
            ...step,
            status: index < stageIndex ? "Completed" : index === stageIndex ? "In Progress" : "Pending",
            timestamp: index <= stageIndex ? step.timestamp ?? now : undefined,
          })),
        },
      };
    });
    addEvent(
      customerId,
      title,
      `${customer.name} moved to ${effectiveStage}.`,
      `${customer.recommendedProduct} workflow updated for ${customer.relationshipManager}.`,
      ["Customer 360", "Next Best Action", "Morning Brief", "Analytics", "Reports", "AI Copilot"],
    );
  }

  function setActionStatus(customerId: string, status: ActionStatus) {
    setActionStatuses((current) => ({ ...current, [customerId]: status }));
    if (status === "Offer Sent") advanceWorkflow(customerId, "Customer Contacted", "Offer sent");
    if (status === "Viewed") advanceWorkflow(customerId, "Customer Responded", "Offer viewed");
    if (status === "Accepted") setCustomerResponse(customerId, "Accepted");
    if (status === "Rejected") setCustomerResponse(customerId, "Rejected");
  }

  function setOfferStatus(customerId: string, status: OfferWorkflowStatus) {
    const customer = customers.find((item) => item.id === customerId);
    if (!customer) return;
    setOfferStatuses((current) => ({ ...current, [customerId]: status }));
    if (status === "Draft" || status === "Approved") {
      setActionStatuses((current) => ({ ...current, [customerId]: "In Progress" }));
      advanceWorkflow(customerId, "Offer Generated", status === "Approved" ? "Offer approved" : "Offer generated");
    }
    if (status === "Sent") {
      setActionStatuses((current) => ({ ...current, [customerId]: "Offer Sent" }));
      advanceWorkflow(customerId, "Customer Contacted", "Offer sent");
    }
    if (status === "Viewed" || status === "Accepted" || status === "Rejected") {
      setCustomerResponse(customerId, status);
      return;
    }
    addNotification(customerId, `Offer ${status}`, `${customer.name}'s ${customer.recommendedProduct.toLowerCase()} offer is ${status.toLowerCase()}.`, "Medium");
  }

  function setCustomerResponse(customerId: string, response: "Accepted" | "Rejected" | "Viewed") {
    const customer = customers.find((item) => item.id === customerId);
    if (!customer) return;
    const actionStatus: ActionStatus = response === "Accepted" ? "Accepted" : response === "Rejected" ? "Rejected" : "Viewed";
    setActionStatuses((current) => ({ ...current, [customerId]: actionStatus }));
    setOfferStatuses((current) => ({ ...current, [customerId]: response }));
    setWorkflows((current) => ({
      ...current,
      [customerId]: {
        ...current[customerId],
        outcome: response === "Viewed" ? "Pending" : response,
      },
    }));
    if (response === "Accepted") {
      setUnderwritingStatuses((current) => ({ ...current, [customerId]: "In Review" }));
      advanceWorkflow(customerId, "Underwriting", "Underwriting started");
    } else {
      advanceWorkflow(customerId, "Customer Responded", `Customer ${response.toLowerCase()}`);
    }
    addNotification(customerId, `Offer ${response}`, `${customer.name} ${response.toLowerCase()} the personalised offer.`, response === "Accepted" ? "High" : "Medium");
  }

  function setUnderwritingStatus(customerId: string, status: UnderwritingWorkflowStatus) {
    const customer = customers.find((item) => item.id === customerId);
    if (!customer) return;
    setUnderwritingStatuses((current) => ({ ...current, [customerId]: status }));
    if (status === "In Review" || status === "Documents Pending" || status === "Recommended") {
      advanceWorkflow(customerId, "Underwriting", `Underwriting ${status.toLowerCase()}`);
    }
    if (status === "Approved") {
      advanceWorkflow(customerId, "Approval", "Loan approved");
      addNotification(customerId, "Loan Approved", `${customer.name}'s ${customer.recommendedProduct.toLowerCase()} was approved.`, "High");
    }
    if (status === "Declined") {
      addNotification(customerId, "Credit Decision Required", `${customer.name}'s application needs RM review after a declined recommendation.`, "High");
    }
  }

  function recordCustomerAction(customerId: string, action: string) {
    const customer = customers.find((item) => item.id === customerId);
    if (!customer) return;
    if (action.includes("Generate") || action.includes("Proposal")) {
      setOfferStatus(customerId, "Draft");
      return;
    }
    if (action.includes("Call") || action.includes("Email") || action.includes("WhatsApp") || action.includes("Meeting")) {
      setActionStatuses((current) => ({ ...current, [customerId]: "In Progress" }));
      advanceWorkflow(customerId, "Customer Contacted", action);
      return;
    }
    if (action.includes("Follow-up")) {
      setActionStatuses((current) => ({ ...current, [customerId]: "Follow-up Due" }));
      addEvent(customerId, "Follow-up scheduled", action, "RM work queue and Morning Brief updated.", ["Next Best Action", "Morning Brief", "AI Copilot"]);
      return;
    }
    if (action === "Dismiss") {
      setActionStatuses((current) => ({ ...current, [customerId]: "Rejected" }));
      addEvent(customerId, "Recommendation dismissed", "RM dismissed the current recommendation.", "AI learning feedback captured.", ["Next Best Action", "AI Copilot", "Reports"]);
      return;
    }
    if (action === "Escalate") {
      addNotification(customerId, "Opportunity Escalated", `${customer.name}'s opportunity was escalated to the Branch Head.`, "High");
      addEvent(customerId, "Opportunity escalated", "Branch Head review requested.", "Priority and ownership were updated.", ["Next Best Action", "Morning Brief", "Reports"]);
      return;
    }
    addEvent(customerId, action, `${action} completed by ${customer.relationshipManager}.`, "Customer workflow updated.", ["Customer 360", "AI Copilot"]);
  }

  function applySimulation(customerId: string, lrs: number, impact: string) {
    const customer = customers.find((item) => item.id === customerId);
    if (!customer) return;
    lrsRef.current = { ...lrsRef.current, [customerId]: lrs };
    setLrsByCustomer(lrsRef.current);
    addEvent(
      customerId,
      "Financial Twin updated",
      `RM applied a verified scenario for ${customer.name}.`,
      impact,
      ["Customer 360", "Next Best Action", "Morning Brief", "Analytics", "AI Copilot"],
    );
    addNotification(customerId, "Financial Twin Updated", `${customer.name}'s live LRS is now ${lrs}.`, lrs >= 85 ? "High" : "Medium");
  }

  function assignWorkflowOwner(customerId: string, owner: string) {
    const customer = customers.find((item) => item.id === customerId);
    if (!customer) return;
    setWorkflows((current) => ({
      ...current,
      [customerId]: {
        ...current[customerId],
        owner,
        updatedAt: new Date().toISOString(),
        steps: current[customerId].steps.map((step) => step.status === "In Progress" ? { ...step, owner } : step),
      },
    }));
    addEvent(customerId, "RM assigned", `${owner} now owns the active workflow.`, "Ownership updated across connected modules.", ["Customer 360", "Next Best Action", "Reports"]);
  }

  function generateReport(kind: ReportKind) {
    const report: GeneratedReport = {
      id: nextId("report"),
      kind,
      owner: "Sarah Thomas",
      generatedAt: new Date().toISOString(),
      status: "Generating",
    };
    setGeneratedReports((current) => [report, ...current]);
    window.setTimeout(() => {
      setGeneratedReports((current) => current.map((item) => item.id === report.id ? { ...item, status: "Ready" } : item));
      addNotification(undefined, `${kind} Ready`, "The report is ready to export and share.", "Low");
    }, 900);
  }

  useEffect(() => {
    let index = 0;
    const interval = window.setInterval(() => {
      const customer = customers[(index + 6) % customers.length];
      const previous = lrsRef.current[customer.id] ?? customer.lri;
      const next = Math.min(99, previous + 1);
      lrsRef.current = { ...lrsRef.current, [customer.id]: next };
      setLrsByCustomer(lrsRef.current);
      setEvents((current) => [{
        id: `live-event-${Date.now()}`,
        customerId: customer.id,
        type: "LRS recalculated",
        title: "LRS recalculated",
        description: `${customer.name}'s latest salary, savings, and repayment signals were processed.`,
        impact: `LRS increased from ${previous} to ${next}.`,
        affectedModules: ["Customer 360", "Next Best Action", "Morning Brief", "Analytics", "AI Copilot"],
        createdAt: new Date().toISOString(),
      }, ...current].slice(0, 40));
      if (next >= 90) {
        const notification: PlatformNotification = {
          id: `live-notification-${Date.now()}`,
          customerId: customer.id,
          title: "LRS Increased",
          message: `${customer.name} reached LRS ${next} and may require priority outreach.`,
          priority: "High",
          read: false,
          createdAt: new Date().toISOString(),
        };
        setNotifications((current) => [notification, ...current].slice(0, 30));
      }
      index += 1;
    }, 18_000);
    return () => window.clearInterval(interval);
  }, []);

  const value: BankingPlatformContextValue = {
    workflows,
    actionStatuses,
    offerStatuses,
    underwritingStatuses,
    lrsByCustomer,
    events,
    notifications,
    generatedReports,
    recordCustomerAction,
    setActionStatus,
    setOfferStatus,
    setCustomerResponse,
    setUnderwritingStatus,
    applySimulation,
    advanceWorkflow,
    assignWorkflowOwner,
    markNotificationRead: (notificationId) => setNotifications((current) => current.map((notification) => notification.id === notificationId ? { ...notification, read: true } : notification)),
    markAllNotificationsRead: () => setNotifications((current) => current.map((notification) => ({ ...notification, read: true }))),
    dismissNotification: (notificationId) => setNotifications((current) => current.filter((notification) => notification.id !== notificationId)),
    generateReport,
  };

  return <BankingPlatformContext.Provider value={value}>{children}</BankingPlatformContext.Provider>;
}
