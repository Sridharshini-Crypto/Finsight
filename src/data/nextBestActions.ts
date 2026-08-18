import type { Customer, LoanProduct } from "../types";

export type ActionStatus =
  | "Recommended"
  | "In Progress"
  | "Offer Sent"
  | "Viewed"
  | "Accepted"
  | "Rejected"
  | "Follow-up Due";

export type ActionPriority = "Critical" | "High" | "Medium" | "Low";

export type RecommendationIcon =
  | "phone"
  | "email"
  | "message"
  | "branch"
  | "proposal"
  | "calendar"
  | "card"
  | "insurance"
  | "home"
  | "vehicle"
  | "education";

export interface ActionRecommendation {
  action: string;
  reason: string;
  icon: RecommendationIcon;
}

export interface OfferTerms {
  loanType: LoanProduct;
  amount: number;
  interestRate: number;
  emi: number;
  tenureMonths: number;
  processingFee: number;
  validity: string;
  greeting: string;
  summary: string;
}

export interface NextBestActionRecord {
  customer: Customer;
  action: string;
  actionInstruction: string;
  priority: ActionPriority;
  expectedRevenue: number;
  deadline: string;
  status: ActionStatus;
  urgency: "High" | "Medium" | "Low";
  conversionProbability: number;
  reasons: string[];
  timeline: string[];
  recommendations: ActionRecommendation[];
  offer: OfferTerms;
}

const featuredActions: Record<string, string> = {
  "Raj Kumar": "Call Today",
  "Priya Sharma": "Education Loan Proposal",
  "Arjun Patel": "Vehicle Loan Offer",
  "Sneha Reddy": "Business Loan Meeting",
};

const deadlines = [
  "Today, 11:30 AM",
  "Today, 2:00 PM",
  "Today, 4:30 PM",
  "Tomorrow, 10:00 AM",
  "Tomorrow, 3:00 PM",
  "Within 3 days",
];

const initialStatuses: ActionStatus[] = [
  "Recommended",
  "In Progress",
  "Offer Sent",
  "Viewed",
  "Follow-up Due",
  "Accepted",
];

function getAction(customer: Customer): string {
  const featured = featuredActions[customer.name];
  if (featured) return featured;
  if (customer.actionType === "Call") return "Call Customer";
  if (customer.actionType === "Manual Review") return "Review Eligibility";
  if (customer.recommendedProduct === "Education Loan") return "Generate Education Proposal";
  if (customer.recommendedProduct === "Business Loan") return "Schedule Business Meeting";
  if (customer.recommendedProduct === "Home Loan") return "Send Pre-approved Offer";
  if (customer.recommendedProduct === "Auto Loan") return "Send Vehicle Loan Offer";
  return `Offer ${customer.recommendedProduct}`;
}

function getActionInstruction(customer: Customer, action: string): string {
  if (action.includes("Call")) return "Call customer within 48 hours.";
  if (action.includes("Meeting")) return "Schedule a relationship review this week.";
  if (action.includes("Proposal")) return "Generate and share a personalised proposal today.";
  if (action.includes("Review")) return "Review documents and confirm eligibility before outreach.";
  return `Send a personalised ${customer.recommendedProduct.toLowerCase()} offer.`;
}

function getPriority(customer: Customer): ActionPriority {
  if (customer.lri >= 92) return "Critical";
  if (customer.lri >= 82) return "High";
  if (customer.lri >= 70) return "Medium";
  return "Low";
}

function getTenure(product: LoanProduct): number {
  if (product === "Home Loan" || product === "Loan Against Property") return 240;
  if (product === "Education Loan") return 120;
  if (product === "Business Loan") return 84;
  if (product === "Auto Loan") return 60;
  return 48;
}

function calculateEmi(amount: number, annualRate: number, tenureMonths: number): number {
  const monthlyRate = annualRate / 1200;
  const factor = Math.pow(1 + monthlyRate, tenureMonths);
  return Math.round((amount * monthlyRate * factor) / (factor - 1));
}

