// Deterministic realistic data generator for FinSight
// Run with: node scripts/generate-data.mjs
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ---- seeded RNG for reproducibility ----
let seed = 42;
function rand() {
  seed = (seed * 1103515245 + 12345) & 0x7fffffff;
  return seed / 0x7fffffff;
}
function ri(min, max) { return Math.floor(rand() * (max - min + 1)) + min; }
function pick(arr) { return arr[ri(0, arr.length - 1)]; }
function pickMany(arr, n) {
  const copy = [...arr];
  const out = [];
  for (let i = 0; i < n && copy.length; i++) {
    out.push(copy.splice(ri(0, copy.length - 1), 1)[0]);
  }
  return out;
}
function round(n, step = 1) { return Math.round(n / step) * step; }

const firstNamesM = ["Rahul", "Arjun", "Vikram", "Aditya", "Karan", "Rohan", "Sanjay", "Nikhil", "Amit", "Suresh", "Manoj", "Deepak", "Varun", "Siddharth", "Rajesh", "Anand", "Kunal", "Vivek", "Ashwin", "Gaurav"];
const firstNamesF = ["Priya", "Sneha", "Ananya", "Kavita", "Neha", "Divya", "Meera", "Pooja", "Ritu", "Shreya", "Anjali", "Nisha", "Swati", "Kirti", "Radhika", "Isha", "Tanvi", "Lakshmi", "Sanya", "Aditi"];
const lastNames = ["Sharma", "Patel", "Kumar", "Gupta", "Singh", "Reddy", "Iyer", "Nair", "Menon", "Verma", "Agarwal", "Joshi", "Rao", "Malhotra", "Kapoor", "Chopra", "Desai", "Mehta", "Bhatt", "Pillai"];

const cities = [
  { city: "Mumbai", branch: "Bandra Kurla Complex Branch" },
  { city: "Mumbai", branch: "Andheri West Branch" },
  { city: "Bengaluru", branch: "Koramangala Branch" },
  { city: "Bengaluru", branch: "Indiranagar Branch" },
  { city: "Delhi", branch: "Connaught Place Branch" },
  { city: "Gurugram", branch: "Cyber City Branch" },
  { city: "Pune", branch: "Baner Branch" },
  { city: "Chennai", branch: "T. Nagar Branch" },
  { city: "Hyderabad", branch: "Banjara Hills Branch" },
  { city: "Ahmedabad", branch: "SG Highway Branch" },
];

const rms = ["Sarah Thomas", "Aditya Rao", "Meenakshi Iyer", "Rohit Malhotra", "Fatima Sheikh"];

const occupationsBySegment = {
  "Salaried": ["Senior Software Engineer", "Product Manager", "Bank Manager", "Marketing Director", "Data Analyst", "HR Manager", "Operations Head", "Finance Manager"],
  "Self-Employed": ["Chartered Accountant", "Practicing Doctor", "Architect", "Interior Designer", "Legal Consultant"],
  "Business Owner": ["Retail Store Owner", "Manufacturing Business Owner", "Restaurant Chain Owner", "Textile Trader", "E-commerce Seller"],
  "Professional": ["Senior Consultant", "Investment Advisor", "Corporate Lawyer", "Surgeon", "University Professor"],
};

const segments = ["Salaried", "Salaried", "Salaried", "Self-Employed", "Business Owner", "Professional"];

const products = ["Home Loan", "Auto Loan", "Personal Loan", "Business Loan", "Education Loan", "Gold Loan", "Loan Against Property"];

