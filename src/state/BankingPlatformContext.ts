import { createContext } from "react";
import type { ActionStatus } from "../data/nextBestActions";

export const WORKFLOW_STAGES = [
  "Opportunity Identified",
  "RM Review",
  "Offer Generated",
  "Customer Contacted",
  "Customer Responded",
  "Documents Uploaded",
  "Underwriting",
  "Approval",
  "Disbursement",
  "Relationship Monitoring",
] as const;

export type WorkflowStage = (typeof WORKFLOW_STAGES)[number];
export type WorkflowStepStatus = "Pending" | "In Progress" | "Completed" | "Blocked";
export type OfferWorkflowStatus = "Not Started" | "Draft" | "Approved" | "Sent" | "Viewed" | "Accepted" | "Rejected";
export type UnderwritingWorkflowStatus = "Not Started" | "In Review" | "Documents Pending" | "Recommended" | "Approved" | "Declined";
export type NotificationPriority = "High" | "Medium" | "Low";
export type ReportKind = "Daily RM Report" | "Branch Report" | "Executive Report" | "Customer Report" | "Loan Pipeline" | "Risk Summary" | "Revenue Forecast";

export interface WorkflowStep {
  stage: WorkflowStage;
  status: WorkflowStepStatus;
  owner: string;
  timestamp?: string;
}

export interface CustomerWorkflow {
  customerId: string;
  currentStage: WorkflowStage;
  owner: string;
  updatedAt: string;
  outcome?: "Accepted" | "Rejected" | "Pending";
  steps: WorkflowStep[];
}

export interface PlatformEvent {
  id: string;
  customerId: string;
  type: string;
  title: string;
  description: string;
  impact: string;
  affectedModules: string[];
  createdAt: string;
}

export interface PlatformNotification {
  id: string;
  customerId?: string;
  title: string;
  message: string;
  priority: NotificationPriority;
  read: boolean;
  createdAt: string;
}

export interface GeneratedReport {
  id: string;
  kind: ReportKind;
  owner: string;
  generatedAt: string;
  status: "Ready" | "Generating";
}

export interface BankingPlatformContextValue {
  workflows: Record<string, CustomerWorkflow>;
  actionStatuses: Record<string, ActionStatus>;
  offerStatuses: Record<string, OfferWorkflowStatus>;
  underwritingStatuses: Record<string, UnderwritingWorkflowStatus>;
  lrsByCustomer: Record<string, number>;
  events: PlatformEvent[];
  notifications: PlatformNotification[];
  generatedReports: GeneratedReport[];
  recordCustomerAction: (customerId: string, action: string) => void;
  setActionStatus: (customerId: string, status: ActionStatus) => void;
  setOfferStatus: (customerId: string, status: OfferWorkflowStatus) => void;
  setCustomerResponse: (customerId: string, response: "Accepted" | "Rejected" | "Viewed") => void;
  setUnderwritingStatus: (customerId: string, status: UnderwritingWorkflowStatus) => void;
  applySimulation: (customerId: string, lrs: number, impact: string) => void;
  advanceWorkflow: (customerId: string, stage: WorkflowStage, title?: string) => void;
  assignWorkflowOwner: (customerId: string, owner: string) => void;
  markNotificationRead: (notificationId: string) => void;
  markAllNotificationsRead: () => void;
  dismissNotification: (notificationId: string) => void;
  generateReport: (kind: ReportKind) => void;
}

export const BankingPlatformContext = createContext<BankingPlatformContextValue | null>(null);