function getRecommendations(customer: Customer): ActionRecommendation[] {
  const primaryReason = customer.evidence[0]?.label ?? "Strong lending readiness";
  return [
    { action: "Call Customer", icon: "phone", reason: `High intent and ${primaryReason.toLowerCase()} make a direct conversation timely.` },
    { action: "Send Personalized Email", icon: "email", reason: `Share a tailored ${customer.recommendedProduct} summary with documented next steps.` },
    { action: "WhatsApp Offer", icon: "message", reason: "The concise mobile format improves visibility and response speed." },
    { action: "Invite to Branch", icon: "branch", reason: "A guided branch consultation is suitable for documentation and co-applicant planning." },
    { action: "Generate Proposal", icon: "proposal", reason: `A pre-filled proposal reduces effort for this ${customer.expectedAcceptance}% conversion opportunity.` },
    { action: "Schedule Meeting", icon: "calendar", reason: `Reserve time during the preferred window: ${customer.nextBestAction.suggestedContactWindow}.` },
    { action: "Cross Sell Credit Card", icon: "card", reason: "Positive credit behaviour supports a relationship-based premium card offer." },
    { action: "Recommend Insurance", icon: "insurance", reason: `Protect the planned ${customer.recommendedProduct.toLowerCase()} and deepen the relationship.` },
    { action: "Offer Home Loan", icon: "home", reason: customer.recommendedProduct === "Home Loan" ? "Property intent and affordability signals are both strong." : "Retain as a future goal-led offer when property intent increases." },
    { action: "Offer Vehicle Loan", icon: "vehicle", reason: customer.recommendedProduct === "Auto Loan" ? "Vehicle purchase signals align with healthy repayment capacity." : "Use when dealership or vehicle-upgrade activity is detected." },
    { action: "Offer Education Loan", icon: "education", reason: customer.recommendedProduct === "Education Loan" ? "Education-payment activity indicates a near-term funding requirement." : "Use when admission, coaching, or tuition signals become material." },
  ];
}

function getTimeline(customer: Customer, action: string): string[] {
  if (customer.name === "Raj Kumar") {
    return [
      "AI Detected Salary Increase",
      "Marriage Payment Detected",
      "Property Search Activity",
      "Financial Twin Updated",
      "LRS Increased to 92",
      "Offer Generated",
      "Recommended Call",
      "Awaiting RM Action",
    ];
  }

  const detectedSignals = customer.timeline.slice(0, 3).map((event) => event.label);
  return [
    ...detectedSignals,
    "Financial Twin Updated",
    `LRS Increased to ${customer.lri}`,
    "Offer Generated",
    action,
    "Awaiting RM Action",
  ];
}

export function buildNextBestActionRecords(customers: Customer[]): NextBestActionRecord[] {
  return [...customers]
    .sort((a, b) => b.lri - a.lri)
    .map((customer, index) => {
      const action = getAction(customer);
      const tenureMonths = getTenure(customer.recommendedProduct);
      const interestRate = customer.nextBestAction.interestRate;
      const expectedRevenue = Math.round((customer.recommendedAmount * 0.0677) / 5000) * 5000;
      const reasons = customer.evidence.slice(0, 6).map((evidence) => evidence.label);

      return {
        customer,
        action,
        actionInstruction: getActionInstruction(customer, action),
        priority: getPriority(customer),
        expectedRevenue,
        deadline: deadlines[index % deadlines.length],
        status: initialStatuses[index % initialStatuses.length],
        urgency: customer.priority === 1 ? "High" : customer.priority === 2 ? "Medium" : "Low",
        conversionProbability: customer.expectedAcceptance,
        reasons,
        timeline: getTimeline(customer, action),
        recommendations: getRecommendations(customer),
        offer: {
          loanType: customer.recommendedProduct,
          amount: customer.recommendedAmount,
          interestRate,
          emi: calculateEmi(customer.recommendedAmount, interestRate, tenureMonths),
          tenureMonths,
          processingFee: Math.round(customer.recommendedAmount * 0.005),
          validity: "31 Jul 2026",
          greeting: `Dear ${customer.name.split(" ")[0]},`,
          summary: `Based on your strong banking relationship and financial profile, you are eligible for a personalised ${customer.recommendedProduct} offer with preferential terms.`,
        },
      };
    });
}