const personas = [
  { type: "Dream Home Buyer", suggested: "Home Loan", characteristics: ["Frequently checks home loan eligibility", "Stable salary credits for 5+ years", "Recent builder or property-registration payments", "Healthy and rising savings balance"] },
  { type: "Vehicle Upgrader", suggested: "Auto Loan", characteristics: ["Regular showroom and dealership payments", "Existing vehicle loan nearing closure", "Consistent EMI repayment discipline", "Rising disposable income"] },
  { type: "Business Growth Seeker", suggested: "Business Loan", characteristics: ["Growing current-account transaction volumes", "Recent GST and vendor payment spikes", "Seeking working-capital or expansion funding", "Multiple supplier disbursements"] },
  { type: "Education Planner", suggested: "Education Loan", characteristics: ["Payments to university or exam-coaching institutes", "Foreign currency remittance enquiries", "Dependent nearing college admission age", "Fixed-deposit liquidation pattern"] },
  { type: "Wealth Builder", suggested: "Loan Against Property", characteristics: ["Diversifying into mutual funds and equities", "Low leverage relative to strong assets", "High net worth with idle property equity", "Interested in investment-linked credit lines"] },
];

function makeTimeline(persona, baseDate) {
  const templates = {
    "Dream Home Buyer": [
      { label: "Salary Credited", icon: "salary", description: "Monthly salary of ₹{income} credited as usual." },
      { label: "Savings Increased", icon: "savings", description: "Savings account balance grew by {pct}% over 3 months." },
      { label: "Builder Payment", icon: "builder", description: "Payment of ₹{amt} made to a real-estate developer." },
      { label: "Property Registration", icon: "property", description: "Stamp duty payment detected, indicating property registration." },
      { label: "Furniture Purchase", icon: "furniture", description: "Large furniture and home-interior purchases recorded." },
      { label: "EMI Calculator Usage", icon: "emi", description: "Used the home loan EMI calculator on the mobile app 4 times." },
      { label: "Opportunity Identified", icon: "opportunity", description: "FinSight flagged a high-confidence Home Loan opportunity." },
    ],
    "Vehicle Upgrader": [
      { label: "Salary Credited", icon: "salary", description: "Monthly salary of ₹{income} credited as usual." },
      { label: "Showroom Payment", icon: "vehicle", description: "Token payment made to an automobile dealership." },
      { label: "Existing Loan Nearing Closure", icon: "emi", description: "Current auto loan has 2 EMIs remaining before closure." },
      { label: "Savings Increased", icon: "savings", description: "Savings grew steadily, supporting a down payment." },
      { label: "EMI Calculator Usage", icon: "emi", description: "Checked auto-loan EMI calculator on 3 separate visits." },
      { label: "Opportunity Identified", icon: "opportunity", description: "FinSight flagged a Vehicle Upgrade opportunity." },
    ],
    "Business Growth Seeker": [
      { label: "Salary Credited", icon: "salary", description: "Proprietor drawings credited from business current account." },
      { label: "Vendor Payments Spiked", icon: "business", description: "Vendor and supplier payments rose by {pct}% quarter on quarter." },
      { label: "GST Payment Increase", icon: "business", description: "GST remittance increased, indicating higher turnover." },
      { label: "Working Capital Enquiry", icon: "emi", description: "Enquired about working-capital limit via net banking." },
      { label: "Opportunity Identified", icon: "opportunity", description: "FinSight flagged a Business Expansion Loan opportunity." },
    ],
    "Education Planner": [
      { label: "Salary Credited", icon: "salary", description: "Monthly salary of ₹{income} credited as usual." },
      { label: "Coaching Institute Payment", icon: "education", description: "Payment made to a competitive-exam coaching institute." },
      { label: "FD Partial Liquidation", icon: "savings", description: "Partial liquidation of fixed deposit for admission costs." },
      { label: "University Fee Enquiry", icon: "education", description: "Foreign remittance enquiry raised for tuition fees." },
      { label: "Opportunity Identified", icon: "opportunity", description: "FinSight flagged an Education Loan opportunity." },
    ],
    "Wealth Builder": [
      { label: "Salary Credited", icon: "salary", description: "Monthly salary of ₹{income} credited as usual." },
      { label: "Mutual Fund SIP Increased", icon: "savings", description: "Monthly SIP contribution increased by {pct}%." },
      { label: "Property Equity Reviewed", icon: "property", description: "Reviewed loan-against-property eligibility online." },
      { label: "Portfolio Diversification", icon: "business", description: "New equity and bond investments recorded." },
      { label: "Opportunity Identified", icon: "opportunity", description: "FinSight flagged a Wealth-linked credit opportunity." },
    ],
  };
  const items = templates[persona];
  let d = new Date(baseDate);
  return items.map((t, i) => {
    d = new Date(d.getTime() - (items.length - i) * ri(2, 6) * 24 * 3600 * 1000);
    return {
      id: `evt-${i}`,
      label: t.label,
      icon: t.icon,
      date: d.toISOString().slice(0, 10),
      description: t.description
        .replace("{income}", (ri(45, 210) * 1000).toLocaleString("en-IN"))
        .replace("{pct}", ri(8, 34))
        .replace("{amt}", (ri(2, 18) * 100000).toLocaleString("en-IN")),
    };
  });
}

