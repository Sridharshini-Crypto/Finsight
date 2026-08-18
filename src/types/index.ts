export type LoanProduct =
  | "Home Loan"
  | "Auto Loan"
  | "Personal Loan"
  | "Business Loan"
  | "Education Loan"
  | "Gold Loan"
  | "Loan Against Property";

export type RiskCategory = "Low Risk" | "Moderate Risk" | "Elevated Risk";

export type PersonaType =
  | "Dream Home Buyer"
  | "Vehicle Upgrader"
  | "Business Growth Seeker"
  | "Education Planner"
  | "Wealth Builder";

export interface ScoreBreakdown {
  intent: number;
  need: number;
  capacity: number;
  timing: number;
  trust: number;
}

export interface FinancialDNA {
  incomeStability: number;
  savingsHabit: number;
  repaymentBehaviour: number;
  spendingDiscipline: number;
  financialHealth: number;
  homeBuyingIntent: number;
  loanReadiness: number;
}

export interface FinancialTwin {
  income: number;
  expenses: number;
  savings: number;
  assets: number;
  liabilities: number;
  disposableIncome: number;
  cashFlow: number;
  netWorth: number;
  monthlyTrend: { month: string; income: number; expenses: number; savings: number }[];
}

export interface TimelineEvent {
  id: string;
  label: string;
  date: string;
  description: string;
  icon: "salary" | "savings" | "builder" | "property" | "furniture" | "emi" | "opportunity" | "vehicle" | "business" | "education";
}

export interface LoanHistoryItem {
  product: LoanProduct;
  amount: number;
  status: "Active" | "Closed" | "Overdue" | "Prepaid";
  startDate: string;
  emi: number;
}

export interface DigitalBehaviour {
  emiCalculatorUsage: number;
  loanPageVisits: number;
  offerClicks: number;
  appLogins30d: number;
  lastActiveDaysAgo: number;
}

export interface RelationshipInsight {
  id: string;
  text: string;
}

export interface Evidence {
  label: string;
  positive: boolean;
}

export interface NextBestAction {
  headline: string;
  bullets: string[];
  reason: string;
  interestRate: number;
  expectedAcceptance: number;
  suggestedContactWindow: string;
}

export interface RMNote {
  id: string;
  text: string;
  date: string;
  author: string;
}

export interface Customer {
  id: string;
  name: string;
  age: number;
  avatarColor: string;
  city: string;
  branch: string;
  occupation: string;
  segment: "Salaried" | "Self-Employed" | "Business Owner" | "Professional";
  relationshipManager: string;
  relationshipYears: number;
  relationshipValue: "High" | "Medium" | "Low";
  riskCategory: RiskCategory;

  monthlyIncome: number;
  currentEMI: number;
  disposableIncome: number;
  creditScore: number;

  scores: ScoreBreakdown;
  lri: number; // lending readiness index 0-100
  intentScore: number;
  needScore: number;
  capacityScore: number;
  timingScore: number;

  recommendedProduct: LoanProduct;
  recommendedAmount: number;
  expectedAcceptance: number;
  recommendationConfidence: number;
  evidenceStrength: "Strong" | "Moderate" | "Emerging";
  evidence: Evidence[];

  persona: PersonaType;
  personaConfidence: number;
  personaCharacteristics: string[];
  personaReasoning: string;

  financialDNA: FinancialDNA;
  financialTwin: FinancialTwin;
  timeline: TimelineEvent[];
  loanHistory: LoanHistoryItem[];
  digitalBehaviour: DigitalBehaviour;
  relationshipInsights: RelationshipInsight[];
  nextBestAction: NextBestAction;
  notes: RMNote[];

  priority: 1 | 2 | 3;
  actionType: "Call" | "Send Offer" | "Manual Review";
  enteredBuyingWindow: boolean;
  lastContact: string;
  phone: string;
  email: string;
}

export interface BranchPerformance {
  branch: string;
  city: string;
  leads: number;
  conversions: number;
  conversionRate: number;
  revenue: number;
  topRM: string;
}