function genFinancialDNA(persona, capacity, intent) {
  const base = () => ri(55, 96);
  return {
    incomeStability: ri(65, 98),
    savingsHabit: ri(50, 95),
    repaymentBehaviour: ri(60, 99),
    spendingDiscipline: ri(45, 92),
    financialHealth: round((capacity + intent) / 2),
    homeBuyingIntent: persona === "Dream Home Buyer" ? ri(78, 98) : ri(15, 55),
    loanReadiness: base(),
  };
}

function genFinancialTwin(income, emi) {
  const expenses = round(income * (0.32 + rand() * 0.18));
  const savings = round(income * (0.15 + rand() * 0.15));
  const disposable = income - emi - expenses;
  const assets = round(income * ri(18, 60));
  const liabilities = round(emi * ri(24, 60));
  const netWorth = assets - liabilities;
  const months = ["Feb", "Mar", "Apr", "May", "Jun", "Jul"];
  let s = savings * 0.7;
  const monthlyTrend = months.map((m) => {
    s = s * (1 + (rand() * 0.08 - 0.01));
    return {
      month: m,
      income: round(income * (0.97 + rand() * 0.06)),
      expenses: round(expenses * (0.94 + rand() * 0.12)),
      savings: round(s),
    };
  });
  return {
    income, expenses, savings, assets, liabilities,
    disposableIncome: disposable,
    cashFlow: disposable,
    netWorth,
    monthlyTrend,
  };
}

function genLoanHistory() {
  const n = ri(0, 3);
  const items = [];
  const used = new Set();
  for (let i = 0; i < n; i++) {
    let p = pick(products);
    if (used.has(p)) continue;
    used.add(p);
    const amount = round(ri(150000, 4500000), 5000);
    items.push({
      product: p,
      amount,
      status: pick(["Active", "Closed", "Closed", "Prepaid"]),
      startDate: `20${ri(19, 24)}-${String(ri(1, 12)).padStart(2, "0")}-${String(ri(1, 28)).padStart(2, "0")}`,
      emi: round(amount / ri(36, 84), 100),
    });
  }
  return items;
}

function genEvidence(persona) {
  const pool = {
    "Dream Home Buyer": ["Stable Salary", "Property Registration", "Healthy Savings", "Strong Disposable Income", "Builder Payment Detected", "Rising Credit Score"],
    "Vehicle Upgrader": ["Stable Salary", "Existing Loan Near Closure", "Healthy Savings", "Consistent EMI History", "Showroom Payment Detected"],
    "Business Growth Seeker": ["Rising Turnover", "Consistent GST Filing", "Strong Vendor Payment Volume", "Low Existing Leverage", "Healthy Current Account Balance"],
    "Education Planner": ["Stable Salary", "FD Liquidation Pattern", "Coaching Institute Payment", "Healthy Savings", "Low Existing Leverage"],
    "Wealth Builder": ["High Net Worth", "Low Leverage", "Diversified Portfolio", "Rising SIP Contribution", "Strong Disposable Income"],
  };
  return pickMany(pool[persona], ri(3, 5)).map((label) => ({ label, positive: true }));
}

function genInsights(persona, name, years) {
  const first = name.split(" ")[0];
  const templates = {
    "Dream Home Buyer": [
      `${first} has maintained salary credits for ${years} years.`,
      "Savings have increased steadily over the last two quarters.",
      "Frequently checks Home Loan eligibility on the mobile app.",
      "Likely planning a first home purchase within 90 days.",
      "Strong cross-sell opportunity for home insurance and interiors financing.",
    ],
    "Vehicle Upgrader": [
      `${first} has an active auto loan nearing final settlement.`,
      "Recent dealership payments suggest an upcoming vehicle purchase.",
      "EMI repayment history has been consistent for 3+ years.",
      "Disposable income has improved after a recent increment.",
    ],
    "Business Growth Seeker": [
      `${first}'s business current account shows rising transaction volume.`,
      "Vendor and supplier payments have grown quarter on quarter.",
      "GST remittances indicate healthy revenue growth.",
      "Working-capital enquiry suggests near-term expansion plans.",
    ],
    "Education Planner": [
      `${first} has made payments to a competitive exam coaching institute.`,
      "A partial fixed-deposit liquidation aligns with admission timelines.",
      "Foreign remittance enquiries suggest interest in overseas education.",
      "Strong repayment capacity supports an education loan offer.",
    ],
    "Wealth Builder": [
      `${first} maintains a diversified investment portfolio.`,
      "Leverage remains low relative to overall net worth.",
      "SIP contributions have increased over the past two quarters.",
      "Idle property equity presents a loan-against-property opportunity.",
    ],
  };
  return templates[persona].map((text, i) => ({ id: `ins-${i}`, text }));
}

function genNBA(persona, amount, rate, acceptance) {
  const map = {
    "Dream Home Buyer": { headline: `Offer ₹${(amount / 100000).toFixed(0)}L Home Loan`, reason: "Customer recently entered the buying window after a property registration payment." },
    "Vehicle Upgrader": { headline: `Offer ₹${(amount / 100000).toFixed(1)}L Auto Loan`, reason: "Existing auto loan is nearing closure and dealership activity signals a new purchase." },
    "Business Growth Seeker": { headline: `Offer ₹${(amount / 100000).toFixed(0)}L Business Loan`, reason: "Rising vendor payments and GST remittances indicate a working-capital need." },
    "Education Planner": { headline: `Offer ₹${(amount / 100000).toFixed(0)}L Education Loan`, reason: "Coaching-institute payments and FD liquidation suggest an upcoming admission." },
    "Wealth Builder": { headline: `Offer ₹${(amount / 100000).toFixed(0)}L Loan Against Property`, reason: "Idle property equity and low leverage support an investment-linked credit line." },
  };
  const m = map[persona];
  return {
    headline: m.headline,
    bullets: [`Interest Rate ${rate}%`, `Expected Acceptance ${acceptance}%`],
    reason: m.reason,
    interestRate: rate,
    expectedAcceptance: acceptance,
    suggestedContactWindow: pick(["10:00 AM – 1:00 PM", "11:00 AM – 2:00 PM", "3:00 PM – 5:00 PM", "9:30 AM – 12:00 PM"]),
  };
}

const noteTemplates = [
  "Customer requested callback after salary credit.",
  "Interested in Home Loan, wants pre-approval letter.",
  "First-time home buyer, needs guidance on documentation.",
  "Prefers communication over WhatsApp.",
  "Asked about balance transfer options from current lender.",
  "Wants to compare fixed vs floating interest rates.",
  "Requested a branch visit next week.",
  "Spouse is co-applicant; income clubbing required.",
];

const featuredProfiles = [
  {
    name: "Raj Kumar",
    persona: "Dream Home Buyer",
    lri: 92,
    recommendedAmount: 4800000,
    expectedAcceptance: 94,
    recommendationConfidence: 94,
    actionType: "Call",
  },
  {
    name: "Priya Sharma",
    persona: "Education Planner",
    lri: 88,
    recommendedAmount: 2400000,
    expectedAcceptance: 91,
    recommendationConfidence: 92,
    actionType: "Send Offer",
  },
  {
    name: "Arjun Patel",
    persona: "Vehicle Upgrader",
    lri: 81,
    recommendedAmount: 1400000,
    expectedAcceptance: 86,
    recommendationConfidence: 89,
    actionType: "Send Offer",
  },
  {
    name: "Sneha Reddy",
    persona: "Business Growth Seeker",
    lri: 95,
    recommendedAmount: 5500000,
    expectedAcceptance: 96,
    recommendationConfidence: 96,
    actionType: "Call",
  },
];

const customers = [];
const usedNames = new Set();

for (let i = 0; i < 25; i++) {
  const featuredProfile = featuredProfiles[i];
  const gender = featuredProfile ? (i === 1 || i === 3 ? "F" : "M") : rand() > 0.5 ? "M" : "F";
  let first = pick(gender === "M" ? firstNamesM : firstNamesF);
  let last = pick(lastNames);
  let name = featuredProfile?.name ?? `${first} ${last}`;
  if (featuredProfile) {
    [first, last] = featuredProfile.name.split(" ");
  } else {
    while (usedNames.has(name)) {
      last = pick(lastNames);
      name = `${first} ${last}`;
    }
  }
  usedNames.add(name);

  const segment = pick(segments);
  const occupation = pick(occupationsBySegment[segment]);
  const loc = pick(cities);
  const rm = pick(rms);

  const income = round(ri(65, 320) * 1000, 1000);
  const emi = round(income * (0.05 + rand() * 0.25), 500);
  const disposable = income - emi - round(income * 0.35);
  const creditScore = ri(680, 830);

  const personaObj = featuredProfile
    ? personas.find((item) => item.type === featuredProfile.persona)
    : pick(personas);
  const persona = personaObj.type;

  const intent = ri(55, 98);
  const need = ri(45, 95);
  const capacity = ri(50, 97);
  const timing = ri(40, 96);
  const trust = ri(60, 98);
  const lri = featuredProfile?.lri ?? round((intent + need + capacity + timing + trust) / 5);

  const relationshipYears = ri(1, 12);
  const relationshipValue = lri > 80 ? "High" : lri > 60 ? "Medium" : "Low";
  const riskCategory = creditScore > 770 ? "Low Risk" : creditScore > 715 ? "Moderate Risk" : "Elevated Risk";

  const recommendedAmount = featuredProfile?.recommendedAmount ?? round(
    persona === "Dream Home Buyer" ? ri(2500000, 8500000) :
    persona === "Vehicle Upgrader" ? ri(600000, 2200000) :
    persona === "Business Growth Seeker" ? ri(1500000, 6000000) :
    persona === "Education Planner" ? ri(800000, 3500000) :
    ri(2000000, 9000000),
    5000
  );
  const interestRate = persona === "Dream Home Buyer" ? (8.4 + rand() * 0.9) :
    persona === "Vehicle Upgrader" ? (8.9 + rand() * 1.2) :
    persona === "Business Growth Seeker" ? (10.5 + rand() * 1.8) :
    persona === "Education Planner" ? (9.2 + rand() * 1.1) :
    (9.8 + rand() * 1.3);
  const expectedAcceptance = featuredProfile?.expectedAcceptance ?? round(Math.min(97, Math.max(58, lri + ri(-6, 8))));
  const recommendationConfidence = featuredProfile?.recommendationConfidence ?? round(Math.min(99, Math.max(60, (intent + capacity + trust) / 3 + ri(-4, 6))));

  const priority = lri >= 82 ? 1 : lri >= 65 ? 2 : 3;
  const actionType = featuredProfile?.actionType ?? (priority === 1 ? "Call" : priority === 2 ? "Send Offer" : "Manual Review");
  const enteredBuyingWindow = persona === "Dream Home Buyer" && intent > 75;

  const baseDate = new Date(2026, 6, ri(1, 8));

  customers.push({
    id: `CUST-${String(1000 + i)}`,
    name,
    age: ri(26, 56),
    avatarColor: pick(["#2563EB", "#0F766E", "#14B8A6", "#F59E0B", "#7C3AED", "#DB2777"]),
    city: loc.city,
    branch: loc.branch,
    occupation,
    segment,
    relationshipManager: rm,
    relationshipYears,
    relationshipValue,
    riskCategory,

    monthlyIncome: income,
    currentEMI: emi,
    disposableIncome: Math.max(disposable, round(income * 0.08)),
    creditScore,

    scores: { intent, need, capacity, timing, trust },
    lri,
    intentScore: intent,
    needScore: need,
    capacityScore: capacity,
    timingScore: timing,

    recommendedProduct: personaObj.suggested,
    recommendedAmount,
    expectedAcceptance,
    recommendationConfidence,
    evidenceStrength: recommendationConfidence > 85 ? "Strong" : recommendationConfidence > 70 ? "Moderate" : "Emerging",
    evidence: genEvidence(persona),

    persona,
    personaConfidence: round(Math.min(98, Math.max(62, (intent + need) / 2 + ri(-5, 8)))),
    personaCharacteristics: personaObj.characteristics,
    personaReasoning: `Behavioural and transaction signals over the last 90 days consistently match the ${persona} profile.`,

    financialDNA: genFinancialDNA(persona, capacity, intent),
    financialTwin: genFinancialTwin(income, emi),
    timeline: makeTimeline(persona, baseDate),
    loanHistory: genLoanHistory(),
    digitalBehaviour: {
      emiCalculatorUsage: ri(0, 6),
      loanPageVisits: ri(1, 12),
      offerClicks: ri(0, 5),
      appLogins30d: ri(6, 45),
      lastActiveDaysAgo: ri(0, 6),
    },
    relationshipInsights: genInsights(persona, name, relationshipYears),
    nextBestAction: genNBA(persona, recommendedAmount, round(interestRate, 0.1), expectedAcceptance),
    notes: pickMany(noteTemplates, ri(1, 3)).map((text, idx) => ({
      id: `note-${idx}`,
      text,
      date: `2026-07-0${ri(1, 7)}`,
      author: rm,
    })),

    priority,
    actionType,
    enteredBuyingWindow,
    lastContact: `2026-06-${String(ri(15, 30)).padStart(2, "0")}`,
    phone: `+91 ${ri(70000, 99999)} ${ri(10000, 99999)}`,
    email: `${first.toLowerCase()}.${last.toLowerCase()}@examplemail.in`,
  });
}

// sort priority customers to the front for a believable work queue
customers.sort((a, b) => a.priority - b.priority || b.lri - a.lri);

const branchMap = new Map();
for (const c of customers) {
  if (!branchMap.has(c.branch)) {
    branchMap.set(c.branch, { branch: c.branch, city: c.city, leads: 0, conversions: 0, revenue: 0, rmCounts: {} });
  }
  const b = branchMap.get(c.branch);
  b.leads += 1;
  if (c.priority <= 2) b.conversions += 1;
  b.revenue += c.recommendedAmount * (c.expectedAcceptance / 100);
  b.rmCounts[c.relationshipManager] = (b.rmCounts[c.relationshipManager] || 0) + 1;
}
const branchPerformance = [...branchMap.values()].map((b) => ({
  branch: b.branch,
  city: b.city,
  leads: b.leads,
  conversions: b.conversions,
  conversionRate: round((b.conversions / b.leads) * 100),
  revenue: round(b.revenue),
  topRM: Object.entries(b.rmCounts).sort((a, b2) => b2[1] - a[1])[0][0],
}));

const outDir = path.join(__dirname, "..", "src", "data");
fs.mkdirSync(outDir, { recursive: true });

const header = `// AUTO-GENERATED FILE — do not edit by hand.
// Regenerate with: node scripts/generate-data.mjs
import type { Customer, BranchPerformance } from "../types";
`;

fs.writeFileSync(
  path.join(outDir, "customers.ts"),
  `${header}
export const customers: Customer[] = ${JSON.stringify(customers, null, 2)} as Customer[];

export const branchPerformance: BranchPerformance[] = ${JSON.stringify(branchPerformance, null, 2)};
`
);

console.log(`Generated ${customers.length} customers and ${branchPerformance.length} branch records.`);
