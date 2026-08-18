// AUTO-GENERATED FILE — do not edit by hand.
// Regenerate with: node scripts/generate-data.mjs
import type { Customer, BranchPerformance } from "../types";

export const customers: Customer[] = [
  {
    "id": "CUST-1003",
    "name": "Sneha Reddy",
    "age": 36,
    "avatarColor": "#14B8A6",
    "city": "Ahmedabad",
    "branch": "SG Highway Branch",
    "occupation": "E-commerce Seller",
    "segment": "Business Owner",
    "relationshipManager": "Sarah Thomas",
    "relationshipYears": 4,
    "relationshipValue": "High",
    "riskCategory": "Low Risk",
    "monthlyIncome": 304000,
    "currentEMI": 29000,
    "disposableIncome": 168600,
    "creditScore": 828,
    "scores": {
      "intent": 60,
      "need": 88,
      "capacity": 68,
      "timing": 54,
      "trust": 61
    },
    "lri": 95,
    "intentScore": 60,
    "needScore": 88,
    "capacityScore": 68,
    "timingScore": 54,
    "recommendedProduct": "Business Loan",
    "recommendedAmount": 5500000,
    "expectedAcceptance": 96,
    "recommendationConfidence": 96,
    "evidenceStrength": "Strong",
    "evidence": [
      {
        "label": "Strong Vendor Payment Volume",
        "positive": true
      },
      {
        "label": "Consistent GST Filing",
        "positive": true
      },
      {
        "label": "Rising Turnover",
        "positive": true
      }
    ],
    "persona": "Business Growth Seeker",
    "personaConfidence": 74,
    "personaCharacteristics": [
      "Growing current-account transaction volumes",
      "Recent GST and vendor payment spikes",
      "Seeking working-capital or expansion funding",
      "Multiple supplier disbursements"
    ],
    "personaReasoning": "Behavioural and transaction signals over the last 90 days consistently match the Business Growth Seeker profile.",
    "financialDNA": {
      "incomeStability": 73,
      "savingsHabit": 83,
      "repaymentBehaviour": 90,
      "spendingDiscipline": 88,
      "financialHealth": 64,
      "homeBuyingIntent": 23,
      "loanReadiness": 67
    },
    "financialTwin": {
      "income": 304000,
      "expenses": 112599,
      "savings": 56983,
      "assets": 16416000,
      "liabilities": 870000,
      "disposableIncome": 162401,
      "cashFlow": 162401,
      "netWorth": 15546000,
      "monthlyTrend": [
        {
          "month": "Feb",
          "income": 312522,
          "expenses": 109279,
          "savings": 40290
        },
        {
          "month": "Mar",
          "income": 310659,
          "expenses": 114362,
          "savings": 41142
        },
        {
          "month": "Apr",
          "income": 305687,
          "expenses": 118708,
          "savings": 41930
        },
        {
          "month": "May",
          "income": 307152,
          "expenses": 107594,
          "savings": 42330
        },
        {
          "month": "Jun",
          "income": 305379,
          "expenses": 106073,
          "savings": 44505
        },
        {
          "month": "Jul",
          "income": 296938,
          "expenses": 108283,
          "savings": 46966
        }
      ]
    },
    "timeline": [
      {
        "id": "evt-0",
        "label": "Salary Credited",
        "icon": "salary",
        "date": "2026-06-08",
        "description": "Proprietor drawings credited from business current account."
      },
      {
        "id": "evt-1",
        "label": "Vendor Payments Spiked",
        "icon": "business",
        "date": "2026-05-27",
        "description": "Vendor and supplier payments rose by 24% quarter on quarter."
      },
      {
        "id": "evt-2",
        "label": "GST Payment Increase",
        "icon": "business",
        "date": "2026-05-18",
        "description": "GST remittance increased, indicating higher turnover."
      },
      {
        "id": "evt-3",
        "label": "Working Capital Enquiry",
        "icon": "emi",
        "date": "2026-05-06",
        "description": "Enquired about working-capital limit via net banking."
      },
      {
        "id": "evt-4",
        "label": "Opportunity Identified",
        "icon": "opportunity",
        "date": "2026-05-04",
        "description": "FinSight flagged a Business Expansion Loan opportunity."
      }
    ],
    "loanHistory": [
      {
        "product": "Loan Against Property",
        "amount": 2910000,
        "status": "Prepaid",
        "startDate": "2024-06-25",
        "emi": 67700
      },
      {
        "product": "Home Loan",
        "amount": 1510000,
        "status": "Closed",
        "startDate": "2021-01-22",
        "emi": 25600
      }
    ],
    "digitalBehaviour": {
      "emiCalculatorUsage": 6,
      "loanPageVisits": 10,
      "offerClicks": 5,
      "appLogins30d": 6,
      "lastActiveDaysAgo": 2
    },
    "relationshipInsights": [
      {
        "id": "ins-0",
        "text": "Sneha's business current account shows rising transaction volume."
      },
      {
        "id": "ins-1",
        "text": "Vendor and supplier payments have grown quarter on quarter."
      },
      {
        "id": "ins-2",
        "text": "GST remittances indicate healthy revenue growth."
      },
      {
        "id": "ins-3",
        "text": "Working-capital enquiry suggests near-term expansion plans."
      }
    ],
    "nextBestAction": {
      "headline": "Offer ₹55L Business Loan",
      "bullets": [
        "Interest Rate 11.5%",
        "Expected Acceptance 96%"
      ],
      "reason": "Rising vendor payments and GST remittances indicate a working-capital need.",
      "interestRate": 11.5,
      "expectedAcceptance": 96,
      "suggestedContactWindow": "9:30 AM – 12:00 PM"
    },
    "notes": [
      {
        "id": "note-0",
        "text": "First-time home buyer, needs guidance on documentation.",
        "date": "2026-07-04",
        "author": "Sarah Thomas"
      },
      {
        "id": "note-1",
        "text": "Spouse is co-applicant; income clubbing required.",
        "date": "2026-07-03",
        "author": "Sarah Thomas"
      },
      {
        "id": "note-2",
        "text": "Prefers communication over WhatsApp.",
        "date": "2026-07-01",
        "author": "Sarah Thomas"
      }
    ],
    "priority": 1,
    "actionType": "Call",
    "enteredBuyingWindow": false,
    "lastContact": "2026-06-25",
    "phone": "+91 91496 45910",
    "email": "sneha.reddy@examplemail.in"
  },
  {
    "id": "CUST-1000",
    "name": "Raj Kumar",
    "age": 53,
    "avatarColor": "#DB2777",
    "city": "Chennai",
    "branch": "T. Nagar Branch",
    "occupation": "Surgeon",
    "segment": "Professional",
    "relationshipManager": "Rohit Malhotra",
    "relationshipYears": 5,
    "relationshipValue": "High",
    "riskCategory": "Elevated Risk",
    "monthlyIncome": 198000,
    "currentEMI": 17500,
    "disposableIncome": 111200,
    "creditScore": 687,
    "scores": {
      "intent": 64,
      "need": 59,
      "capacity": 97,
      "timing": 80,
      "trust": 86
    },
    "lri": 92,
    "intentScore": 64,
    "needScore": 59,
    "capacityScore": 97,
    "timingScore": 80,
    "recommendedProduct": "Home Loan",
    "recommendedAmount": 4800000,
    "expectedAcceptance": 94,
    "recommendationConfidence": 94,
    "evidenceStrength": "Strong",
    "evidence": [
      {
        "label": "Healthy Savings",
        "positive": true
      },
      {
        "label": "Property Registration",
        "positive": true
      },
      {
        "label": "Rising Credit Score",
        "positive": true
      },
      {
        "label": "Stable Salary",
        "positive": true
      },
      {
        "label": "Builder Payment Detected",
        "positive": true
      }
    ],
    "persona": "Dream Home Buyer",
    "personaConfidence": 70,
    "personaCharacteristics": [
      "Frequently checks home loan eligibility",
      "Stable salary credits for 5+ years",
      "Recent builder or property-registration payments",
      "Healthy and rising savings balance"
    ],
    "personaReasoning": "Behavioural and transaction signals over the last 90 days consistently match the Dream Home Buyer profile.",
    "financialDNA": {
      "incomeStability": 92,
      "savingsHabit": 55,
      "repaymentBehaviour": 73,
      "spendingDiscipline": 76,
      "financialHealth": 81,
      "homeBuyingIntent": 79,
      "loanReadiness": 66
    },
    "financialTwin": {
      "income": 198000,
      "expenses": 81357,
      "savings": 52521,
      "assets": 5742000,
      "liabilities": 752500,
      "disposableIncome": 99143,
      "cashFlow": 99143,
      "netWorth": 4989500,
      "monthlyTrend": [
        {
          "month": "Feb",
          "income": 198918,
          "expenses": 81895,
          "savings": 36405
        },
        {
          "month": "Mar",
          "income": 200400,
          "expenses": 84809,
          "savings": 37938
        },
        {
          "month": "Apr",
          "income": 194792,
          "expenses": 84637,
          "savings": 40026
        },
        {
          "month": "May",
          "income": 202963,
          "expenses": 77837,
          "savings": 40996
        },
        {
          "month": "Jun",
          "income": 195504,
          "expenses": 76647,
          "savings": 43362
        },
        {
          "month": "Jul",
          "income": 192365,
          "expenses": 77980,
          "savings": 44624
        }
      ]
    },
    "timeline": [
      {
        "id": "evt-0",
        "label": "Salary Credited",
        "icon": "salary",
        "date": "2026-05-20",
        "description": "Monthly salary of ₹84,000 credited as usual."
      },
      {
        "id": "evt-1",
        "label": "Savings Increased",
        "icon": "savings",
        "date": "2026-04-20",
        "description": "Savings account balance grew by 29% over 3 months."
      },
      {
        "id": "evt-2",
        "label": "Builder Payment",
        "icon": "builder",
        "date": "2026-03-26",
        "description": "Payment of ₹3,00,000 made to a real-estate developer."
      },
      {
        "id": "evt-3",
        "label": "Property Registration",
        "icon": "property",
        "date": "2026-03-02",
        "description": "Stamp duty payment detected, indicating property registration."
      },
      {
        "id": "evt-4",
        "label": "Furniture Purchase",
        "icon": "furniture",
        "date": "2026-02-21",
        "description": "Large furniture and home-interior purchases recorded."
      },
      {
        "id": "evt-5",
        "label": "EMI Calculator Usage",
        "icon": "emi",
        "date": "2026-02-17",
        "description": "Used the home loan EMI calculator on the mobile app 4 times."
      },
      {
        "id": "evt-6",
        "label": "Opportunity Identified",
        "icon": "opportunity",
        "date": "2026-02-13",
        "description": "FinSight flagged a high-confidence Home Loan opportunity."
      }
    ],
    "loanHistory": [
      {
        "product": "Home Loan",
        "amount": 3445000,
        "status": "Closed",
        "startDate": "2023-03-20",
        "emi": 56500
      }
    ],
    "digitalBehaviour": {
      "emiCalculatorUsage": 5,
      "loanPageVisits": 8,
      "offerClicks": 2,
      "appLogins30d": 22,
      "lastActiveDaysAgo": 1
    },
    "relationshipInsights": [
      {
        "id": "ins-0",
        "text": "Raj has maintained salary credits for 5 years."
      },
      {
        "id": "ins-1",
        "text": "Savings have increased steadily over the last two quarters."
      },
      {
        "id": "ins-2",
        "text": "Frequently checks Home Loan eligibility on the mobile app."
      },
      {
        "id": "ins-3",
        "text": "Likely planning a first home purchase within 90 days."
      },
      {
        "id": "ins-4",
        "text": "Strong cross-sell opportunity for home insurance and interiors financing."
      }
    ],
    "nextBestAction": {
      "headline": "Offer ₹48L Home Loan",
      "bullets": [
        "Interest Rate 8.6%",
        "Expected Acceptance 94%"
      ],
      "reason": "Customer recently entered the buying window after a property registration payment.",
      "interestRate": 8.6,
      "expectedAcceptance": 94,
      "suggestedContactWindow": "10:00 AM – 1:00 PM"
    },
    "notes": [
      {
        "id": "note-0",
        "text": "Asked about balance transfer options from current lender.",
        "date": "2026-07-03",
        "author": "Rohit Malhotra"
      }
    ],
    "priority": 1,
    "actionType": "Call",
    "enteredBuyingWindow": false,
    "lastContact": "2026-06-30",
    "phone": "+91 94717 63619",
    "email": "raj.kumar@examplemail.in"
  },
  {
    "id": "CUST-1001",
    "name": "Priya Sharma",
    "age": 36,
    "avatarColor": "#7C3AED",
    "city": "Mumbai",
    "branch": "Andheri West Branch",
    "occupation": "Architect",
    "segment": "Self-Employed",
    "relationshipManager": "Sarah Thomas",
    "relationshipYears": 6,
    "relationshipValue": "High",
    "riskCategory": "Moderate Risk",
    "monthlyIncome": 277000,
    "currentEMI": 60000,
    "disposableIncome": 120050,
    "creditScore": 750,
    "scores": {
      "intent": 89,
      "need": 77,
      "capacity": 91,
      "timing": 59,
      "trust": 64
    },
    "lri": 88,
    "intentScore": 89,
    "needScore": 77,
    "capacityScore": 91,
    "timingScore": 59,
    "recommendedProduct": "Education Loan",
    "recommendedAmount": 2400000,
    "expectedAcceptance": 91,
    "recommendationConfidence": 92,
    "evidenceStrength": "Strong",
    "evidence": [
      {
        "label": "Stable Salary",
        "positive": true
      },
      {
        "label": "FD Liquidation Pattern",
        "positive": true
      },
      {
        "label": "Healthy Savings",
        "positive": true
      },
      {
        "label": "Coaching Institute Payment",
        "positive": true
      }
    ],
    "persona": "Education Planner",
    "personaConfidence": 91,
    "personaCharacteristics": [
      "Payments to university or exam-coaching institutes",
      "Foreign currency remittance enquiries",
      "Dependent nearing college admission age",
      "Fixed-deposit liquidation pattern"
    ],
    "personaReasoning": "Behavioural and transaction signals over the last 90 days consistently match the Education Planner profile.",
    "financialDNA": {
      "incomeStability": 66,
      "savingsHabit": 93,
      "repaymentBehaviour": 97,
      "spendingDiscipline": 74,
      "financialHealth": 90,
      "homeBuyingIntent": 40,
      "loanReadiness": 76
    },
    "financialTwin": {
      "income": 277000,
      "expenses": 111609,
      "savings": 62997,
      "assets": 7479000,
      "liabilities": 1920000,
      "disposableIncome": 105391,
      "cashFlow": 105391,
      "netWorth": 5559000,
      "monthlyTrend": [
        {
          "month": "Feb",
          "income": 274204,
          "expenses": 118182,
          "savings": 43987
        },
        {
          "month": "Mar",
          "income": 272532,
          "expenses": 114315,
          "savings": 45779
        },
        {
          "month": "Apr",
          "income": 280446,
          "expenses": 116767,
          "savings": 46377
        },
        {
          "month": "May",
          "income": 269756,
          "expenses": 112228,
          "savings": 46868
        },
        {
          "month": "Jun",
          "income": 279353,
          "expenses": 108145,
          "savings": 49277
        },
        {
          "month": "Jul",
          "income": 284302,
          "expenses": 107191,
          "savings": 51795
        }
      ]
    },
    "timeline": [
      {
        "id": "evt-0",
        "label": "Salary Credited",
        "icon": "salary",
        "date": "2026-06-28",
        "description": "Monthly salary of ₹85,000 credited as usual."
      },
      {
        "id": "evt-1",
        "label": "Coaching Institute Payment",
        "icon": "education",
        "date": "2026-06-16",
        "description": "Payment made to a competitive-exam coaching institute."
      },
      {
        "id": "evt-2",
        "label": "FD Partial Liquidation",
        "icon": "savings",
        "date": "2026-06-10",
        "description": "Partial liquidation of fixed deposit for admission costs."
      },
      {
        "id": "evt-3",
        "label": "University Fee Enquiry",
        "icon": "education",
        "date": "2026-06-06",
        "description": "Foreign remittance enquiry raised for tuition fees."
      },
      {
        "id": "evt-4",
        "label": "Opportunity Identified",
        "icon": "opportunity",
        "date": "2026-06-04",
        "description": "FinSight flagged an Education Loan opportunity."
      }
    ],
    "loanHistory": [
      {
        "product": "Personal Loan",
        "amount": 3165000,
        "status": "Closed",
        "startDate": "2023-05-09",
        "emi": 48700
      },
      {
        "product": "Gold Loan",
        "amount": 4130000,
        "status": "Closed",
        "startDate": "2019-01-25",
        "emi": 65600
      }
    ],
    "digitalBehaviour": {
      "emiCalculatorUsage": 4,
      "loanPageVisits": 11,
      "offerClicks": 4,
      "appLogins30d": 39,
      "lastActiveDaysAgo": 6
    },
    "relationshipInsights": [
      {
        "id": "ins-0",
        "text": "Priya has made payments to a competitive exam coaching institute."
      },
      {
        "id": "ins-1",
        "text": "A partial fixed-deposit liquidation aligns with admission timelines."
      },
      {
        "id": "ins-2",
        "text": "Foreign remittance enquiries suggest interest in overseas education."
      },
      {
        "id": "ins-3",
        "text": "Strong repayment capacity supports an education loan offer."
      }
    ],
    "nextBestAction": {
      "headline": "Offer ₹24L Education Loan",
      "bullets": [
        "Interest Rate 9.3%",
        "Expected Acceptance 91%"
      ],
      "reason": "Coaching-institute payments and FD liquidation suggest an upcoming admission.",
      "interestRate": 9.3,
      "expectedAcceptance": 91,
      "suggestedContactWindow": "10:00 AM – 1:00 PM"
    },
    "notes": [
      {
        "id": "note-0",
        "text": "Prefers communication over WhatsApp.",
        "date": "2026-07-04",
        "author": "Sarah Thomas"
      },
      {
        "id": "note-1",
        "text": "Customer requested callback after salary credit.",
        "date": "2026-07-05",
        "author": "Sarah Thomas"
      }
    ],
    "priority": 1,
    "actionType": "Send Offer",
    "enteredBuyingWindow": false,
    "lastContact": "2026-06-24",
    "phone": "+91 95293 70724",
    "email": "priya.sharma@examplemail.in"
  },
  {
    "id": "CUST-1005",
    "name": "Deepak Iyer",
    "age": 37,
    "avatarColor": "#DB2777",
    "city": "Hyderabad",
    "branch": "Banjara Hills Branch",
    "occupation": "Senior Consultant",
    "segment": "Professional",
    "relationshipManager": "Rohit Malhotra",
    "relationshipYears": 10,
    "relationshipValue": "High",
    "riskCategory": "Moderate Risk",
    "monthlyIncome": 263000,
    "currentEMI": 67000,
    "disposableIncome": 103950,
    "creditScore": 759,
    "scores": {
      "intent": 81,
      "need": 80,
      "capacity": 81,
      "timing": 82,
      "trust": 97
    },
    "lri": 84,
    "intentScore": 81,
    "needScore": 80,
    "capacityScore": 81,
    "timingScore": 82,
    "recommendedProduct": "Business Loan",
    "recommendedAmount": 5065000,
    "expectedAcceptance": 90,
    "recommendationConfidence": 84,
    "evidenceStrength": "Moderate",
    "evidence": [
      {
        "label": "Healthy Current Account Balance",
        "positive": true
      },
      {
        "label": "Rising Turnover",
        "positive": true
      },
      {
        "label": "Strong Vendor Payment Volume",
        "positive": true
      },
      {
        "label": "Low Existing Leverage",
        "positive": true
      }
    ],
    "persona": "Business Growth Seeker",
    "personaConfidence": 80,
    "personaCharacteristics": [
      "Growing current-account transaction volumes",
      "Recent GST and vendor payment spikes",
      "Seeking working-capital or expansion funding",
      "Multiple supplier disbursements"
    ],
    "personaReasoning": "Behavioural and transaction signals over the last 90 days consistently match the Business Growth Seeker profile.",
    "financialDNA": {
      "incomeStability": 86,
      "savingsHabit": 51,
      "repaymentBehaviour": 68,
      "spendingDiscipline": 85,
      "financialHealth": 81,
      "homeBuyingIntent": 32,
      "loanReadiness": 95
    },
    "financialTwin": {
      "income": 263000,
      "expenses": 113331,
      "savings": 48135,
      "assets": 9731000,
      "liabilities": 2211000,
      "disposableIncome": 82669,
      "cashFlow": 82669,
      "netWorth": 7520000,
      "monthlyTrend": [
        {
          "month": "Feb",
          "income": 267467,
          "expenses": 108446,
          "savings": 34684
        },
        {
          "month": "Mar",
          "income": 258536,
          "expenses": 108519,
          "savings": 35535
        },
        {
          "month": "Apr",
          "income": 264925,
          "expenses": 114827,
          "savings": 37521
        },
        {
          "month": "May",
          "income": 263605,
          "expenses": 118715,
          "savings": 39799
        },
        {
          "month": "Jun",
          "income": 257475,
          "expenses": 115747,
          "savings": 39722
        },
        {
          "month": "Jul",
          "income": 266958,
          "expenses": 114084,
          "savings": 41718
        }
      ]
    },
    "timeline": [
      {
        "id": "evt-0",
        "label": "Salary Credited",
        "icon": "salary",
        "date": "2026-06-16",
        "description": "Proprietor drawings credited from business current account."
      },
      {
        "id": "evt-1",
        "label": "Vendor Payments Spiked",
        "icon": "business",
        "date": "2026-06-04",
        "description": "Vendor and supplier payments rose by 27% quarter on quarter."
      },
      {
        "id": "evt-2",
        "label": "GST Payment Increase",
        "icon": "business",
        "date": "2026-05-26",
        "description": "GST remittance increased, indicating higher turnover."
      },
      {
        "id": "evt-3",
        "label": "Working Capital Enquiry",
        "icon": "emi",
        "date": "2026-05-20",
        "description": "Enquired about working-capital limit via net banking."
      },
      {
        "id": "evt-4",
        "label": "Opportunity Identified",
        "icon": "opportunity",
        "date": "2026-05-16",
        "description": "FinSight flagged a Business Expansion Loan opportunity."
      }
    ],
    "loanHistory": [
      {
        "product": "Business Loan",
        "amount": 4260000,
        "status": "Active",
        "startDate": "2023-07-08",
        "emi": 76100
      },
      {
        "product": "Gold Loan",
        "amount": 1580000,
        "status": "Closed",
        "startDate": "2024-05-15",
        "emi": 22900
      },
      {
        "product": "Education Loan",
        "amount": 3375000,
        "status": "Closed",
        "startDate": "2020-02-28",
        "emi": 80400
      }
    ],
    "digitalBehaviour": {
      "emiCalculatorUsage": 4,
      "loanPageVisits": 6,
      "offerClicks": 4,
      "appLogins30d": 32,
      "lastActiveDaysAgo": 0
    },
    "relationshipInsights": [
      {
        "id": "ins-0",
        "text": "Deepak's business current account shows rising transaction volume."
      },
      {
        "id": "ins-1",
        "text": "Vendor and supplier payments have grown quarter on quarter."
      },
      {
        "id": "ins-2",
        "text": "GST remittances indicate healthy revenue growth."
      },
      {
        "id": "ins-3",
        "text": "Working-capital enquiry suggests near-term expansion plans."
      }
    ],
    "nextBestAction": {
      "headline": "Offer ₹51L Business Loan",
      "bullets": [
        "Interest Rate 12.100000000000001%",
        "Expected Acceptance 90%"
      ],
      "reason": "Rising vendor payments and GST remittances indicate a working-capital need.",
      "interestRate": 12.100000000000001,
      "expectedAcceptance": 90,
      "suggestedContactWindow": "11:00 AM – 2:00 PM"
    },
    "notes": [
      {
        "id": "note-0",
        "text": "Asked about balance transfer options from current lender.",
        "date": "2026-07-04",
        "author": "Rohit Malhotra"
      }
    ],
    "priority": 1,
    "actionType": "Call",
    "enteredBuyingWindow": false,
    "lastContact": "2026-06-29",
    "phone": "+91 83716 33790",
    "email": "deepak.iyer@examplemail.in"
  },
  {
    "id": "CUST-1023",
    "name": "Karan Desai",
    "age": 35,
    "avatarColor": "#7C3AED",
    "city": "Chennai",
    "branch": "T. Nagar Branch",
    "occupation": "Interior Designer",
    "segment": "Self-Employed",
    "relationshipManager": "Sarah Thomas",
    "relationshipYears": 4,
    "relationshipValue": "High",
    "riskCategory": "Low Risk",
    "monthlyIncome": 318000,
    "currentEMI": 77000,
    "disposableIncome": 129700,
    "creditScore": 805,
    "scores": {
      "intent": 98,
      "need": 80,
      "capacity": 67,
      "timing": 77,
      "trust": 91
    },
    "lri": 83,
    "intentScore": 98,
    "needScore": 80,
    "capacityScore": 67,
    "timingScore": 77,
    "recommendedProduct": "Auto Loan",
    "recommendedAmount": 1570000,
    "expectedAcceptance": 83,
    "recommendationConfidence": 87,
    "evidenceStrength": "Strong",
    "evidence": [
      {
        "label": "Healthy Savings",
        "positive": true
      },
      {
        "label": "Showroom Payment Detected",
        "positive": true
      },
      {
        "label": "Consistent EMI History",
        "positive": true
      }
    ],
    "persona": "Vehicle Upgrader",
    "personaConfidence": 88,
    "personaCharacteristics": [
      "Regular showroom and dealership payments",
      "Existing vehicle loan nearing closure",
      "Consistent EMI repayment discipline",
      "Rising disposable income"
    ],
    "personaReasoning": "Behavioural and transaction signals over the last 90 days consistently match the Vehicle Upgrader profile.",
    "financialDNA": {
      "incomeStability": 78,
      "savingsHabit": 71,
      "repaymentBehaviour": 64,
      "spendingDiscipline": 62,
      "financialHealth": 83,
      "homeBuyingIntent": 28,
      "loanReadiness": 63
    },
    "financialTwin": {
      "income": 318000,
      "expenses": 114242,
      "savings": 78085,
      "assets": 19080000,
      "liabilities": 3388000,
      "disposableIncome": 126758,
      "cashFlow": 126758,
      "netWorth": 15692000,
      "monthlyTrend": [
        {
          "month": "Feb",
          "income": 310174,
          "expenses": 107558,
          "savings": 56761
        },
        {
          "month": "Mar",
          "income": 308467,
          "expenses": 119174,
          "savings": 58848
        },
        {
          "month": "Apr",
          "income": 316588,
          "expenses": 110070,
          "savings": 60273
        },
        {
          "month": "May",
          "income": 326553,
          "expenses": 113017,
          "savings": 63681
        },
        {
          "month": "Jun",
          "income": 323299,
          "expenses": 114502,
          "savings": 65375
        },
        {
          "month": "Jul",
          "income": 316010,
          "expenses": 115395,
          "savings": 67851
        }
      ]
    },
    "timeline": [
      {
        "id": "evt-0",
        "label": "Salary Credited",
        "icon": "salary",
        "date": "2026-06-25",
        "description": "Monthly salary of ₹1,98,000 credited as usual."
      },
      {
        "id": "evt-1",
        "label": "Showroom Payment",
        "icon": "vehicle",
        "date": "2026-05-31",
        "description": "Token payment made to an automobile dealership."
      },
      {
        "id": "evt-2",
        "label": "Existing Loan Nearing Closure",
        "icon": "emi",
        "date": "2026-05-19",
        "description": "Current auto loan has 2 EMIs remaining before closure."
      },
      {
        "id": "evt-3",
        "label": "Savings Increased",
        "icon": "savings",
        "date": "2026-05-13",
        "description": "Savings grew steadily, supporting a down payment."
      },
      {
        "id": "evt-4",
        "label": "EMI Calculator Usage",
        "icon": "emi",
        "date": "2026-05-07",
        "description": "Checked auto-loan EMI calculator on 3 separate visits."
      },
      {
        "id": "evt-5",
        "label": "Opportunity Identified",
        "icon": "opportunity",
        "date": "2026-05-05",
        "description": "FinSight flagged a Vehicle Upgrade opportunity."
      }
    ],
    "loanHistory": [],
    "digitalBehaviour": {
      "emiCalculatorUsage": 1,
      "loanPageVisits": 4,
      "offerClicks": 4,
      "appLogins30d": 12,
      "lastActiveDaysAgo": 0
    },
    "relationshipInsights": [
      {
        "id": "ins-0",
        "text": "Karan has an active auto loan nearing final settlement."
      },
      {
        "id": "ins-1",
        "text": "Recent dealership payments suggest an upcoming vehicle purchase."
      },
      {
        "id": "ins-2",
        "text": "EMI repayment history has been consistent for 3+ years."
      },
      {
        "id": "ins-3",
        "text": "Disposable income has improved after a recent increment."
      }
    ],
    "nextBestAction": {
      "headline": "Offer ₹15.7L Auto Loan",
      "bullets": [
        "Interest Rate 9.200000000000001%",
        "Expected Acceptance 83%"
      ],
      "reason": "Existing auto loan is nearing closure and dealership activity signals a new purchase.",
      "interestRate": 9.200000000000001,
      "expectedAcceptance": 83,
      "suggestedContactWindow": "11:00 AM – 2:00 PM"
    },
    "notes": [
      {
        "id": "note-0",
        "text": "Interested in Home Loan, wants pre-approval letter.",
        "date": "2026-07-04",
        "author": "Sarah Thomas"
      },
      {
        "id": "note-1",
        "text": "Customer requested callback after salary credit.",
        "date": "2026-07-04",
        "author": "Sarah Thomas"
      }
    ],
    "priority": 1,
    "actionType": "Call",
    "enteredBuyingWindow": false,
    "lastContact": "2026-06-21",
    "phone": "+91 95353 58453",
    "email": "karan.desai@examplemail.in"
  },
  {
    "id": "CUST-1002",
    "name": "Arjun Patel",
    "age": 52,
    "avatarColor": "#7C3AED",
    "city": "Bengaluru",
    "branch": "Indiranagar Branch",
    "occupation": "Restaurant Chain Owner",
    "segment": "Business Owner",
    "relationshipManager": "Sarah Thomas",
    "relationshipYears": 3,
    "relationshipValue": "High",
    "riskCategory": "Elevated Risk",
    "monthlyIncome": 107000,
    "currentEMI": 6000,
    "disposableIncome": 63550,
    "creditScore": 708,
    "scores": {
      "intent": 86,
      "need": 48,
      "capacity": 57,
      "timing": 79,
      "trust": 65
    },
    "lri": 81,
    "intentScore": 86,
    "needScore": 48,
    "capacityScore": 57,
    "timingScore": 79,
    "recommendedProduct": "Auto Loan",
    "recommendedAmount": 1400000,
    "expectedAcceptance": 86,
    "recommendationConfidence": 89,
    "evidenceStrength": "Strong",
    "evidence": [
      {
        "label": "Existing Loan Near Closure",
        "positive": true
      },
      {
        "label": "Consistent EMI History",
        "positive": true
      },
      {
        "label": "Healthy Savings",
        "positive": true
      },
      {
        "label": "Showroom Payment Detected",
        "positive": true
      }
    ],
    "persona": "Vehicle Upgrader",
    "personaConfidence": 73,
    "personaCharacteristics": [
      "Regular showroom and dealership payments",
      "Existing vehicle loan nearing closure",
      "Consistent EMI repayment discipline",
      "Rising disposable income"
    ],
    "personaReasoning": "Behavioural and transaction signals over the last 90 days consistently match the Vehicle Upgrader profile.",
    "financialDNA": {
      "incomeStability": 87,
      "savingsHabit": 68,
      "repaymentBehaviour": 60,
      "spendingDiscipline": 47,
      "financialHealth": 72,
      "homeBuyingIntent": 16,
      "loanReadiness": 69
    },
    "financialTwin": {
      "income": 107000,
      "expenses": 44254,
      "savings": 18914,
      "assets": 5350000,
      "liabilities": 294000,
      "disposableIncome": 56746,
      "cashFlow": 56746,
      "netWorth": 5056000,
      "monthlyTrend": [
        {
          "month": "Feb",
          "income": 104392,
          "expenses": 43077,
          "savings": 13520
        },
        {
          "month": "Mar",
          "income": 108423,
          "expenses": 42465,
          "savings": 13839
        },
        {
          "month": "Apr",
          "income": 109263,
          "expenses": 43942,
          "savings": 14411
        },
        {
          "month": "May",
          "income": 104591,
          "expenses": 45311,
          "savings": 15280
        },
        {
          "month": "Jun",
          "income": 110035,
          "expenses": 44379,
          "savings": 15253
        },
        {
          "month": "Jul",
          "income": 105745,
          "expenses": 44682,
          "savings": 16007
        }
      ]
    },
    "timeline": [
      {
        "id": "evt-0",
        "label": "Salary Credited",
        "icon": "salary",
        "date": "2026-06-02",
        "description": "Monthly salary of ₹2,04,000 credited as usual."
      },
      {
        "id": "evt-1",
        "label": "Showroom Payment",
        "icon": "vehicle",
        "date": "2026-05-13",
        "description": "Token payment made to an automobile dealership."
      },
      {
        "id": "evt-2",
        "label": "Existing Loan Nearing Closure",
        "icon": "emi",
        "date": "2026-04-23",
        "description": "Current auto loan has 2 EMIs remaining before closure."
      },
      {
        "id": "evt-3",
        "label": "Savings Increased",
        "icon": "savings",
        "date": "2026-04-11",
        "description": "Savings grew steadily, supporting a down payment."
      },
      {
        "id": "evt-4",
        "label": "EMI Calculator Usage",
        "icon": "emi",
        "date": "2026-04-07",
        "description": "Checked auto-loan EMI calculator on 3 separate visits."
      },
      {
        "id": "evt-5",
        "label": "Opportunity Identified",
        "icon": "opportunity",
        "date": "2026-04-05",
        "description": "FinSight flagged a Vehicle Upgrade opportunity."
      }
    ],
    "loanHistory": [
      {
        "product": "Personal Loan",
        "amount": 580000,
        "status": "Prepaid",
        "startDate": "2022-12-08",
        "emi": 8500
      },
      {
        "product": "Business Loan",
        "amount": 4260000,
        "status": "Prepaid",
        "startDate": "2022-01-18",
        "emi": 51300
      }
    ],
    "digitalBehaviour": {
      "emiCalculatorUsage": 0,
      "loanPageVisits": 2,
      "offerClicks": 3,
      "appLogins30d": 9,
      "lastActiveDaysAgo": 6
    },
    "relationshipInsights": [
      {
        "id": "ins-0",
        "text": "Arjun has an active auto loan nearing final settlement."
      },
      {
        "id": "ins-1",
        "text": "Recent dealership payments suggest an upcoming vehicle purchase."
      },
      {
        "id": "ins-2",
        "text": "EMI repayment history has been consistent for 3+ years."
      },
      {
        "id": "ins-3",
        "text": "Disposable income has improved after a recent increment."
      }
    ],
    "nextBestAction": {
      "headline": "Offer ₹14.0L Auto Loan",
      "bullets": [
        "Interest Rate 8.9%",
        "Expected Acceptance 86%"
      ],
      "reason": "Existing auto loan is nearing closure and dealership activity signals a new purchase.",
      "interestRate": 8.9,
      "expectedAcceptance": 86,
      "suggestedContactWindow": "11:00 AM – 2:00 PM"
    },
    "notes": [
      {
        "id": "note-0",
        "text": "Asked about balance transfer options from current lender.",
        "date": "2026-07-04",
        "author": "Sarah Thomas"
      },
      {
        "id": "note-1",
        "text": "Wants to compare fixed vs floating interest rates.",
        "date": "2026-07-02",
        "author": "Sarah Thomas"
      }
    ],
    "priority": 2,
    "actionType": "Send Offer",
    "enteredBuyingWindow": false,
    "lastContact": "2026-06-18",
    "phone": "+91 88912 62638",
    "email": "arjun.patel@examplemail.in"
  },
  {
    "id": "CUST-1015",
    "name": "Sanya Gupta",
    "age": 47,
    "avatarColor": "#14B8A6",
    "city": "Pune",
    "branch": "Baner Branch",
    "occupation": "Marketing Director",
    "segment": "Salaried",
    "relationshipManager": "Sarah Thomas",
    "relationshipYears": 4,
    "relationshipValue": "Medium",
    "riskCategory": "Low Risk",
    "monthlyIncome": 275000,
    "currentEMI": 36500,
    "disposableIncome": 142250,
    "creditScore": 800,
    "scores": {
      "intent": 69,
      "need": 53,
      "capacity": 88,
      "timing": 87,
      "trust": 88
    },
    "lri": 77,
    "intentScore": 69,
    "needScore": 53,
    "capacityScore": 88,
    "timingScore": 87,
    "recommendedProduct": "Home Loan",
    "recommendedAmount": 4205000,
    "expectedAcceptance": 84,
    "recommendationConfidence": 85,
    "evidenceStrength": "Moderate",
    "evidence": [
      {
        "label": "Strong Disposable Income",
        "positive": true
      },
      {
        "label": "Builder Payment Detected",
        "positive": true
      },
      {
        "label": "Property Registration",
        "positive": true
      },
      {
        "label": "Healthy Savings",
        "positive": true
      },
      {
        "label": "Stable Salary",
        "positive": true
      }
    ],
    "persona": "Dream Home Buyer",
    "personaConfidence": 68,
    "personaCharacteristics": [
      "Frequently checks home loan eligibility",
      "Stable salary credits for 5+ years",
      "Recent builder or property-registration payments",
      "Healthy and rising savings balance"
    ],
    "personaReasoning": "Behavioural and transaction signals over the last 90 days consistently match the Dream Home Buyer profile.",
    "financialDNA": {
      "incomeStability": 80,
      "savingsHabit": 51,
      "repaymentBehaviour": 77,
      "spendingDiscipline": 75,
      "financialHealth": 79,
      "homeBuyingIntent": 83,
      "loanReadiness": 78
    },
    "financialTwin": {
      "income": 275000,
      "expenses": 123253,
      "savings": 53897,
      "assets": 15125000,
      "liabilities": 1825000,
      "disposableIncome": 115247,
      "cashFlow": 115247,
      "netWorth": 13300000,
      "monthlyTrend": [
        {
          "month": "Feb",
          "income": 269266,
          "expenses": 119821,
          "savings": 39714
        },
        {
          "month": "Mar",
          "income": 275421,
          "expenses": 118359,
          "savings": 41694
        },
        {
          "month": "Apr",
          "income": 270691,
          "expenses": 116584,
          "savings": 41564
        },
        {
          "month": "May",
          "income": 270423,
          "expenses": 126712,
          "savings": 42562
        },
        {
          "month": "Jun",
          "income": 281205,
          "expenses": 119127,
          "savings": 42148
        },
        {
          "month": "Jul",
          "income": 276059,
          "expenses": 125132,
          "savings": 41747
        }
      ]
    },
    "timeline": [
      {
        "id": "evt-0",
        "label": "Salary Credited",
        "icon": "salary",
        "date": "2026-06-10",
        "description": "Monthly salary of ₹1,50,000 credited as usual."
      },
      {
        "id": "evt-1",
        "label": "Savings Increased",
        "icon": "savings",
        "date": "2026-05-17",
        "description": "Savings account balance grew by 30% over 3 months."
      },
      {
        "id": "evt-2",
        "label": "Builder Payment",
        "icon": "builder",
        "date": "2026-04-27",
        "description": "Payment of ₹8,00,000 made to a real-estate developer."
      },
      {
        "id": "evt-3",
        "label": "Property Registration",
        "icon": "property",
        "date": "2026-04-15",
        "description": "Stamp duty payment detected, indicating property registration."
      },
      {
        "id": "evt-4",
        "label": "Furniture Purchase",
        "icon": "furniture",
        "date": "2026-03-28",
        "description": "Large furniture and home-interior purchases recorded."
      },
      {
        "id": "evt-5",
        "label": "EMI Calculator Usage",
        "icon": "emi",
        "date": "2026-03-22",
        "description": "Used the home loan EMI calculator on the mobile app 4 times."
      },
      {
        "id": "evt-6",
        "label": "Opportunity Identified",
        "icon": "opportunity",
        "date": "2026-03-18",
        "description": "FinSight flagged a high-confidence Home Loan opportunity."
      }
    ],
    "loanHistory": [
      {
        "product": "Home Loan",
        "amount": 925000,
        "status": "Prepaid",
        "startDate": "2020-11-28",
        "emi": 12800
      }
    ],
    "digitalBehaviour": {
      "emiCalculatorUsage": 2,
      "loanPageVisits": 11,
      "offerClicks": 4,
      "appLogins30d": 32,
      "lastActiveDaysAgo": 2
    },
    "relationshipInsights": [
      {
        "id": "ins-0",
        "text": "Sanya has maintained salary credits for 4 years."
      },
      {
        "id": "ins-1",
        "text": "Savings have increased steadily over the last two quarters."
      },
      {
        "id": "ins-2",
        "text": "Frequently checks Home Loan eligibility on the mobile app."
      },
      {
        "id": "ins-3",
        "text": "Likely planning a first home purchase within 90 days."
      },
      {
        "id": "ins-4",
        "text": "Strong cross-sell opportunity for home insurance and interiors financing."
      }
    ],
    "nextBestAction": {
      "headline": "Offer ₹42L Home Loan",
      "bullets": [
        "Interest Rate 8.9%",
        "Expected Acceptance 84%"
      ],
      "reason": "Customer recently entered the buying window after a property registration payment.",
      "interestRate": 8.9,
      "expectedAcceptance": 84,
      "suggestedContactWindow": "9:30 AM – 12:00 PM"
    },
    "notes": [
      {
        "id": "note-0",
        "text": "Asked about balance transfer options from current lender.",
        "date": "2026-07-02",
        "author": "Sarah Thomas"
      },
      {
        "id": "note-1",
        "text": "Interested in Home Loan, wants pre-approval letter.",
        "date": "2026-07-02",
        "author": "Sarah Thomas"
      },
      {
        "id": "note-2",
        "text": "First-time home buyer, needs guidance on documentation.",
        "date": "2026-07-05",
        "author": "Sarah Thomas"
      }
    ],
    "priority": 2,
    "actionType": "Send Offer",
    "enteredBuyingWindow": false,
    "lastContact": "2026-06-20",
    "phone": "+91 74612 94687",
    "email": "sanya.gupta@examplemail.in"
  },
  {
    "id": "CUST-1022",
    "name": "Kirti Kumar",
    "age": 38,
    "avatarColor": "#2563EB",
    "city": "Gurugram",
    "branch": "Cyber City Branch",
    "occupation": "HR Manager",
    "segment": "Salaried",
    "relationshipManager": "Fatima Sheikh",
    "relationshipYears": 6,
    "relationshipValue": "Medium",
    "riskCategory": "Elevated Risk",
    "monthlyIncome": 284000,
    "currentEMI": 50000,
    "disposableIncome": 134600,
    "creditScore": 691,
    "scores": {
      "intent": 91,
      "need": 50,
      "capacity": 64,
      "timing": 92,
      "trust": 87
    },
    "lri": 77,
    "intentScore": 91,
    "needScore": 50,
    "capacityScore": 64,
    "timingScore": 92,
    "recommendedProduct": "Education Loan",
    "recommendedAmount": 955000,
    "expectedAcceptance": 74,
    "recommendationConfidence": 81,
    "evidenceStrength": "Moderate",
    "evidence": [
      {
        "label": "Low Existing Leverage",
        "positive": true
      },
      {
        "label": "FD Liquidation Pattern",
        "positive": true
      },
      {
        "label": "Coaching Institute Payment",
        "positive": true
      },
      {
        "label": "Stable Salary",
        "positive": true
      },
      {
        "label": "Healthy Savings",
        "positive": true
      }
    ],
    "persona": "Education Planner",
    "personaConfidence": 67,
    "personaCharacteristics": [
      "Payments to university or exam-coaching institutes",
      "Foreign currency remittance enquiries",
      "Dependent nearing college admission age",
      "Fixed-deposit liquidation pattern"
    ],
    "personaReasoning": "Behavioural and transaction signals over the last 90 days consistently match the Education Planner profile.",
    "financialDNA": {
      "incomeStability": 77,
      "savingsHabit": 95,
      "repaymentBehaviour": 65,
      "spendingDiscipline": 83,
      "financialHealth": 78,
      "homeBuyingIntent": 43,
      "loanReadiness": 82
    },
    "financialTwin": {
      "income": 284000,
      "expenses": 133125,
      "savings": 76355,
      "assets": 8520000,
      "liabilities": 1550000,
      "disposableIncome": 100875,
      "cashFlow": 100875,
      "netWorth": 6970000,
      "monthlyTrend": [
        {
          "month": "Feb",
          "income": 290866,
          "expenses": 127471,
          "savings": 56915
        },
        {
          "month": "Mar",
          "income": 291191,
          "expenses": 134389,
          "savings": 59627
        },
        {
          "month": "Apr",
          "income": 284582,
          "expenses": 131235,
          "savings": 59918
        },
        {
          "month": "May",
          "income": 279595,
          "expenses": 131777,
          "savings": 61970
        },
        {
          "month": "Jun",
          "income": 284116,
          "expenses": 141093,
          "savings": 63622
        },
        {
          "month": "Jul",
          "income": 287681,
          "expenses": 131133,
          "savings": 66706
        }
      ]
    },
    "timeline": [
      {
        "id": "evt-0",
        "label": "Salary Credited",
        "icon": "salary",
        "date": "2026-06-17",
        "description": "Monthly salary of ₹95,000 credited as usual."
      },
      {
        "id": "evt-1",
        "label": "Coaching Institute Payment",
        "icon": "education",
        "date": "2026-05-28",
        "description": "Payment made to a competitive-exam coaching institute."
      },
      {
        "id": "evt-2",
        "label": "FD Partial Liquidation",
        "icon": "savings",
        "date": "2026-05-10",
        "description": "Partial liquidation of fixed deposit for admission costs."
      },
      {
        "id": "evt-3",
        "label": "University Fee Enquiry",
        "icon": "education",
        "date": "2026-05-06",
        "description": "Foreign remittance enquiry raised for tuition fees."
      },
      {
        "id": "evt-4",
        "label": "Opportunity Identified",
        "icon": "opportunity",
        "date": "2026-05-04",
        "description": "FinSight flagged an Education Loan opportunity."
      }
    ],
    "loanHistory": [],
    "digitalBehaviour": {
      "emiCalculatorUsage": 5,
      "loanPageVisits": 5,
      "offerClicks": 0,
      "appLogins30d": 31,
      "lastActiveDaysAgo": 4
    },
    "relationshipInsights": [
      {
        "id": "ins-0",
        "text": "Kirti has made payments to a competitive exam coaching institute."
      },
      {
        "id": "ins-1",
        "text": "A partial fixed-deposit liquidation aligns with admission timelines."
      },
      {
        "id": "ins-2",
        "text": "Foreign remittance enquiries suggest interest in overseas education."
      },
      {
        "id": "ins-3",
        "text": "Strong repayment capacity supports an education loan offer."
      }
    ],
    "nextBestAction": {
      "headline": "Offer ₹10L Education Loan",
      "bullets": [
        "Interest Rate 9.5%",
        "Expected Acceptance 74%"
      ],
      "reason": "Coaching-institute payments and FD liquidation suggest an upcoming admission.",
      "interestRate": 9.5,
      "expectedAcceptance": 74,
      "suggestedContactWindow": "3:00 PM – 5:00 PM"
    },
    "notes": [
      {
        "id": "note-0",
        "text": "Interested in Home Loan, wants pre-approval letter.",
        "date": "2026-07-03",
        "author": "Fatima Sheikh"
      }
    ],
    "priority": 2,
    "actionType": "Send Offer",
    "enteredBuyingWindow": false,
    "lastContact": "2026-06-21",
    "phone": "+91 71830 68030",
    "email": "kirti.kumar@examplemail.in"
  },
  {
    "id": "CUST-1007",
    "name": "Shreya Pillai",
    "age": 50,
    "avatarColor": "#7C3AED",
    "city": "Mumbai",
    "branch": "Bandra Kurla Complex Branch",
    "occupation": "Senior Software Engineer",
    "segment": "Salaried",
    "relationshipManager": "Fatima Sheikh",
    "relationshipYears": 11,
    "relationshipValue": "Medium",
    "riskCategory": "Moderate Risk",
    "monthlyIncome": 265000,
    "currentEMI": 61500,
    "disposableIncome": 110750,
    "creditScore": 739,
    "scores": {
      "intent": 91,
      "need": 52,
      "capacity": 86,
      "timing": 86,
      "trust": 66
    },
    "lri": 76,
    "intentScore": 91,
    "needScore": 52,
    "capacityScore": 86,
    "timingScore": 86,
    "recommendedProduct": "Education Loan",
    "recommendedAmount": 950000,
    "expectedAcceptance": 82,
    "recommendationConfidence": 87,
    "evidenceStrength": "Strong",
    "evidence": [
      {
        "label": "Low Existing Leverage",
        "positive": true
      },
      {
        "label": "Healthy Savings",
        "positive": true
      },
      {
        "label": "FD Liquidation Pattern",
        "positive": true
      },
      {
        "label": "Stable Salary",
        "positive": true
      }
    ],
    "persona": "Education Planner",
    "personaConfidence": 75,
    "personaCharacteristics": [
      "Payments to university or exam-coaching institutes",
      "Foreign currency remittance enquiries",
      "Dependent nearing college admission age",
      "Fixed-deposit liquidation pattern"
    ],
    "personaReasoning": "Behavioural and transaction signals over the last 90 days consistently match the Education Planner profile.",
    "financialDNA": {
      "incomeStability": 78,
      "savingsHabit": 79,
      "repaymentBehaviour": 84,
      "spendingDiscipline": 83,
      "financialHealth": 89,
      "homeBuyingIntent": 26,
      "loanReadiness": 59
    },
    "financialTwin": {
      "income": 265000,
      "expenses": 125279,
      "savings": 51132,
      "assets": 6625000,
      "liabilities": 1968000,
      "disposableIncome": 78221,
      "cashFlow": 78221,
      "netWorth": 4657000,
      "monthlyTrend": [
        {
          "month": "Feb",
          "income": 270727,
          "expenses": 128296,
          "savings": 36931
        },
        {
          "month": "Mar",
          "income": 259971,
          "expenses": 117969,
          "savings": 38053
        },
        {
          "month": "Apr",
          "income": 269772,
          "expenses": 119227,
          "savings": 38985
        },
        {
          "month": "May",
          "income": 258948,
          "expenses": 120888,
          "savings": 41457
        },
        {
          "month": "Jun",
          "income": 263856,
          "expenses": 118067,
          "savings": 43225
        },
        {
          "month": "Jul",
          "income": 272589,
          "expenses": 118157,
          "savings": 44134
        }
      ]
    },
    "timeline": [
      {
        "id": "evt-0",
        "label": "Salary Credited",
        "icon": "salary",
        "date": "2026-06-08",
        "description": "Monthly salary of ₹61,000 credited as usual."
      },
      {
        "id": "evt-1",
        "label": "Coaching Institute Payment",
        "icon": "education",
        "date": "2026-05-19",
        "description": "Payment made to a competitive-exam coaching institute."
      },
      {
        "id": "evt-2",
        "label": "FD Partial Liquidation",
        "icon": "savings",
        "date": "2026-05-13",
        "description": "Partial liquidation of fixed deposit for admission costs."
      },
      {
        "id": "evt-3",
        "label": "University Fee Enquiry",
        "icon": "education",
        "date": "2026-05-01",
        "description": "Foreign remittance enquiry raised for tuition fees."
      },
      {
        "id": "evt-4",
        "label": "Opportunity Identified",
        "icon": "opportunity",
        "date": "2026-04-29",
        "description": "FinSight flagged an Education Loan opportunity."
      }
    ],
    "loanHistory": [
      {
        "product": "Personal Loan",
        "amount": 1355000,
        "status": "Active",
        "startDate": "2023-08-27",
        "emi": 34700
      },
      {
        "product": "Auto Loan",
        "amount": 2295000,
        "status": "Prepaid",
        "startDate": "2024-10-25",
        "emi": 36400
      }
    ],
    "digitalBehaviour": {
      "emiCalculatorUsage": 4,
      "loanPageVisits": 3,
      "offerClicks": 5,
      "appLogins30d": 43,
      "lastActiveDaysAgo": 5
    },
    "relationshipInsights": [
      {
        "id": "ins-0",
        "text": "Shreya has made payments to a competitive exam coaching institute."
      },
      {
        "id": "ins-1",
        "text": "A partial fixed-deposit liquidation aligns with admission timelines."
      },
      {
        "id": "ins-2",
        "text": "Foreign remittance enquiries suggest interest in overseas education."
      },
      {
        "id": "ins-3",
        "text": "Strong repayment capacity supports an education loan offer."
      }
    ],
    "nextBestAction": {
      "headline": "Offer ₹10L Education Loan",
      "bullets": [
        "Interest Rate 10%",
        "Expected Acceptance 82%"
      ],
      "reason": "Coaching-institute payments and FD liquidation suggest an upcoming admission.",
      "interestRate": 10,
      "expectedAcceptance": 82,
      "suggestedContactWindow": "3:00 PM – 5:00 PM"
    },
    "notes": [
      {
        "id": "note-0",
        "text": "Requested a branch visit next week.",
        "date": "2026-07-06",
        "author": "Fatima Sheikh"
      },
      {
        "id": "note-1",
        "text": "Asked about balance transfer options from current lender.",
        "date": "2026-07-01",
        "author": "Fatima Sheikh"
      },
      {
        "id": "note-2",
        "text": "Spouse is co-applicant; income clubbing required.",
        "date": "2026-07-06",
        "author": "Fatima Sheikh"
      }
    ],
    "priority": 2,
    "actionType": "Send Offer",
    "enteredBuyingWindow": false,
    "lastContact": "2026-06-23",
    "phone": "+91 73154 40758",
    "email": "shreya.pillai@examplemail.in"
  },
  {
    "id": "CUST-1010",
    "name": "Isha Menon",
    "age": 48,
    "avatarColor": "#2563EB",
    "city": "Chennai",
    "branch": "T. Nagar Branch",
    "occupation": "Data Analyst",
    "segment": "Salaried",
    "relationshipManager": "Sarah Thomas",
    "relationshipYears": 6,
    "relationshipValue": "Medium",
    "riskCategory": "Moderate Risk",
    "monthlyIncome": 306000,
    "currentEMI": 60500,
    "disposableIncome": 138400,
    "creditScore": 746,
    "scores": {
      "intent": 94,
      "need": 52,
      "capacity": 80,
      "timing": 87,
      "trust": 65
    },
    "lri": 76,
    "intentScore": 94,
    "needScore": 52,
    "capacityScore": 80,
    "timingScore": 87,
    "recommendedProduct": "Auto Loan",
    "recommendedAmount": 1600000,
    "expectedAcceptance": 70,
    "recommendationConfidence": 78,
    "evidenceStrength": "Moderate",
    "evidence": [
      {
        "label": "Consistent EMI History",
        "positive": true
      },
      {
        "label": "Healthy Savings",
        "positive": true
      },
      {
        "label": "Showroom Payment Detected",
        "positive": true
      },
      {
        "label": "Stable Salary",
        "positive": true
      },
      {
        "label": "Existing Loan Near Closure",
        "positive": true
      }
    ],
    "persona": "Vehicle Upgrader",
    "personaConfidence": 73,
    "personaCharacteristics": [
      "Regular showroom and dealership payments",
      "Existing vehicle loan nearing closure",
      "Consistent EMI repayment discipline",
      "Rising disposable income"
    ],
    "personaReasoning": "Behavioural and transaction signals over the last 90 days consistently match the Vehicle Upgrader profile.",
    "financialDNA": {
      "incomeStability": 66,
      "savingsHabit": 63,
      "repaymentBehaviour": 95,
      "spendingDiscipline": 60,
      "financialHealth": 87,
      "homeBuyingIntent": 48,
      "loanReadiness": 88
    },
    "financialTwin": {
      "income": 306000,
      "expenses": 128283,
      "savings": 49049,
      "assets": 10404000,
      "liabilities": 2904000,
      "disposableIncome": 117217,
      "cashFlow": 117217,
      "netWorth": 7500000,
      "monthlyTrend": [
        {
          "month": "Feb",
          "income": 300511,
          "expenses": 132741,
          "savings": 34363
        },
        {
          "month": "Mar",
          "income": 305367,
          "expenses": 130031,
          "savings": 34082
        },
        {
          "month": "Apr",
          "income": 309721,
          "expenses": 122461,
          "savings": 34300
        },
        {
          "month": "May",
          "income": 306270,
          "expenses": 128991,
          "savings": 34620
        },
        {
          "month": "Jun",
          "income": 313407,
          "expenses": 127267,
          "savings": 34349
        },
        {
          "month": "Jul",
          "income": 301922,
          "expenses": 133060,
          "savings": 35983
        }
      ]
    },
    "timeline": [
      {
        "id": "evt-0",
        "label": "Salary Credited",
        "icon": "salary",
        "date": "2026-06-15",
        "description": "Monthly salary of ₹97,000 credited as usual."
      },
      {
        "id": "evt-1",
        "label": "Showroom Payment",
        "icon": "vehicle",
        "date": "2026-05-31",
        "description": "Token payment made to an automobile dealership."
      },
      {
        "id": "evt-2",
        "label": "Existing Loan Nearing Closure",
        "icon": "emi",
        "date": "2026-05-11",
        "description": "Current auto loan has 2 EMIs remaining before closure."
      },
      {
        "id": "evt-3",
        "label": "Savings Increased",
        "icon": "savings",
        "date": "2026-05-02",
        "description": "Savings grew steadily, supporting a down payment."
      },
      {
        "id": "evt-4",
        "label": "EMI Calculator Usage",
        "icon": "emi",
        "date": "2026-04-22",
        "description": "Checked auto-loan EMI calculator on 3 separate visits."
      },
      {
        "id": "evt-5",
        "label": "Opportunity Identified",
        "icon": "opportunity",
        "date": "2026-04-18",
        "description": "FinSight flagged a Vehicle Upgrade opportunity."
      }
    ],
    "loanHistory": [
      {
        "product": "Education Loan",
        "amount": 1070000,
        "status": "Active",
        "startDate": "2021-05-01",
        "emi": 24900
      },
      {
        "product": "Personal Loan",
        "amount": 390000,
        "status": "Closed",
        "startDate": "2020-04-27",
        "emi": 8300
      }
    ],
    "digitalBehaviour": {
      "emiCalculatorUsage": 1,
      "loanPageVisits": 6,
      "offerClicks": 4,
      "appLogins30d": 24,
      "lastActiveDaysAgo": 2
    },
    "relationshipInsights": [
      {
        "id": "ins-0",
        "text": "Isha has an active auto loan nearing final settlement."
      },
      {
        "id": "ins-1",
        "text": "Recent dealership payments suggest an upcoming vehicle purchase."
      },
      {
        "id": "ins-2",
        "text": "EMI repayment history has been consistent for 3+ years."
      },
      {
        "id": "ins-3",
        "text": "Disposable income has improved after a recent increment."
      }
    ],
    "nextBestAction": {
      "headline": "Offer ₹16.0L Auto Loan",
      "bullets": [
        "Interest Rate 9.700000000000001%",
        "Expected Acceptance 70%"
      ],
      "reason": "Existing auto loan is nearing closure and dealership activity signals a new purchase.",
      "interestRate": 9.700000000000001,
      "expectedAcceptance": 70,
      "suggestedContactWindow": "9:30 AM – 12:00 PM"
    },
    "notes": [
      {
        "id": "note-0",
        "text": "Spouse is co-applicant; income clubbing required.",
        "date": "2026-07-06",
        "author": "Sarah Thomas"
      },
      {
        "id": "note-1",
        "text": "Requested a branch visit next week.",
        "date": "2026-07-01",
        "author": "Sarah Thomas"
      },
      {
        "id": "note-2",
        "text": "Interested in Home Loan, wants pre-approval letter.",
        "date": "2026-07-02",
        "author": "Sarah Thomas"
      }
    ],
    "priority": 2,
    "actionType": "Send Offer",
    "enteredBuyingWindow": false,
    "lastContact": "2026-06-28",
    "phone": "+91 96528 70861",
    "email": "isha.menon@examplemail.in"
  },
  {
    "id": "CUST-1012",
    "name": "Suresh Chopra",
    "age": 39,
    "avatarColor": "#F59E0B",
    "city": "Mumbai",
    "branch": "Andheri West Branch",
    "occupation": "Investment Advisor",
    "segment": "Professional",
    "relationshipManager": "Rohit Malhotra",
    "relationshipYears": 5,
    "relationshipValue": "Medium",
    "riskCategory": "Elevated Risk",
    "monthlyIncome": 144000,
    "currentEMI": 19500,
    "disposableIncome": 74100,
    "creditScore": 696,
    "scores": {
      "intent": 64,
      "need": 88,
      "capacity": 94,
      "timing": 58,
      "trust": 69
    },
    "lri": 75,
    "intentScore": 64,
    "needScore": 88,
    "capacityScore": 94,
    "timingScore": 58,
    "recommendedProduct": "Home Loan",
    "recommendedAmount": 3205000,
    "expectedAcceptance": 75,
    "recommendationConfidence": 79,
    "evidenceStrength": "Moderate",
    "evidence": [
      {
        "label": "Property Registration",
        "positive": true
      },
      {
        "label": "Builder Payment Detected",
        "positive": true
      },
      {
        "label": "Healthy Savings",
        "positive": true
      },
      {
        "label": "Rising Credit Score",
        "positive": true
      },
      {
        "label": "Stable Salary",
        "positive": true
      }
    ],
    "persona": "Dream Home Buyer",
    "personaConfidence": 74,
    "personaCharacteristics": [
      "Frequently checks home loan eligibility",
      "Stable salary credits for 5+ years",
      "Recent builder or property-registration payments",
      "Healthy and rising savings balance"
    ],
    "personaReasoning": "Behavioural and transaction signals over the last 90 days consistently match the Dream Home Buyer profile.",
    "financialDNA": {
      "incomeStability": 75,
      "savingsHabit": 80,
      "repaymentBehaviour": 67,
      "spendingDiscipline": 51,
      "financialHealth": 79,
      "homeBuyingIntent": 81,
      "loanReadiness": 60
    },
    "financialTwin": {
      "income": 144000,
      "expenses": 47745,
      "savings": 39278,
      "assets": 6912000,
      "liabilities": 799500,
      "disposableIncome": 76755,
      "cashFlow": 76755,
      "netWorth": 6112500,
      "monthlyTrend": [
        {
          "month": "Feb",
          "income": 147097,
          "expenses": 45127,
          "savings": 28951
        },
        {
          "month": "Mar",
          "income": 141617,
          "expenses": 50432,
          "savings": 29077
        },
        {
          "month": "Apr",
          "income": 141235,
          "expenses": 48412,
          "savings": 30616
        },
        {
          "month": "May",
          "income": 142514,
          "expenses": 48875,
          "savings": 31407
        },
        {
          "month": "Jun",
          "income": 141080,
          "expenses": 45605,
          "savings": 31895
        },
        {
          "month": "Jul",
          "income": 145477,
          "expenses": 47461,
          "savings": 32651
        }
      ]
    },
    "timeline": [
      {
        "id": "evt-0",
        "label": "Salary Credited",
        "icon": "salary",
        "date": "2026-06-11",
        "description": "Monthly salary of ₹1,03,000 credited as usual."
      },
      {
        "id": "evt-1",
        "label": "Savings Increased",
        "icon": "savings",
        "date": "2026-05-06",
        "description": "Savings account balance grew by 31% over 3 months."
      },
      {
        "id": "evt-2",
        "label": "Builder Payment",
        "icon": "builder",
        "date": "2026-04-16",
        "description": "Payment of ₹15,00,000 made to a real-estate developer."
      },
      {
        "id": "evt-3",
        "label": "Property Registration",
        "icon": "property",
        "date": "2026-03-27",
        "description": "Stamp duty payment detected, indicating property registration."
      },
      {
        "id": "evt-4",
        "label": "Furniture Purchase",
        "icon": "furniture",
        "date": "2026-03-09",
        "description": "Large furniture and home-interior purchases recorded."
      },
      {
        "id": "evt-5",
        "label": "EMI Calculator Usage",
        "icon": "emi",
        "date": "2026-03-05",
        "description": "Used the home loan EMI calculator on the mobile app 4 times."
      },
      {
        "id": "evt-6",
        "label": "Opportunity Identified",
        "icon": "opportunity",
        "date": "2026-02-27",
        "description": "FinSight flagged a high-confidence Home Loan opportunity."
      }
    ],
    "loanHistory": [],
    "digitalBehaviour": {
      "emiCalculatorUsage": 0,
      "loanPageVisits": 6,
      "offerClicks": 2,
      "appLogins30d": 18,
      "lastActiveDaysAgo": 0
    },
    "relationshipInsights": [
      {
        "id": "ins-0",
        "text": "Suresh has maintained salary credits for 5 years."
      },
      {
        "id": "ins-1",
        "text": "Savings have increased steadily over the last two quarters."
      },
      {
        "id": "ins-2",
        "text": "Frequently checks Home Loan eligibility on the mobile app."
      },
      {
        "id": "ins-3",
        "text": "Likely planning a first home purchase within 90 days."
      },
      {
        "id": "ins-4",
        "text": "Strong cross-sell opportunity for home insurance and interiors financing."
      }
    ],
    "nextBestAction": {
      "headline": "Offer ₹32L Home Loan",
      "bullets": [
        "Interest Rate 8.8%",
        "Expected Acceptance 75%"
      ],
      "reason": "Customer recently entered the buying window after a property registration payment.",
      "interestRate": 8.8,
      "expectedAcceptance": 75,
      "suggestedContactWindow": "3:00 PM – 5:00 PM"
    },
    "notes": [
      {
        "id": "note-0",
        "text": "Spouse is co-applicant; income clubbing required.",
        "date": "2026-07-05",
        "author": "Rohit Malhotra"
      },
      {
        "id": "note-1",
        "text": "Prefers communication over WhatsApp.",
        "date": "2026-07-01",
        "author": "Rohit Malhotra"
      },
      {
        "id": "note-2",
        "text": "Wants to compare fixed vs floating interest rates.",
        "date": "2026-07-04",
        "author": "Rohit Malhotra"
      }
    ],
    "priority": 2,
    "actionType": "Send Offer",
    "enteredBuyingWindow": false,
    "lastContact": "2026-06-22",
    "phone": "+91 84389 56612",
    "email": "suresh.chopra@examplemail.in"
  },
  {
    "id": "CUST-1018",
    "name": "Divya Pillai",
    "age": 53,
    "avatarColor": "#14B8A6",
    "city": "Delhi",
    "branch": "Connaught Place Branch",
    "occupation": "Senior Software Engineer",
    "segment": "Salaried",
    "relationshipManager": "Sarah Thomas",
    "relationshipYears": 4,
    "relationshipValue": "Medium",
    "riskCategory": "Moderate Risk",
    "monthlyIncome": 203000,
    "currentEMI": 23000,
    "disposableIncome": 108950,
    "creditScore": 731,
    "scores": {
      "intent": 76,
      "need": 48,
      "capacity": 93,
      "timing": 73,
      "trust": 79
    },
    "lri": 74,
    "intentScore": 76,
    "needScore": 48,
    "capacityScore": 93,
    "timingScore": 73,
    "recommendedProduct": "Business Loan",
    "recommendedAmount": 2980000,
    "expectedAcceptance": 81,
    "recommendationConfidence": 86,
    "evidenceStrength": "Strong",
    "evidence": [
      {
        "label": "Strong Vendor Payment Volume",
        "positive": true
      },
      {
        "label": "Low Existing Leverage",
        "positive": true
      },
      {
        "label": "Healthy Current Account Balance",
        "positive": true
      },
      {
        "label": "Rising Turnover",
        "positive": true
      }
    ],
    "persona": "Business Growth Seeker",
    "personaConfidence": 65,
    "personaCharacteristics": [
      "Growing current-account transaction volumes",
      "Recent GST and vendor payment spikes",
      "Seeking working-capital or expansion funding",
      "Multiple supplier disbursements"
    ],
    "personaReasoning": "Behavioural and transaction signals over the last 90 days consistently match the Business Growth Seeker profile.",
    "financialDNA": {
      "incomeStability": 69,
      "savingsHabit": 68,
      "repaymentBehaviour": 97,
      "spendingDiscipline": 69,
      "financialHealth": 85,
      "homeBuyingIntent": 40,
      "loanReadiness": 79
    },
    "financialTwin": {
      "income": 203000,
      "expenses": 66801,
      "savings": 48194,
      "assets": 9541000,
      "liabilities": 1311000,
      "disposableIncome": 113199,
      "cashFlow": 113199,
      "netWorth": 8230000,
      "monthlyTrend": [
        {
          "month": "Feb",
          "income": 205650,
          "expenses": 68522,
          "savings": 36008
        },
        {
          "month": "Mar",
          "income": 198432,
          "expenses": 64538,
          "savings": 36289
        },
        {
          "month": "Apr",
          "income": 199474,
          "expenses": 70518,
          "savings": 38620
        },
        {
          "month": "May",
          "income": 200485,
          "expenses": 64070,
          "savings": 40651
        },
        {
          "month": "Jun",
          "income": 205703,
          "expenses": 70608,
          "savings": 43242
        },
        {
          "month": "Jul",
          "income": 208261,
          "expenses": 70142,
          "savings": 46014
        }
      ]
    },
    "timeline": [
      {
        "id": "evt-0",
        "label": "Salary Credited",
        "icon": "salary",
        "date": "2026-06-23",
        "description": "Proprietor drawings credited from business current account."
      },
      {
        "id": "evt-1",
        "label": "Vendor Payments Spiked",
        "icon": "business",
        "date": "2026-06-11",
        "description": "Vendor and supplier payments rose by 20% quarter on quarter."
      },
      {
        "id": "evt-2",
        "label": "GST Payment Increase",
        "icon": "business",
        "date": "2026-05-27",
        "description": "GST remittance increased, indicating higher turnover."
      },
      {
        "id": "evt-3",
        "label": "Working Capital Enquiry",
        "icon": "emi",
        "date": "2026-05-15",
        "description": "Enquired about working-capital limit via net banking."
      },
      {
        "id": "evt-4",
        "label": "Opportunity Identified",
        "icon": "opportunity",
        "date": "2026-05-12",
        "description": "FinSight flagged a Business Expansion Loan opportunity."
      }
    ],
    "loanHistory": [
      {
        "product": "Education Loan",
        "amount": 750000,
        "status": "Closed",
        "startDate": "2023-12-26",
        "emi": 11700
      },
      {
        "product": "Home Loan",
        "amount": 3835000,
        "status": "Prepaid",
        "startDate": "2024-10-24",
        "emi": 61900
      }
    ],
    "digitalBehaviour": {
      "emiCalculatorUsage": 2,
      "loanPageVisits": 3,
      "offerClicks": 1,
      "appLogins30d": 36,
      "lastActiveDaysAgo": 2
    },
    "relationshipInsights": [
      {
        "id": "ins-0",
        "text": "Divya's business current account shows rising transaction volume."
      },
      {
        "id": "ins-1",
        "text": "Vendor and supplier payments have grown quarter on quarter."
      },
      {
        "id": "ins-2",
        "text": "GST remittances indicate healthy revenue growth."
      },
      {
        "id": "ins-3",
        "text": "Working-capital enquiry suggests near-term expansion plans."
      }
    ],
    "nextBestAction": {
      "headline": "Offer ₹30L Business Loan",
      "bullets": [
        "Interest Rate 10.600000000000001%",
        "Expected Acceptance 81%"
      ],
      "reason": "Rising vendor payments and GST remittances indicate a working-capital need.",
      "interestRate": 10.600000000000001,
      "expectedAcceptance": 81,
      "suggestedContactWindow": "10:00 AM – 1:00 PM"
    },
    "notes": [
      {
        "id": "note-0",
        "text": "First-time home buyer, needs guidance on documentation.",
        "date": "2026-07-01",
        "author": "Sarah Thomas"
      },
      {
        "id": "note-1",
        "text": "Requested a branch visit next week.",
        "date": "2026-07-05",
        "author": "Sarah Thomas"
      },
      {
        "id": "note-2",
        "text": "Asked about balance transfer options from current lender.",
        "date": "2026-07-05",
        "author": "Sarah Thomas"
      }
    ],
    "priority": 2,
    "actionType": "Send Offer",
    "enteredBuyingWindow": false,
    "lastContact": "2026-06-15",
    "phone": "+91 96049 10854",
    "email": "divya.pillai@examplemail.in"
  },
  {
    "id": "CUST-1013",
    "name": "Divya Iyer",
    "age": 35,
    "avatarColor": "#14B8A6",
    "city": "Mumbai",
    "branch": "Bandra Kurla Complex Branch",
    "occupation": "HR Manager",
    "segment": "Salaried",
    "relationshipManager": "Meenakshi Iyer",
    "relationshipYears": 3,
    "relationshipValue": "Medium",
    "riskCategory": "Low Risk",
    "monthlyIncome": 287000,
    "currentEMI": 53000,
    "disposableIncome": 133550,
    "creditScore": 806,
    "scores": {
      "intent": 88,
      "need": 60,
      "capacity": 69,
      "timing": 60,
      "trust": 87
    },
    "lri": 73,
    "intentScore": 88,
    "needScore": 60,
    "capacityScore": 69,
    "timingScore": 60,
    "recommendedProduct": "Auto Loan",
    "recommendedAmount": 1385000,
    "expectedAcceptance": 81,
    "recommendationConfidence": 82,
    "evidenceStrength": "Moderate",
    "evidence": [
      {
        "label": "Consistent EMI History",
        "positive": true
      },
      {
        "label": "Existing Loan Near Closure",
        "positive": true
      },
      {
        "label": "Healthy Savings",
        "positive": true
      },
      {
        "label": "Showroom Payment Detected",
        "positive": true
      },
      {
        "label": "Stable Salary",
        "positive": true
      }
    ],
    "persona": "Vehicle Upgrader",
    "personaConfidence": 81,
    "personaCharacteristics": [
      "Regular showroom and dealership payments",
      "Existing vehicle loan nearing closure",
      "Consistent EMI repayment discipline",
      "Rising disposable income"
    ],
    "personaReasoning": "Behavioural and transaction signals over the last 90 days consistently match the Vehicle Upgrader profile.",
    "financialDNA": {
      "incomeStability": 68,
      "savingsHabit": 51,
      "repaymentBehaviour": 99,
      "spendingDiscipline": 86,
      "financialHealth": 79,
      "homeBuyingIntent": 23,
      "loanReadiness": 79
    },
    "financialTwin": {
      "income": 287000,
      "expenses": 121882,
      "savings": 80352,
      "assets": 8036000,
      "liabilities": 3180000,
      "disposableIncome": 112118,
      "cashFlow": 112118,
      "netWorth": 4856000,
      "monthlyTrend": [
        {
          "month": "Feb",
          "income": 278935,
          "expenses": 125716,
          "savings": 56013
        },
        {
          "month": "Mar",
          "income": 281268,
          "expenses": 120552,
          "savings": 56429
        },
        {
          "month": "Apr",
          "income": 290250,
          "expenses": 126505,
          "savings": 55944
        },
        {
          "month": "May",
          "income": 283958,
          "expenses": 127594,
          "savings": 58480
        },
        {
          "month": "Jun",
          "income": 280220,
          "expenses": 118964,
          "savings": 61706
        },
        {
          "month": "Jul",
          "income": 291747,
          "expenses": 119673,
          "savings": 64890
        }
      ]
    },
    "timeline": [
      {
        "id": "evt-0",
        "label": "Salary Credited",
        "icon": "salary",
        "date": "2026-06-18",
        "description": "Monthly salary of ₹1,33,000 credited as usual."
      },
      {
        "id": "evt-1",
        "label": "Showroom Payment",
        "icon": "vehicle",
        "date": "2026-05-29",
        "description": "Token payment made to an automobile dealership."
      },
      {
        "id": "evt-2",
        "label": "Existing Loan Nearing Closure",
        "icon": "emi",
        "date": "2026-05-17",
        "description": "Current auto loan has 2 EMIs remaining before closure."
      },
      {
        "id": "evt-3",
        "label": "Savings Increased",
        "icon": "savings",
        "date": "2026-05-08",
        "description": "Savings grew steadily, supporting a down payment."
      },
      {
        "id": "evt-4",
        "label": "EMI Calculator Usage",
        "icon": "emi",
        "date": "2026-04-28",
        "description": "Checked auto-loan EMI calculator on 3 separate visits."
      },
      {
        "id": "evt-5",
        "label": "Opportunity Identified",
        "icon": "opportunity",
        "date": "2026-04-25",
        "description": "FinSight flagged a Vehicle Upgrade opportunity."
      }
    ],
    "loanHistory": [
      {
        "product": "Gold Loan",
        "amount": 4495000,
        "status": "Closed",
        "startDate": "2023-08-05",
        "emi": 64200
      },
      {
        "product": "Auto Loan",
        "amount": 1190000,
        "status": "Prepaid",
        "startDate": "2019-06-11",
        "emi": 29800
      }
    ],
    "digitalBehaviour": {
      "emiCalculatorUsage": 2,
      "loanPageVisits": 5,
      "offerClicks": 1,
      "appLogins30d": 32,
      "lastActiveDaysAgo": 4
    },
    "relationshipInsights": [
      {
        "id": "ins-0",
        "text": "Divya has an active auto loan nearing final settlement."
      },
      {
        "id": "ins-1",
        "text": "Recent dealership payments suggest an upcoming vehicle purchase."
      },
      {
        "id": "ins-2",
        "text": "EMI repayment history has been consistent for 3+ years."
      },
      {
        "id": "ins-3",
        "text": "Disposable income has improved after a recent increment."
      }
    ],
    "nextBestAction": {
      "headline": "Offer ₹13.8L Auto Loan",
      "bullets": [
        "Interest Rate 9.700000000000001%",
        "Expected Acceptance 81%"
      ],
      "reason": "Existing auto loan is nearing closure and dealership activity signals a new purchase.",
      "interestRate": 9.700000000000001,
      "expectedAcceptance": 81,
      "suggestedContactWindow": "10:00 AM – 1:00 PM"
    },
    "notes": [
      {
        "id": "note-0",
        "text": "First-time home buyer, needs guidance on documentation.",
        "date": "2026-07-02",
        "author": "Meenakshi Iyer"
      },
      {
        "id": "note-1",
        "text": "Interested in Home Loan, wants pre-approval letter.",
        "date": "2026-07-07",
        "author": "Meenakshi Iyer"
      },
      {
        "id": "note-2",
        "text": "Wants to compare fixed vs floating interest rates.",
        "date": "2026-07-03",
        "author": "Meenakshi Iyer"
      }
    ],
    "priority": 2,
    "actionType": "Send Offer",
    "enteredBuyingWindow": false,
    "lastContact": "2026-06-24",
    "phone": "+91 88709 99850",
    "email": "divya.iyer@examplemail.in"
  },
  {
    "id": "CUST-1006",
    "name": "Rahul Rao",
    "age": 35,
    "avatarColor": "#2563EB",
    "city": "Hyderabad",
    "branch": "Banjara Hills Branch",
    "occupation": "Manufacturing Business Owner",
    "segment": "Business Owner",
    "relationshipManager": "Aditya Rao",
    "relationshipYears": 1,
    "relationshipValue": "Medium",
    "riskCategory": "Moderate Risk",
    "monthlyIncome": 274000,
    "currentEMI": 76000,
    "disposableIncome": 102100,
    "creditScore": 722,
    "scores": {
      "intent": 85,
      "need": 93,
      "capacity": 53,
      "timing": 41,
      "trust": 86
    },
    "lri": 72,
    "intentScore": 85,
    "needScore": 93,
    "capacityScore": 53,
    "timingScore": 41,
    "recommendedProduct": "Auto Loan",
    "recommendedAmount": 690000,
    "expectedAcceptance": 66,
    "recommendationConfidence": 71,
    "evidenceStrength": "Moderate",
    "evidence": [
      {
        "label": "Showroom Payment Detected",
        "positive": true
      },
      {
        "label": "Healthy Savings",
        "positive": true
      },
      {
        "label": "Existing Loan Near Closure",
        "positive": true
      },
      {
        "label": "Consistent EMI History",
        "positive": true
      }
    ],
    "persona": "Vehicle Upgrader",
    "personaConfidence": 95,
    "personaCharacteristics": [
      "Regular showroom and dealership payments",
      "Existing vehicle loan nearing closure",
      "Consistent EMI repayment discipline",
      "Rising disposable income"
    ],
    "personaReasoning": "Behavioural and transaction signals over the last 90 days consistently match the Vehicle Upgrader profile.",
    "financialDNA": {
      "incomeStability": 81,
      "savingsHabit": 61,
      "repaymentBehaviour": 89,
      "spendingDiscipline": 68,
      "financialHealth": 69,
      "homeBuyingIntent": 19,
      "loanReadiness": 96
    },
    "financialTwin": {
      "income": 274000,
      "expenses": 96653,
      "savings": 46312,
      "assets": 5754000,
      "liabilities": 3496000,
      "disposableIncome": 101347,
      "cashFlow": 101347,
      "netWorth": 2258000,
      "monthlyTrend": [
        {
          "month": "Feb",
          "income": 269613,
          "expenses": 100639,
          "savings": 33272
        },
        {
          "month": "Mar",
          "income": 274792,
          "expenses": 101178,
          "savings": 33826
        },
        {
          "month": "Apr",
          "income": 281761,
          "expenses": 92446,
          "savings": 35969
        },
        {
          "month": "May",
          "income": 270350,
          "expenses": 95942,
          "savings": 37659
        },
        {
          "month": "Jun",
          "income": 277450,
          "expenses": 96496,
          "savings": 37363
        },
        {
          "month": "Jul",
          "income": 278276,
          "expenses": 93875,
          "savings": 39690
        }
      ]
    },
    "timeline": [
      {
        "id": "evt-0",
        "label": "Salary Credited",
        "icon": "salary",
        "date": "2026-06-11",
        "description": "Monthly salary of ₹1,17,000 credited as usual."
      },
      {
        "id": "evt-1",
        "label": "Showroom Payment",
        "icon": "vehicle",
        "date": "2026-06-01",
        "description": "Token payment made to an automobile dealership."
      },
      {
        "id": "evt-2",
        "label": "Existing Loan Nearing Closure",
        "icon": "emi",
        "date": "2026-05-08",
        "description": "Current auto loan has 2 EMIs remaining before closure."
      },
      {
        "id": "evt-3",
        "label": "Savings Increased",
        "icon": "savings",
        "date": "2026-04-20",
        "description": "Savings grew steadily, supporting a down payment."
      },
      {
        "id": "evt-4",
        "label": "EMI Calculator Usage",
        "icon": "emi",
        "date": "2026-04-16",
        "description": "Checked auto-loan EMI calculator on 3 separate visits."
      },
      {
        "id": "evt-5",
        "label": "Opportunity Identified",
        "icon": "opportunity",
        "date": "2026-04-12",
        "description": "FinSight flagged a Vehicle Upgrade opportunity."
      }
    ],
    "loanHistory": [
      {
        "product": "Loan Against Property",
        "amount": 875000,
        "status": "Active",
        "startDate": "2019-05-15",
        "emi": 13900
      },
      {
        "product": "Gold Loan",
        "amount": 1555000,
        "status": "Prepaid",
        "startDate": "2019-03-02",
        "emi": 25500
      },
      {
        "product": "Personal Loan",
        "amount": 2835000,
        "status": "Active",
        "startDate": "2021-01-09",
        "emi": 51500
      }
    ],
    "digitalBehaviour": {
      "emiCalculatorUsage": 5,
      "loanPageVisits": 4,
      "offerClicks": 5,
      "appLogins30d": 26,
      "lastActiveDaysAgo": 5
    },
    "relationshipInsights": [
      {
        "id": "ins-0",
        "text": "Rahul has an active auto loan nearing final settlement."
      },
      {
        "id": "ins-1",
        "text": "Recent dealership payments suggest an upcoming vehicle purchase."
      },
      {
        "id": "ins-2",
        "text": "EMI repayment history has been consistent for 3+ years."
      },
      {
        "id": "ins-3",
        "text": "Disposable income has improved after a recent increment."
      }
    ],
    "nextBestAction": {
      "headline": "Offer ₹6.9L Auto Loan",
      "bullets": [
        "Interest Rate 9.700000000000001%",
        "Expected Acceptance 66%"
      ],
      "reason": "Existing auto loan is nearing closure and dealership activity signals a new purchase.",
      "interestRate": 9.700000000000001,
      "expectedAcceptance": 66,
      "suggestedContactWindow": "11:00 AM – 2:00 PM"
    },
    "notes": [
      {
        "id": "note-0",
        "text": "Requested a branch visit next week.",
        "date": "2026-07-02",
        "author": "Aditya Rao"
      }
    ],
    "priority": 2,
    "actionType": "Send Offer",
    "enteredBuyingWindow": false,
    "lastContact": "2026-06-21",
    "phone": "+91 80729 11940",
    "email": "rahul.rao@examplemail.in"
  },
  {
    "id": "CUST-1014",
    "name": "Pooja Pillai",
    "age": 35,
    "avatarColor": "#F59E0B",
    "city": "Gurugram",
    "branch": "Cyber City Branch",
    "occupation": "Senior Software Engineer",
    "segment": "Salaried",
    "relationshipManager": "Sarah Thomas",
    "relationshipYears": 5,
    "relationshipValue": "Medium",
    "riskCategory": "Low Risk",
    "monthlyIncome": 316000,
    "currentEMI": 40500,
    "disposableIncome": 164900,
    "creditScore": 791,
    "scores": {
      "intent": 90,
      "need": 87,
      "capacity": 57,
      "timing": 43,
      "trust": 84
    },
    "lri": 72,
    "intentScore": 90,
    "needScore": 87,
    "capacityScore": 57,
    "timingScore": 43,
    "recommendedProduct": "Education Loan",
    "recommendedAmount": 1555000,
    "expectedAcceptance": 67,
    "recommendationConfidence": 73,
    "evidenceStrength": "Moderate",
    "evidence": [
      {
        "label": "Coaching Institute Payment",
        "positive": true
      },
      {
        "label": "Low Existing Leverage",
        "positive": true
      },
      {
        "label": "FD Liquidation Pattern",
        "positive": true
      },
      {
        "label": "Healthy Savings",
        "positive": true
      }
    ],
    "persona": "Education Planner",
    "personaConfidence": 94,
    "personaCharacteristics": [
      "Payments to university or exam-coaching institutes",
      "Foreign currency remittance enquiries",
      "Dependent nearing college admission age",
      "Fixed-deposit liquidation pattern"
    ],
    "personaReasoning": "Behavioural and transaction signals over the last 90 days consistently match the Education Planner profile.",
    "financialDNA": {
      "incomeStability": 82,
      "savingsHabit": 70,
      "repaymentBehaviour": 84,
      "spendingDiscipline": 60,
      "financialHealth": 74,
      "homeBuyingIntent": 43,
      "loanReadiness": 84
    },
    "financialTwin": {
      "income": 316000,
      "expenses": 106735,
      "savings": 86398,
      "assets": 9480000,
      "liabilities": 2227500,
      "disposableIncome": 168765,
      "cashFlow": 168765,
      "netWorth": 7252500,
      "monthlyTrend": [
        {
          "month": "Feb",
          "income": 314950,
          "expenses": 105418,
          "savings": 62248
        },
        {
          "month": "Mar",
          "income": 310465,
          "expenses": 112798,
          "savings": 62518
        },
        {
          "month": "Apr",
          "income": 310784,
          "expenses": 109311,
          "savings": 63403
        },
        {
          "month": "May",
          "income": 321691,
          "expenses": 103610,
          "savings": 63130
        },
        {
          "month": "Jun",
          "income": 314568,
          "expenses": 111622,
          "savings": 64248
        },
        {
          "month": "Jul",
          "income": 314824,
          "expenses": 110915,
          "savings": 67263
        }
      ]
    },
    "timeline": [
      {
        "id": "evt-0",
        "label": "Salary Credited",
        "icon": "salary",
        "date": "2026-06-21",
        "description": "Monthly salary of ₹1,38,000 credited as usual."
      },
      {
        "id": "evt-1",
        "label": "Coaching Institute Payment",
        "icon": "education",
        "date": "2026-05-28",
        "description": "Payment made to a competitive-exam coaching institute."
      },
      {
        "id": "evt-2",
        "label": "FD Partial Liquidation",
        "icon": "savings",
        "date": "2026-05-19",
        "description": "Partial liquidation of fixed deposit for admission costs."
      },
      {
        "id": "evt-3",
        "label": "University Fee Enquiry",
        "icon": "education",
        "date": "2026-05-07",
        "description": "Foreign remittance enquiry raised for tuition fees."
      },
      {
        "id": "evt-4",
        "label": "Opportunity Identified",
        "icon": "opportunity",
        "date": "2026-05-04",
        "description": "FinSight flagged an Education Loan opportunity."
      }
    ],
    "loanHistory": [
      {
        "product": "Gold Loan",
        "amount": 525000,
        "status": "Closed",
        "startDate": "2022-07-03",
        "emi": 11900
      },
      {
        "product": "Home Loan",
        "amount": 3790000,
        "status": "Closed",
        "startDate": "2019-05-03",
        "emi": 77300
      }
    ],
    "digitalBehaviour": {
      "emiCalculatorUsage": 4,
      "loanPageVisits": 1,
      "offerClicks": 3,
      "appLogins30d": 43,
      "lastActiveDaysAgo": 2
    },
    "relationshipInsights": [
      {
        "id": "ins-0",
        "text": "Pooja has made payments to a competitive exam coaching institute."
      },
      {
        "id": "ins-1",
        "text": "A partial fixed-deposit liquidation aligns with admission timelines."
      },
      {
        "id": "ins-2",
        "text": "Foreign remittance enquiries suggest interest in overseas education."
      },
      {
        "id": "ins-3",
        "text": "Strong repayment capacity supports an education loan offer."
      }
    ],
    "nextBestAction": {
      "headline": "Offer ₹16L Education Loan",
      "bullets": [
        "Interest Rate 10%",
        "Expected Acceptance 67%"
      ],
      "reason": "Coaching-institute payments and FD liquidation suggest an upcoming admission.",
      "interestRate": 10,
      "expectedAcceptance": 67,
      "suggestedContactWindow": "3:00 PM – 5:00 PM"
    },
    "notes": [
      {
        "id": "note-0",
        "text": "Prefers communication over WhatsApp.",
        "date": "2026-07-05",
        "author": "Sarah Thomas"
      }
    ],
    "priority": 2,
    "actionType": "Send Offer",
    "enteredBuyingWindow": false,
    "lastContact": "2026-06-29",
    "phone": "+91 90534 28621",
    "email": "pooja.pillai@examplemail.in"
  },
  {
    "id": "CUST-1004",
    "name": "Anand Mehta",
    "age": 36,
    "avatarColor": "#2563EB",
    "city": "Gurugram",
    "branch": "Cyber City Branch",
    "occupation": "Marketing Director",
    "segment": "Salaried",
    "relationshipManager": "Fatima Sheikh",
    "relationshipYears": 11,
    "relationshipValue": "Medium",
    "riskCategory": "Low Risk",
    "monthlyIncome": 140000,
    "currentEMI": 10000,
    "disposableIncome": 81000,
    "creditScore": 818,
    "scores": {
      "intent": 91,
      "need": 79,
      "capacity": 54,
      "timing": 60,
      "trust": 72
    },
    "lri": 71,
    "intentScore": 91,
    "needScore": 79,
    "capacityScore": 54,
    "timingScore": 60,
    "recommendedProduct": "Loan Against Property",
    "recommendedAmount": 8500000,
    "expectedAcceptance": 75,
    "recommendationConfidence": 71,
    "evidenceStrength": "Moderate",
    "evidence": [
      {
        "label": "Rising SIP Contribution",
        "positive": true
      },
      {
        "label": "Strong Disposable Income",
        "positive": true
      },
      {
        "label": "Low Leverage",
        "positive": true
      },
      {
        "label": "High Net Worth",
        "positive": true
      }
    ],
    "persona": "Wealth Builder",
    "personaConfidence": 92,
    "personaCharacteristics": [
      "Diversifying into mutual funds and equities",
      "Low leverage relative to strong assets",
      "High net worth with idle property equity",
      "Interested in investment-linked credit lines"
    ],
    "personaReasoning": "Behavioural and transaction signals over the last 90 days consistently match the Wealth Builder profile.",
    "financialDNA": {
      "incomeStability": 92,
      "savingsHabit": 64,
      "repaymentBehaviour": 99,
      "spendingDiscipline": 86,
      "financialHealth": 73,
      "homeBuyingIntent": 38,
      "loanReadiness": 72
    },
    "financialTwin": {
      "income": 140000,
      "expenses": 57538,
      "savings": 24789,
      "assets": 3500000,
      "liabilities": 590000,
      "disposableIncome": 72462,
      "cashFlow": 72462,
      "netWorth": 2910000,
      "monthlyTrend": [
        {
          "month": "Feb",
          "income": 139426,
          "expenses": 56060,
          "savings": 17582
        },
        {
          "month": "Mar",
          "income": 143760,
          "expenses": 58885,
          "savings": 18723
        },
        {
          "month": "Apr",
          "income": 139423,
          "expenses": 57702,
          "savings": 19465
        },
        {
          "month": "May",
          "income": 138793,
          "expenses": 55496,
          "savings": 20592
        },
        {
          "month": "Jun",
          "income": 136427,
          "expenses": 57295,
          "savings": 21140
        },
        {
          "month": "Jul",
          "income": 137059,
          "expenses": 55380,
          "savings": 21663
        }
      ]
    },
    "timeline": [
      {
        "id": "evt-0",
        "label": "Salary Credited",
        "icon": "salary",
        "date": "2026-06-17",
        "description": "Monthly salary of ₹94,000 credited as usual."
      },
      {
        "id": "evt-1",
        "label": "Mutual Fund SIP Increased",
        "icon": "savings",
        "date": "2026-06-09",
        "description": "Monthly SIP contribution increased by 8%."
      },
      {
        "id": "evt-2",
        "label": "Property Equity Reviewed",
        "icon": "property",
        "date": "2026-05-22",
        "description": "Reviewed loan-against-property eligibility online."
      },
      {
        "id": "evt-3",
        "label": "Portfolio Diversification",
        "icon": "business",
        "date": "2026-05-12",
        "description": "New equity and bond investments recorded."
      },
      {
        "id": "evt-4",
        "label": "Opportunity Identified",
        "icon": "opportunity",
        "date": "2026-05-06",
        "description": "FinSight flagged a Wealth-linked credit opportunity."
      }
    ],
    "loanHistory": [
      {
        "product": "Loan Against Property",
        "amount": 3435000,
        "status": "Prepaid",
        "startDate": "2023-04-06",
        "emi": 70100
      },
      {
        "product": "Auto Loan",
        "amount": 4150000,
        "status": "Prepaid",
        "startDate": "2020-07-01",
        "emi": 71600
      }
    ],
    "digitalBehaviour": {
      "emiCalculatorUsage": 1,
      "loanPageVisits": 9,
      "offerClicks": 5,
      "appLogins30d": 36,
      "lastActiveDaysAgo": 4
    },
    "relationshipInsights": [
      {
        "id": "ins-0",
        "text": "Anand maintains a diversified investment portfolio."
      },
      {
        "id": "ins-1",
        "text": "Leverage remains low relative to overall net worth."
      },
      {
        "id": "ins-2",
        "text": "SIP contributions have increased over the past two quarters."
      },
      {
        "id": "ins-3",
        "text": "Idle property equity presents a loan-against-property opportunity."
      }
    ],
    "nextBestAction": {
      "headline": "Offer ₹85L Loan Against Property",
      "bullets": [
        "Interest Rate 11.100000000000001%",
        "Expected Acceptance 75%"
      ],
      "reason": "Idle property equity and low leverage support an investment-linked credit line.",
      "interestRate": 11.100000000000001,
      "expectedAcceptance": 75,
      "suggestedContactWindow": "10:00 AM – 1:00 PM"
    },
    "notes": [
      {
        "id": "note-0",
        "text": "Customer requested callback after salary credit.",
        "date": "2026-07-07",
        "author": "Fatima Sheikh"
      }
    ],
    "priority": 2,
    "actionType": "Send Offer",
    "enteredBuyingWindow": false,
    "lastContact": "2026-06-27",
    "phone": "+91 81476 93639",
    "email": "anand.mehta@examplemail.in"
  },
  {
    "id": "CUST-1021",
    "name": "Meera Sharma",
    "age": 38,
    "avatarColor": "#F59E0B",
    "city": "Delhi",
    "branch": "Connaught Place Branch",
    "occupation": "HR Manager",
    "segment": "Salaried",
    "relationshipManager": "Meenakshi Iyer",
    "relationshipYears": 5,
    "relationshipValue": "Medium",
    "riskCategory": "Elevated Risk",
    "monthlyIncome": 97000,
    "currentEMI": 10000,
    "disposableIncome": 53050,
    "creditScore": 682,
    "scores": {
      "intent": 64,
      "need": 78,
      "capacity": 80,
      "timing": 41,
      "trust": 92
    },
    "lri": 71,
    "intentScore": 64,
    "needScore": 78,
    "capacityScore": 80,
    "timingScore": 41,
    "recommendedProduct": "Loan Against Property",
    "recommendedAmount": 6475000,
    "expectedAcceptance": 71,
    "recommendationConfidence": 82,
    "evidenceStrength": "Moderate",
    "evidence": [
      {
        "label": "Rising SIP Contribution",
        "positive": true
      },
      {
        "label": "Diversified Portfolio",
        "positive": true
      },
      {
        "label": "Low Leverage",
        "positive": true
      }
    ],
    "persona": "Wealth Builder",
    "personaConfidence": 74,
    "personaCharacteristics": [
      "Diversifying into mutual funds and equities",
      "Low leverage relative to strong assets",
      "High net worth with idle property equity",
      "Interested in investment-linked credit lines"
    ],
    "personaReasoning": "Behavioural and transaction signals over the last 90 days consistently match the Wealth Builder profile.",
    "financialDNA": {
      "incomeStability": 94,
      "savingsHabit": 63,
      "repaymentBehaviour": 93,
      "spendingDiscipline": 91,
      "financialHealth": 72,
      "homeBuyingIntent": 15,
      "loanReadiness": 77
    },
    "financialTwin": {
      "income": 97000,
      "expenses": 32714,
      "savings": 19625,
      "assets": 3395000,
      "liabilities": 580000,
      "disposableIncome": 54286,
      "cashFlow": 54286,
      "netWorth": 2815000,
      "monthlyTrend": [
        {
          "month": "Feb",
          "income": 96178,
          "expenses": 31792,
          "savings": 14327
        },
        {
          "month": "Mar",
          "income": 98497,
          "expenses": 33165,
          "savings": 14980
        },
        {
          "month": "Apr",
          "income": 98593,
          "expenses": 34489,
          "savings": 15064
        },
        {
          "month": "May",
          "income": 97567,
          "expenses": 32724,
          "savings": 15259
        },
        {
          "month": "Jun",
          "income": 97446,
          "expenses": 33291,
          "savings": 15759
        },
        {
          "month": "Jul",
          "income": 96737,
          "expenses": 34313,
          "savings": 15837
        }
      ]
    },
    "timeline": [
      {
        "id": "evt-0",
        "label": "Salary Credited",
        "icon": "salary",
        "date": "2026-06-16",
        "description": "Monthly salary of ₹63,000 credited as usual."
      },
      {
        "id": "evt-1",
        "label": "Mutual Fund SIP Increased",
        "icon": "savings",
        "date": "2026-06-04",
        "description": "Monthly SIP contribution increased by 12%."
      },
      {
        "id": "evt-2",
        "label": "Property Equity Reviewed",
        "icon": "property",
        "date": "2026-05-26",
        "description": "Reviewed loan-against-property eligibility online."
      },
      {
        "id": "evt-3",
        "label": "Portfolio Diversification",
        "icon": "business",
        "date": "2026-05-22",
        "description": "New equity and bond investments recorded."
      },
      {
        "id": "evt-4",
        "label": "Opportunity Identified",
        "icon": "opportunity",
        "date": "2026-05-18",
        "description": "FinSight flagged a Wealth-linked credit opportunity."
      }
    ],
    "loanHistory": [
      {
        "product": "Auto Loan",
        "amount": 3895000,
        "status": "Closed",
        "startDate": "2022-03-17",
        "emi": 47500
      },
      {
        "product": "Home Loan",
        "amount": 3075000,
        "status": "Closed",
        "startDate": "2023-11-06",
        "emi": 62800
      }
    ],
    "digitalBehaviour": {
      "emiCalculatorUsage": 6,
      "loanPageVisits": 6,
      "offerClicks": 0,
      "appLogins30d": 43,
      "lastActiveDaysAgo": 5
    },
    "relationshipInsights": [
      {
        "id": "ins-0",
        "text": "Meera maintains a diversified investment portfolio."
      },
      {
        "id": "ins-1",
        "text": "Leverage remains low relative to overall net worth."
      },
      {
        "id": "ins-2",
        "text": "SIP contributions have increased over the past two quarters."
      },
      {
        "id": "ins-3",
        "text": "Idle property equity presents a loan-against-property opportunity."
      }
    ],
    "nextBestAction": {
      "headline": "Offer ₹65L Loan Against Property",
      "bullets": [
        "Interest Rate 10.3%",
        "Expected Acceptance 71%"
      ],
      "reason": "Idle property equity and low leverage support an investment-linked credit line.",
      "interestRate": 10.3,
      "expectedAcceptance": 71,
      "suggestedContactWindow": "11:00 AM – 2:00 PM"
    },
    "notes": [
      {
        "id": "note-0",
        "text": "Prefers communication over WhatsApp.",
        "date": "2026-07-05",
        "author": "Meenakshi Iyer"
      }
    ],
    "priority": 2,
    "actionType": "Send Offer",
    "enteredBuyingWindow": false,
    "lastContact": "2026-06-22",
    "phone": "+91 82905 60765",
    "email": "meera.sharma@examplemail.in"
  },
  {
    "id": "CUST-1024",
    "name": "Ananya Kumar",
    "age": 46,
    "avatarColor": "#7C3AED",
    "city": "Delhi",
    "branch": "Connaught Place Branch",
    "occupation": "Operations Head",
    "segment": "Salaried",
    "relationshipManager": "Fatima Sheikh",
    "relationshipYears": 12,
    "relationshipValue": "Medium",
    "riskCategory": "Low Risk",
    "monthlyIncome": 216000,
    "currentEMI": 42000,
    "disposableIncome": 98400,
    "creditScore": 823,
    "scores": {
      "intent": 83,
      "need": 47,
      "capacity": 86,
      "timing": 59,
      "trust": 73
    },
    "lri": 70,
    "intentScore": 83,
    "needScore": 47,
    "capacityScore": 86,
    "timingScore": 59,
    "recommendedProduct": "Education Loan",
    "recommendedAmount": 3370000,
    "expectedAcceptance": 73,
    "recommendationConfidence": 81,
    "evidenceStrength": "Moderate",
    "evidence": [
      {
        "label": "Healthy Savings",
        "positive": true
      },
      {
        "label": "FD Liquidation Pattern",
        "positive": true
      },
      {
        "label": "Low Existing Leverage",
        "positive": true
      },
      {
        "label": "Stable Salary",
        "positive": true
      },
      {
        "label": "Coaching Institute Payment",
        "positive": true
      }
    ],
    "persona": "Education Planner",
    "personaConfidence": 62,
    "personaCharacteristics": [
      "Payments to university or exam-coaching institutes",
      "Foreign currency remittance enquiries",
      "Dependent nearing college admission age",
      "Fixed-deposit liquidation pattern"
    ],
    "personaReasoning": "Behavioural and transaction signals over the last 90 days consistently match the Education Planner profile.",
    "financialDNA": {
      "incomeStability": 86,
      "savingsHabit": 52,
      "repaymentBehaviour": 79,
      "spendingDiscipline": 90,
      "financialHealth": 85,
      "homeBuyingIntent": 32,
      "loanReadiness": 84
    },
    "financialTwin": {
      "income": 216000,
      "expenses": 86870,
      "savings": 43764,
      "assets": 9720000,
      "liabilities": 1260000,
      "disposableIncome": 87130,
      "cashFlow": 87130,
      "netWorth": 8460000,
      "monthlyTrend": [
        {
          "month": "Feb",
          "income": 210626,
          "expenses": 88777,
          "savings": 30920
        },
        {
          "month": "Mar",
          "income": 211546,
          "expenses": 91025,
          "savings": 31795
        },
        {
          "month": "Apr",
          "income": 211886,
          "expenses": 81916,
          "savings": 32657
        },
        {
          "month": "May",
          "income": 214918,
          "expenses": 84603,
          "savings": 33393
        },
        {
          "month": "Jun",
          "income": 218146,
          "expenses": 83838,
          "savings": 34377
        },
        {
          "month": "Jul",
          "income": 213423,
          "expenses": 88279,
          "savings": 34229
        }
      ]
    },
    "timeline": [
      {
        "id": "evt-0",
        "label": "Salary Credited",
        "icon": "salary",
        "date": "2026-06-11",
        "description": "Monthly salary of ₹71,000 credited as usual."
      },
      {
        "id": "evt-1",
        "label": "Coaching Institute Payment",
        "icon": "education",
        "date": "2026-05-22",
        "description": "Payment made to a competitive-exam coaching institute."
      },
      {
        "id": "evt-2",
        "label": "FD Partial Liquidation",
        "icon": "savings",
        "date": "2026-05-13",
        "description": "Partial liquidation of fixed deposit for admission costs."
      },
      {
        "id": "evt-3",
        "label": "University Fee Enquiry",
        "icon": "education",
        "date": "2026-05-07",
        "description": "Foreign remittance enquiry raised for tuition fees."
      },
      {
        "id": "evt-4",
        "label": "Opportunity Identified",
        "icon": "opportunity",
        "date": "2026-05-05",
        "description": "FinSight flagged an Education Loan opportunity."
      }
    ],
    "loanHistory": [
      {
        "product": "Education Loan",
        "amount": 2810000,
        "status": "Closed",
        "startDate": "2023-07-26",
        "emi": 54000
      }
    ],
    "digitalBehaviour": {
      "emiCalculatorUsage": 4,
      "loanPageVisits": 12,
      "offerClicks": 1,
      "appLogins30d": 36,
      "lastActiveDaysAgo": 1
    },
    "relationshipInsights": [
      {
        "id": "ins-0",
        "text": "Ananya has made payments to a competitive exam coaching institute."
      },
      {
        "id": "ins-1",
        "text": "A partial fixed-deposit liquidation aligns with admission timelines."
      },
      {
        "id": "ins-2",
        "text": "Foreign remittance enquiries suggest interest in overseas education."
      },
      {
        "id": "ins-3",
        "text": "Strong repayment capacity supports an education loan offer."
      }
    ],
    "nextBestAction": {
      "headline": "Offer ₹34L Education Loan",
      "bullets": [
        "Interest Rate 9.4%",
        "Expected Acceptance 73%"
      ],
      "reason": "Coaching-institute payments and FD liquidation suggest an upcoming admission.",
      "interestRate": 9.4,
      "expectedAcceptance": 73,
      "suggestedContactWindow": "3:00 PM – 5:00 PM"
    },
    "notes": [
      {
        "id": "note-0",
        "text": "Requested a branch visit next week.",
        "date": "2026-07-01",
        "author": "Fatima Sheikh"
      }
    ],
    "priority": 2,
    "actionType": "Send Offer",
    "enteredBuyingWindow": false,
    "lastContact": "2026-06-16",
    "phone": "+91 71472 65710",
    "email": "ananya.kumar@examplemail.in"
  },
  {
    "id": "CUST-1011",
    "name": "Ritu Gupta",
    "age": 38,
    "avatarColor": "#7C3AED",
    "city": "Ahmedabad",
    "branch": "SG Highway Branch",
    "occupation": "Chartered Accountant",
    "segment": "Self-Employed",
    "relationshipManager": "Meenakshi Iyer",
    "relationshipYears": 12,
    "relationshipValue": "Medium",
    "riskCategory": "Low Risk",
    "monthlyIncome": 286000,
    "currentEMI": 84500,
    "disposableIncome": 101400,
    "creditScore": 777,
    "scores": {
      "intent": 58,
      "need": 86,
      "capacity": 66,
      "timing": 50,
      "trust": 86
    },
    "lri": 69,
    "intentScore": 58,
    "needScore": 86,
    "capacityScore": 66,
    "timingScore": 50,
    "recommendedProduct": "Loan Against Property",
    "recommendedAmount": 2175000,
    "expectedAcceptance": 69,
    "recommendationConfidence": 71,
    "evidenceStrength": "Moderate",
    "evidence": [
      {
        "label": "Rising SIP Contribution",
        "positive": true
      },
      {
        "label": "High Net Worth",
        "positive": true
      },
      {
        "label": "Low Leverage",
        "positive": true
      },
      {
        "label": "Strong Disposable Income",
        "positive": true
      }
    ],
    "persona": "Wealth Builder",
    "personaConfidence": 77,
    "personaCharacteristics": [
      "Diversifying into mutual funds and equities",
      "Low leverage relative to strong assets",
      "High net worth with idle property equity",
      "Interested in investment-linked credit lines"
    ],
    "personaReasoning": "Behavioural and transaction signals over the last 90 days consistently match the Wealth Builder profile.",
    "financialDNA": {
      "incomeStability": 94,
      "savingsHabit": 62,
      "repaymentBehaviour": 86,
      "spendingDiscipline": 59,
      "financialHealth": 62,
      "homeBuyingIntent": 17,
      "loanReadiness": 59
    },
    "financialTwin": {
      "income": 286000,
      "expenses": 106006,
      "savings": 64193,
      "assets": 9438000,
      "liabilities": 2450500,
      "disposableIncome": 95494,
      "cashFlow": 95494,
      "netWorth": 6987500,
      "monthlyTrend": [
        {
          "month": "Feb",
          "income": 285210,
          "expenses": 112005,
          "savings": 45544
        },
        {
          "month": "Mar",
          "income": 285267,
          "expenses": 109363,
          "savings": 48278
        },
        {
          "month": "Apr",
          "income": 280403,
          "expenses": 106707,
          "savings": 50073
        },
        {
          "month": "May",
          "income": 288245,
          "expenses": 109230,
          "savings": 50163
        },
        {
          "month": "Jun",
          "income": 293372,
          "expenses": 103031,
          "savings": 50417
        },
        {
          "month": "Jul",
          "income": 278036,
          "expenses": 108517,
          "savings": 50886
        }
      ]
    },
    "timeline": [
      {
        "id": "evt-0",
        "label": "Salary Credited",
        "icon": "salary",
        "date": "2026-06-25",
        "description": "Monthly salary of ₹2,01,000 credited as usual."
      },
      {
        "id": "evt-1",
        "label": "Mutual Fund SIP Increased",
        "icon": "savings",
        "date": "2026-06-17",
        "description": "Monthly SIP contribution increased by 11%."
      },
      {
        "id": "evt-2",
        "label": "Property Equity Reviewed",
        "icon": "property",
        "date": "2026-06-05",
        "description": "Reviewed loan-against-property eligibility online."
      },
      {
        "id": "evt-3",
        "label": "Portfolio Diversification",
        "icon": "business",
        "date": "2026-05-26",
        "description": "New equity and bond investments recorded."
      },
      {
        "id": "evt-4",
        "label": "Opportunity Identified",
        "icon": "opportunity",
        "date": "2026-05-22",
        "description": "FinSight flagged a Wealth-linked credit opportunity."
      }
    ],
    "loanHistory": [
      {
        "product": "Personal Loan",
        "amount": 235000,
        "status": "Closed",
        "startDate": "2019-08-19",
        "emi": 5000
      }
    ],
    "digitalBehaviour": {
      "emiCalculatorUsage": 6,
      "loanPageVisits": 12,
      "offerClicks": 5,
      "appLogins30d": 38,
      "lastActiveDaysAgo": 5
    },
    "relationshipInsights": [
      {
        "id": "ins-0",
        "text": "Ritu maintains a diversified investment portfolio."
      },
      {
        "id": "ins-1",
        "text": "Leverage remains low relative to overall net worth."
      },
      {
        "id": "ins-2",
        "text": "SIP contributions have increased over the past two quarters."
      },
      {
        "id": "ins-3",
        "text": "Idle property equity presents a loan-against-property opportunity."
      }
    ],
    "nextBestAction": {
      "headline": "Offer ₹22L Loan Against Property",
      "bullets": [
        "Interest Rate 9.8%",
        "Expected Acceptance 69%"
      ],
      "reason": "Idle property equity and low leverage support an investment-linked credit line.",
      "interestRate": 9.8,
      "expectedAcceptance": 69,
      "suggestedContactWindow": "10:00 AM – 1:00 PM"
    },
    "notes": [
      {
        "id": "note-0",
        "text": "Asked about balance transfer options from current lender.",
        "date": "2026-07-02",
        "author": "Meenakshi Iyer"
      }
    ],
    "priority": 2,
    "actionType": "Send Offer",
    "enteredBuyingWindow": false,
    "lastContact": "2026-06-25",
    "phone": "+91 89107 42007",
    "email": "ritu.gupta@examplemail.in"
  },
  {
    "id": "CUST-1020",
    "name": "Gaurav Reddy",
    "age": 36,
    "avatarColor": "#14B8A6",
    "city": "Bengaluru",
    "branch": "Koramangala Branch",
    "occupation": "E-commerce Seller",
    "segment": "Business Owner",
    "relationshipManager": "Meenakshi Iyer",
    "relationshipYears": 1,
    "relationshipValue": "Medium",
    "riskCategory": "Moderate Risk",
    "monthlyIncome": 71000,
    "currentEMI": 14500,
    "disposableIncome": 31650,
    "creditScore": 749,
    "scores": {
      "intent": 68,
      "need": 67,
      "capacity": 82,
      "timing": 58,
      "trust": 71
    },
    "lri": 69,
    "intentScore": 68,
    "needScore": 67,
    "capacityScore": 82,
    "timingScore": 58,
    "recommendedProduct": "Business Loan",
    "recommendedAmount": 2585000,
    "expectedAcceptance": 68,
    "recommendationConfidence": 70,
    "evidenceStrength": "Emerging",
    "evidence": [
      {
        "label": "Low Existing Leverage",
        "positive": true
      },
      {
        "label": "Rising Turnover",
        "positive": true
      },
      {
        "label": "Consistent GST Filing",
        "positive": true
      },
      {
        "label": "Healthy Current Account Balance",
        "positive": true
      }
    ],
    "persona": "Business Growth Seeker",
    "personaConfidence": 75,
    "personaCharacteristics": [
      "Growing current-account transaction volumes",
      "Recent GST and vendor payment spikes",
      "Seeking working-capital or expansion funding",
      "Multiple supplier disbursements"
    ],
    "personaReasoning": "Behavioural and transaction signals over the last 90 days consistently match the Business Growth Seeker profile.",
    "financialDNA": {
      "incomeStability": 71,
      "savingsHabit": 92,
      "repaymentBehaviour": 77,
      "spendingDiscipline": 79,
      "financialHealth": 75,
      "homeBuyingIntent": 46,
      "loanReadiness": 62
    },
    "financialTwin": {
      "income": 71000,
      "expenses": 29171,
      "savings": 17486,
      "assets": 3905000,
      "liabilities": 826500,
      "disposableIncome": 27329,
      "cashFlow": 27329,
      "netWorth": 3078500,
      "monthlyTrend": [
        {
          "month": "Feb",
          "income": 71312,
          "expenses": 30894,
          "savings": 13049
        },
        {
          "month": "Mar",
          "income": 72306,
          "expenses": 27941,
          "savings": 13059
        },
        {
          "month": "Apr",
          "income": 73038,
          "expenses": 30025,
          "savings": 13965
        },
        {
          "month": "May",
          "income": 70741,
          "expenses": 27837,
          "savings": 14682
        },
        {
          "month": "Jun",
          "income": 71538,
          "expenses": 28950,
          "savings": 14958
        },
        {
          "month": "Jul",
          "income": 69190,
          "expenses": 29938,
          "savings": 14943
        }
      ]
    },
    "timeline": [
      {
        "id": "evt-0",
        "label": "Salary Credited",
        "icon": "salary",
        "date": "2026-06-02",
        "description": "Proprietor drawings credited from business current account."
      },
      {
        "id": "evt-1",
        "label": "Vendor Payments Spiked",
        "icon": "business",
        "date": "2026-05-09",
        "description": "Vendor and supplier payments rose by 10% quarter on quarter."
      },
      {
        "id": "evt-2",
        "label": "GST Payment Increase",
        "icon": "business",
        "date": "2026-04-21",
        "description": "GST remittance increased, indicating higher turnover."
      },
      {
        "id": "evt-3",
        "label": "Working Capital Enquiry",
        "icon": "emi",
        "date": "2026-04-17",
        "description": "Enquired about working-capital limit via net banking."
      },
      {
        "id": "evt-4",
        "label": "Opportunity Identified",
        "icon": "opportunity",
        "date": "2026-04-14",
        "description": "FinSight flagged a Business Expansion Loan opportunity."
      }
    ],
    "loanHistory": [
      {
        "product": "Loan Against Property",
        "amount": 520000,
        "status": "Closed",
        "startDate": "2020-07-19",
        "emi": 7100
      },
      {
        "product": "Business Loan",
        "amount": 2250000,
        "status": "Closed",
        "startDate": "2019-02-16",
        "emi": 45000
      }
    ],
    "digitalBehaviour": {
      "emiCalculatorUsage": 1,
      "loanPageVisits": 3,
      "offerClicks": 2,
      "appLogins30d": 36,
      "lastActiveDaysAgo": 4
    },
    "relationshipInsights": [
      {
        "id": "ins-0",
        "text": "Gaurav's business current account shows rising transaction volume."
      },
      {
        "id": "ins-1",
        "text": "Vendor and supplier payments have grown quarter on quarter."
      },
      {
        "id": "ins-2",
        "text": "GST remittances indicate healthy revenue growth."
      },
      {
        "id": "ins-3",
        "text": "Working-capital enquiry suggests near-term expansion plans."
      }
    ],
    "nextBestAction": {
      "headline": "Offer ₹26L Business Loan",
      "bullets": [
        "Interest Rate 11.3%",
        "Expected Acceptance 68%"
      ],
      "reason": "Rising vendor payments and GST remittances indicate a working-capital need.",
      "interestRate": 11.3,
      "expectedAcceptance": 68,
      "suggestedContactWindow": "10:00 AM – 1:00 PM"
    },
    "notes": [
      {
        "id": "note-0",
        "text": "Customer requested callback after salary credit.",
        "date": "2026-07-04",
        "author": "Meenakshi Iyer"
      }
    ],
    "priority": 2,
    "actionType": "Send Offer",
    "enteredBuyingWindow": false,
    "lastContact": "2026-06-29",
    "phone": "+91 89103 91960",
    "email": "gaurav.reddy@examplemail.in"
  },
  {
    "id": "CUST-1019",
    "name": "Priya Bhatt",
    "age": 32,
    "avatarColor": "#F59E0B",
    "city": "Mumbai",
    "branch": "Bandra Kurla Complex Branch",
    "occupation": "Corporate Lawyer",
    "segment": "Professional",
    "relationshipManager": "Sarah Thomas",
    "relationshipYears": 10,
    "relationshipValue": "Medium",
    "riskCategory": "Elevated Risk",
    "monthlyIncome": 155000,
    "currentEMI": 44500,
    "disposableIncome": 56250,
    "creditScore": 698,
    "scores": {
      "intent": 73,
      "need": 78,
      "capacity": 62,
      "timing": 64,
      "trust": 64
    },
    "lri": 68,
    "intentScore": 73,
    "needScore": 78,
    "capacityScore": 62,
    "timingScore": 64,
    "recommendedProduct": "Home Loan",
    "recommendedAmount": 5795000,
    "expectedAcceptance": 69,
    "recommendationConfidence": 71,
    "evidenceStrength": "Moderate",
    "evidence": [
      {
        "label": "Strong Disposable Income",
        "positive": true
      },
      {
        "label": "Stable Salary",
        "positive": true
      },
      {
        "label": "Builder Payment Detected",
        "positive": true
      },
      {
        "label": "Property Registration",
        "positive": true
      }
    ],
    "persona": "Dream Home Buyer",
    "personaConfidence": 74,
    "personaCharacteristics": [
      "Frequently checks home loan eligibility",
      "Stable salary credits for 5+ years",
      "Recent builder or property-registration payments",
      "Healthy and rising savings balance"
    ],
    "personaReasoning": "Behavioural and transaction signals over the last 90 days consistently match the Dream Home Buyer profile.",
    "financialDNA": {
      "incomeStability": 75,
      "savingsHabit": 70,
      "repaymentBehaviour": 68,
      "spendingDiscipline": 49,
      "financialHealth": 68,
      "homeBuyingIntent": 80,
      "loanReadiness": 83
    },
    "financialTwin": {
      "income": 155000,
      "expenses": 68654,
      "savings": 39992,
      "assets": 6665000,
      "liabilities": 1246000,
      "disposableIncome": 41846,
      "cashFlow": 41846,
      "netWorth": 5419000,
      "monthlyTrend": [
        {
          "month": "Feb",
          "income": 152216,
          "expenses": 66646,
          "savings": 29031
        },
        {
          "month": "Mar",
          "income": 157578,
          "expenses": 67184,
          "savings": 29701
        },
        {
          "month": "Apr",
          "income": 159173,
          "expenses": 66035,
          "savings": 29723
        },
        {
          "month": "May",
          "income": 159371,
          "expenses": 65446,
          "savings": 30329
        },
        {
          "month": "Jun",
          "income": 151569,
          "expenses": 71909,
          "savings": 31267
        },
        {
          "month": "Jul",
          "income": 155502,
          "expenses": 72436,
          "savings": 32444
        }
      ]
    },
    "timeline": [
      {
        "id": "evt-0",
        "label": "Salary Credited",
        "icon": "salary",
        "date": "2026-06-20",
        "description": "Monthly salary of ₹53,000 credited as usual."
      },
      {
        "id": "evt-1",
        "label": "Savings Increased",
        "icon": "savings",
        "date": "2026-05-15",
        "description": "Savings account balance grew by 15% over 3 months."
      },
      {
        "id": "evt-2",
        "label": "Builder Payment",
        "icon": "builder",
        "date": "2026-04-20",
        "description": "Payment of ₹10,00,000 made to a real-estate developer."
      },
      {
        "id": "evt-3",
        "label": "Property Registration",
        "icon": "property",
        "date": "2026-03-31",
        "description": "Stamp duty payment detected, indicating property registration."
      },
      {
        "id": "evt-4",
        "label": "Furniture Purchase",
        "icon": "furniture",
        "date": "2026-03-13",
        "description": "Large furniture and home-interior purchases recorded."
      },
      {
        "id": "evt-5",
        "label": "EMI Calculator Usage",
        "icon": "emi",
        "date": "2026-03-09",
        "description": "Used the home loan EMI calculator on the mobile app 4 times."
      },
      {
        "id": "evt-6",
        "label": "Opportunity Identified",
        "icon": "opportunity",
        "date": "2026-03-05",
        "description": "FinSight flagged a high-confidence Home Loan opportunity."
      }
    ],
    "loanHistory": [
      {
        "product": "Gold Loan",
        "amount": 3370000,
        "status": "Prepaid",
        "startDate": "2023-04-22",
        "emi": 48800
      },
      {
        "product": "Business Loan",
        "amount": 4080000,
        "status": "Prepaid",
        "startDate": "2023-08-10",
        "emi": 83300
      },
      {
        "product": "Home Loan",
        "amount": 1325000,
        "status": "Closed",
        "startDate": "2019-03-09",
        "emi": 17400
      }
    ],
    "digitalBehaviour": {
      "emiCalculatorUsage": 6,
      "loanPageVisits": 8,
      "offerClicks": 1,
      "appLogins30d": 21,
      "lastActiveDaysAgo": 3
    },
    "relationshipInsights": [
      {
        "id": "ins-0",
        "text": "Priya has maintained salary credits for 10 years."
      },
      {
        "id": "ins-1",
        "text": "Savings have increased steadily over the last two quarters."
      },
      {
        "id": "ins-2",
        "text": "Frequently checks Home Loan eligibility on the mobile app."
      },
      {
        "id": "ins-3",
        "text": "Likely planning a first home purchase within 90 days."
      },
      {
        "id": "ins-4",
        "text": "Strong cross-sell opportunity for home insurance and interiors financing."
      }
    ],
    "nextBestAction": {
      "headline": "Offer ₹58L Home Loan",
      "bullets": [
        "Interest Rate 8.9%",
        "Expected Acceptance 69%"
      ],
      "reason": "Customer recently entered the buying window after a property registration payment.",
      "interestRate": 8.9,
      "expectedAcceptance": 69,
      "suggestedContactWindow": "10:00 AM – 1:00 PM"
    },
    "notes": [
      {
        "id": "note-0",
        "text": "First-time home buyer, needs guidance on documentation.",
        "date": "2026-07-07",
        "author": "Sarah Thomas"
      }
    ],
    "priority": 2,
    "actionType": "Send Offer",
    "enteredBuyingWindow": false,
    "lastContact": "2026-06-28",
    "phone": "+91 76988 65814",
    "email": "priya.bhatt@examplemail.in"
  },
  {
    "id": "CUST-1016",
    "name": "Isha Verma",
    "age": 34,
    "avatarColor": "#14B8A6",
    "city": "Pune",
    "branch": "Baner Branch",
    "occupation": "Operations Head",
    "segment": "Salaried",
    "relationshipManager": "Aditya Rao",
    "relationshipYears": 7,
    "relationshipValue": "Medium",
    "riskCategory": "Moderate Risk",
    "monthlyIncome": 175000,
    "currentEMI": 24000,
    "disposableIncome": 89750,
    "creditScore": 766,
    "scores": {
      "intent": 62,
      "need": 72,
      "capacity": 79,
      "timing": 48,
      "trust": 69
    },
    "lri": 66,
    "intentScore": 62,
    "needScore": 72,
    "capacityScore": 79,
    "timingScore": 48,
    "recommendedProduct": "Education Loan",
    "recommendedAmount": 1285000,
    "expectedAcceptance": 69,
    "recommendationConfidence": 66,
    "evidenceStrength": "Emerging",
    "evidence": [
      {
        "label": "Stable Salary",
        "positive": true
      },
      {
        "label": "FD Liquidation Pattern",
        "positive": true
      },
      {
        "label": "Low Existing Leverage",
        "positive": true
      },
      {
        "label": "Coaching Institute Payment",
        "positive": true
      },
      {
        "label": "Healthy Savings",
        "positive": true
      }
    ],
    "persona": "Education Planner",
    "personaConfidence": 64,
    "personaCharacteristics": [
      "Payments to university or exam-coaching institutes",
      "Foreign currency remittance enquiries",
      "Dependent nearing college admission age",
      "Fixed-deposit liquidation pattern"
    ],
    "personaReasoning": "Behavioural and transaction signals over the last 90 days consistently match the Education Planner profile.",
    "financialDNA": {
      "incomeStability": 98,
      "savingsHabit": 56,
      "repaymentBehaviour": 92,
      "spendingDiscipline": 60,
      "financialHealth": 71,
      "homeBuyingIntent": 52,
      "loanReadiness": 94
    },
    "financialTwin": {
      "income": 175000,
      "expenses": 74209,
      "savings": 27684,
      "assets": 5250000,
      "liabilities": 1320000,
      "disposableIncome": 76791,
      "cashFlow": 76791,
      "netWorth": 3930000,
      "monthlyTrend": [
        {
          "month": "Feb",
          "income": 174113,
          "expenses": 71208,
          "savings": 20276
        },
        {
          "month": "Mar",
          "income": 174305,
          "expenses": 78352,
          "savings": 20358
        },
        {
          "month": "Apr",
          "income": 173252,
          "expenses": 70105,
          "savings": 21064
        },
        {
          "month": "May",
          "income": 169860,
          "expenses": 72897,
          "savings": 20979
        },
        {
          "month": "Jun",
          "income": 175274,
          "expenses": 77960,
          "savings": 20921
        },
        {
          "month": "Jul",
          "income": 171636,
          "expenses": 74583,
          "savings": 22000
        }
      ]
    },
    "timeline": [
      {
        "id": "evt-0",
        "label": "Salary Credited",
        "icon": "salary",
        "date": "2026-06-20",
        "description": "Monthly salary of ₹1,03,000 credited as usual."
      },
      {
        "id": "evt-1",
        "label": "Coaching Institute Payment",
        "icon": "education",
        "date": "2026-05-31",
        "description": "Payment made to a competitive-exam coaching institute."
      },
      {
        "id": "evt-2",
        "label": "FD Partial Liquidation",
        "icon": "savings",
        "date": "2026-05-22",
        "description": "Partial liquidation of fixed deposit for admission costs."
      },
      {
        "id": "evt-3",
        "label": "University Fee Enquiry",
        "icon": "education",
        "date": "2026-05-10",
        "description": "Foreign remittance enquiry raised for tuition fees."
      },
      {
        "id": "evt-4",
        "label": "Opportunity Identified",
        "icon": "opportunity",
        "date": "2026-05-07",
        "description": "FinSight flagged an Education Loan opportunity."
      }
    ],
    "loanHistory": [],
    "digitalBehaviour": {
      "emiCalculatorUsage": 5,
      "loanPageVisits": 11,
      "offerClicks": 2,
      "appLogins30d": 13,
      "lastActiveDaysAgo": 3
    },
    "relationshipInsights": [
      {
        "id": "ins-0",
        "text": "Isha has made payments to a competitive exam coaching institute."
      },
      {
        "id": "ins-1",
        "text": "A partial fixed-deposit liquidation aligns with admission timelines."
      },
      {
        "id": "ins-2",
        "text": "Foreign remittance enquiries suggest interest in overseas education."
      },
      {
        "id": "ins-3",
        "text": "Strong repayment capacity supports an education loan offer."
      }
    ],
    "nextBestAction": {
      "headline": "Offer ₹13L Education Loan",
      "bullets": [
        "Interest Rate 9.700000000000001%",
        "Expected Acceptance 69%"
      ],
      "reason": "Coaching-institute payments and FD liquidation suggest an upcoming admission.",
      "interestRate": 9.700000000000001,
      "expectedAcceptance": 69,
      "suggestedContactWindow": "3:00 PM – 5:00 PM"
    },
    "notes": [
      {
        "id": "note-0",
        "text": "Prefers communication over WhatsApp.",
        "date": "2026-07-03",
        "author": "Aditya Rao"
      },
      {
        "id": "note-1",
        "text": "Interested in Home Loan, wants pre-approval letter.",
        "date": "2026-07-06",
        "author": "Aditya Rao"
      },
      {
        "id": "note-2",
        "text": "First-time home buyer, needs guidance on documentation.",
        "date": "2026-07-04",
        "author": "Aditya Rao"
      }
    ],
    "priority": 2,
    "actionType": "Send Offer",
    "enteredBuyingWindow": false,
    "lastContact": "2026-06-19",
    "phone": "+91 73635 90540",
    "email": "isha.verma@examplemail.in"
  },
  {
    "id": "CUST-1017",
    "name": "Sneha Menon",
    "age": 43,
    "avatarColor": "#2563EB",
    "city": "Chennai",
    "branch": "T. Nagar Branch",
    "occupation": "Textile Trader",
    "segment": "Business Owner",
    "relationshipManager": "Aditya Rao",
    "relationshipYears": 9,
    "relationshipValue": "Medium",
    "riskCategory": "Moderate Risk",
    "monthlyIncome": 219000,
    "currentEMI": 50500,
    "disposableIncome": 91850,
    "creditScore": 747,
    "scores": {
      "intent": 76,
      "need": 66,
      "capacity": 54,
      "timing": 67,
      "trust": 69
    },
    "lri": 66,
    "intentScore": 76,
    "needScore": 66,
    "capacityScore": 54,
    "timingScore": 67,
    "recommendedProduct": "Home Loan",
    "recommendedAmount": 7745000,
    "expectedAcceptance": 71,
    "recommendationConfidence": 68,
    "evidenceStrength": "Emerging",
    "evidence": [
      {
        "label": "Strong Disposable Income",
        "positive": true
      },
      {
        "label": "Stable Salary",
        "positive": true
      },
      {
        "label": "Builder Payment Detected",
        "positive": true
      }
    ],
    "persona": "Dream Home Buyer",
    "personaConfidence": 70,
    "personaCharacteristics": [
      "Frequently checks home loan eligibility",
      "Stable salary credits for 5+ years",
      "Recent builder or property-registration payments",
      "Healthy and rising savings balance"
    ],
    "personaReasoning": "Behavioural and transaction signals over the last 90 days consistently match the Dream Home Buyer profile.",
    "financialDNA": {
      "incomeStability": 68,
      "savingsHabit": 92,
      "repaymentBehaviour": 87,
      "spendingDiscipline": 55,
      "financialHealth": 65,
      "homeBuyingIntent": 92,
      "loanReadiness": 94
    },
    "financialTwin": {
      "income": 219000,
      "expenses": 74299,
      "savings": 56261,
      "assets": 11826000,
      "liabilities": 1363500,
      "disposableIncome": 94201,
      "cashFlow": 94201,
      "netWorth": 10462500,
      "monthlyTrend": [
        {
          "month": "Feb",
          "income": 221115,
          "expenses": 70150,
          "savings": 40486
        },
        {
          "month": "Mar",
          "income": 214412,
          "expenses": 69969,
          "savings": 43090
        },
        {
          "month": "Apr",
          "income": 217112,
          "expenses": 74010,
          "savings": 45113
        },
        {
          "month": "May",
          "income": 219679,
          "expenses": 75644,
          "savings": 45152
        },
        {
          "month": "Jun",
          "income": 214586,
          "expenses": 72067,
          "savings": 46301
        },
        {
          "month": "Jul",
          "income": 223905,
          "expenses": 70218,
          "savings": 46805
        }
      ]
    },
    "timeline": [
      {
        "id": "evt-0",
        "label": "Salary Credited",
        "icon": "salary",
        "date": "2026-05-27",
        "description": "Monthly salary of ₹1,04,000 credited as usual."
      },
      {
        "id": "evt-1",
        "label": "Savings Increased",
        "icon": "savings",
        "date": "2026-05-03",
        "description": "Savings account balance grew by 32% over 3 months."
      },
      {
        "id": "evt-2",
        "label": "Builder Payment",
        "icon": "builder",
        "date": "2026-04-03",
        "description": "Payment of ₹9,00,000 made to a real-estate developer."
      },
      {
        "id": "evt-3",
        "label": "Property Registration",
        "icon": "property",
        "date": "2026-03-26",
        "description": "Stamp duty payment detected, indicating property registration."
      },
      {
        "id": "evt-4",
        "label": "Furniture Purchase",
        "icon": "furniture",
        "date": "2026-03-08",
        "description": "Large furniture and home-interior purchases recorded."
      },
      {
        "id": "evt-5",
        "label": "EMI Calculator Usage",
        "icon": "emi",
        "date": "2026-03-04",
        "description": "Used the home loan EMI calculator on the mobile app 4 times."
      },
      {
        "id": "evt-6",
        "label": "Opportunity Identified",
        "icon": "opportunity",
        "date": "2026-02-26",
        "description": "FinSight flagged a high-confidence Home Loan opportunity."
      }
    ],
    "loanHistory": [
      {
        "product": "Loan Against Property",
        "amount": 2270000,
        "status": "Closed",
        "startDate": "2019-05-14",
        "emi": 38500
      }
    ],
    "digitalBehaviour": {
      "emiCalculatorUsage": 2,
      "loanPageVisits": 6,
      "offerClicks": 5,
      "appLogins30d": 21,
      "lastActiveDaysAgo": 4
    },
    "relationshipInsights": [
      {
        "id": "ins-0",
        "text": "Sneha has maintained salary credits for 9 years."
      },
      {
        "id": "ins-1",
        "text": "Savings have increased steadily over the last two quarters."
      },
      {
        "id": "ins-2",
        "text": "Frequently checks Home Loan eligibility on the mobile app."
      },
      {
        "id": "ins-3",
        "text": "Likely planning a first home purchase within 90 days."
      },
      {
        "id": "ins-4",
        "text": "Strong cross-sell opportunity for home insurance and interiors financing."
      }
    ],
    "nextBestAction": {
      "headline": "Offer ₹77L Home Loan",
      "bullets": [
        "Interest Rate 8.4%",
        "Expected Acceptance 71%"
      ],
      "reason": "Customer recently entered the buying window after a property registration payment.",
      "interestRate": 8.4,
      "expectedAcceptance": 71,
      "suggestedContactWindow": "9:30 AM – 12:00 PM"
    },
    "notes": [
      {
        "id": "note-0",
        "text": "Spouse is co-applicant; income clubbing required.",
        "date": "2026-07-02",
        "author": "Aditya Rao"
      },
      {
        "id": "note-1",
        "text": "Customer requested callback after salary credit.",
        "date": "2026-07-02",
        "author": "Aditya Rao"
      },
      {
        "id": "note-2",
        "text": "Asked about balance transfer options from current lender.",
        "date": "2026-07-01",
        "author": "Aditya Rao"
      }
    ],
    "priority": 2,
    "actionType": "Send Offer",
    "enteredBuyingWindow": true,
    "lastContact": "2026-06-19",
    "phone": "+91 85934 74611",
    "email": "sneha.menon@examplemail.in"
  },
  {
    "id": "CUST-1008",
    "name": "Siddharth Kapoor",
    "age": 30,
    "avatarColor": "#2563EB",
    "city": "Bengaluru",
    "branch": "Koramangala Branch",
    "occupation": "Product Manager",
    "segment": "Salaried",
    "relationshipManager": "Fatima Sheikh",
    "relationshipYears": 2,
    "relationshipValue": "Medium",
    "riskCategory": "Low Risk",
    "monthlyIncome": 226000,
    "currentEMI": 21500,
    "disposableIncome": 125400,
    "creditScore": 795,
    "scores": {
      "intent": 56,
      "need": 60,
      "capacity": 60,
      "timing": 54,
      "trust": 75
    },
    "lri": 61,
    "intentScore": 56,
    "needScore": 60,
    "capacityScore": 60,
    "timingScore": 54,
    "recommendedProduct": "Auto Loan",
    "recommendedAmount": 625000,
    "expectedAcceptance": 63,
    "recommendationConfidence": 69,
    "evidenceStrength": "Emerging",
    "evidence": [
      {
        "label": "Healthy Savings",
        "positive": true
      },
      {
        "label": "Existing Loan Near Closure",
        "positive": true
      },
      {
        "label": "Consistent EMI History",
        "positive": true
      }
    ],
    "persona": "Vehicle Upgrader",
    "personaConfidence": 62,
    "personaCharacteristics": [
      "Regular showroom and dealership payments",
      "Existing vehicle loan nearing closure",
      "Consistent EMI repayment discipline",
      "Rising disposable income"
    ],
    "personaReasoning": "Behavioural and transaction signals over the last 90 days consistently match the Vehicle Upgrader profile.",
    "financialDNA": {
      "incomeStability": 73,
      "savingsHabit": 94,
      "repaymentBehaviour": 79,
      "spendingDiscipline": 62,
      "financialHealth": 58,
      "homeBuyingIntent": 20,
      "loanReadiness": 57
    },
    "financialTwin": {
      "income": 226000,
      "expenses": 80715,
      "savings": 39098,
      "assets": 4972000,
      "liabilities": 860000,
      "disposableIncome": 123785,
      "cashFlow": 123785,
      "netWorth": 4112000,
      "monthlyTrend": [
        {
          "month": "Feb",
          "income": 232002,
          "expenses": 76996,
          "savings": 27445
        },
        {
          "month": "Mar",
          "income": 220231,
          "expenses": 78766,
          "savings": 28513
        },
        {
          "month": "Apr",
          "income": 223336,
          "expenses": 79061,
          "savings": 28798
        },
        {
          "month": "May",
          "income": 228150,
          "expenses": 82085,
          "savings": 28621
        },
        {
          "month": "Jun",
          "income": 223532,
          "expenses": 84433,
          "savings": 28847
        },
        {
          "month": "Jul",
          "income": 221224,
          "expenses": 79858,
          "savings": 29847
        }
      ]
    },
    "timeline": [
      {
        "id": "evt-0",
        "label": "Salary Credited",
        "icon": "salary",
        "date": "2026-06-19",
        "description": "Monthly salary of ₹1,51,000 credited as usual."
      },
      {
        "id": "evt-1",
        "label": "Showroom Payment",
        "icon": "vehicle",
        "date": "2026-05-20",
        "description": "Token payment made to an automobile dealership."
      },
      {
        "id": "evt-2",
        "label": "Existing Loan Nearing Closure",
        "icon": "emi",
        "date": "2026-04-30",
        "description": "Current auto loan has 2 EMIs remaining before closure."
      },
      {
        "id": "evt-3",
        "label": "Savings Increased",
        "icon": "savings",
        "date": "2026-04-24",
        "description": "Savings grew steadily, supporting a down payment."
      },
      {
        "id": "evt-4",
        "label": "EMI Calculator Usage",
        "icon": "emi",
        "date": "2026-04-20",
        "description": "Checked auto-loan EMI calculator on 3 separate visits."
      },
      {
        "id": "evt-5",
        "label": "Opportunity Identified",
        "icon": "opportunity",
        "date": "2026-04-17",
        "description": "FinSight flagged a Vehicle Upgrade opportunity."
      }
    ],
    "loanHistory": [],
    "digitalBehaviour": {
      "emiCalculatorUsage": 0,
      "loanPageVisits": 10,
      "offerClicks": 2,
      "appLogins30d": 13,
      "lastActiveDaysAgo": 5
    },
    "relationshipInsights": [
      {
        "id": "ins-0",
        "text": "Siddharth has an active auto loan nearing final settlement."
      },
      {
        "id": "ins-1",
        "text": "Recent dealership payments suggest an upcoming vehicle purchase."
      },
      {
        "id": "ins-2",
        "text": "EMI repayment history has been consistent for 3+ years."
      },
      {
        "id": "ins-3",
        "text": "Disposable income has improved after a recent increment."
      }
    ],
    "nextBestAction": {
      "headline": "Offer ₹6.3L Auto Loan",
      "bullets": [
        "Interest Rate 9.200000000000001%",
        "Expected Acceptance 63%"
      ],
      "reason": "Existing auto loan is nearing closure and dealership activity signals a new purchase.",
      "interestRate": 9.200000000000001,
      "expectedAcceptance": 63,
      "suggestedContactWindow": "11:00 AM – 2:00 PM"
    },
    "notes": [
      {
        "id": "note-0",
        "text": "Interested in Home Loan, wants pre-approval letter.",
        "date": "2026-07-07",
        "author": "Fatima Sheikh"
      },
      {
        "id": "note-1",
        "text": "Spouse is co-applicant; income clubbing required.",
        "date": "2026-07-02",
        "author": "Fatima Sheikh"
      },
      {
        "id": "note-2",
        "text": "Asked about balance transfer options from current lender.",
        "date": "2026-07-03",
        "author": "Fatima Sheikh"
      }
    ],
    "priority": 3,
    "actionType": "Manual Review",
    "enteredBuyingWindow": false,
    "lastContact": "2026-06-28",
    "phone": "+91 75959 87388",
    "email": "siddharth.kapoor@examplemail.in"
  },
  {
    "id": "CUST-1009",
    "name": "Rohan Nair",
    "age": 35,
    "avatarColor": "#14B8A6",
    "city": "Mumbai",
    "branch": "Bandra Kurla Complex Branch",
    "occupation": "Restaurant Chain Owner",
    "segment": "Business Owner",
    "relationshipManager": "Fatima Sheikh",
    "relationshipYears": 7,
    "relationshipValue": "Low",
    "riskCategory": "Elevated Risk",
    "monthlyIncome": 262000,
    "currentEMI": 15500,
    "disposableIncome": 154800,
    "creditScore": 699,
    "scores": {
      "intent": 57,
      "need": 48,
      "capacity": 71,
      "timing": 43,
      "trust": 70
    },
    "lri": 58,
    "intentScore": 57,
    "needScore": 48,
    "capacityScore": 71,
    "timingScore": 43,
    "recommendedProduct": "Business Loan",
    "recommendedAmount": 5060000,
    "expectedAcceptance": 60,
    "recommendationConfidence": 64,
    "evidenceStrength": "Emerging",
    "evidence": [
      {
        "label": "Strong Vendor Payment Volume",
        "positive": true
      },
      {
        "label": "Consistent GST Filing",
        "positive": true
      },
      {
        "label": "Rising Turnover",
        "positive": true
      },
      {
        "label": "Healthy Current Account Balance",
        "positive": true
      }
    ],
    "persona": "Business Growth Seeker",
    "personaConfidence": 62,
    "personaCharacteristics": [
      "Growing current-account transaction volumes",
      "Recent GST and vendor payment spikes",
      "Seeking working-capital or expansion funding",
      "Multiple supplier disbursements"
    ],
    "personaReasoning": "Behavioural and transaction signals over the last 90 days consistently match the Business Growth Seeker profile.",
    "financialDNA": {
      "incomeStability": 85,
      "savingsHabit": 62,
      "repaymentBehaviour": 83,
      "spendingDiscipline": 73,
      "financialHealth": 64,
      "homeBuyingIntent": 21,
      "loanReadiness": 56
    },
    "financialTwin": {
      "income": 262000,
      "expenses": 118239,
      "savings": 47197,
      "assets": 7860000,
      "liabilities": 682000,
      "disposableIncome": 128261,
      "cashFlow": 128261,
      "netWorth": 7178000,
      "monthlyTrend": [
        {
          "month": "Feb",
          "income": 268921,
          "expenses": 114307,
          "savings": 32881
        },
        {
          "month": "Mar",
          "income": 263669,
          "expenses": 124952,
          "savings": 33513
        },
        {
          "month": "Apr",
          "income": 265404,
          "expenses": 123409,
          "savings": 35175
        },
        {
          "month": "May",
          "income": 256273,
          "expenses": 112429,
          "savings": 34828
        },
        {
          "month": "Jun",
          "income": 255482,
          "expenses": 116309,
          "savings": 36288
        },
        {
          "month": "Jul",
          "income": 269638,
          "expenses": 112235,
          "savings": 36320
        }
      ]
    },
    "timeline": [
      {
        "id": "evt-0",
        "label": "Salary Credited",
        "icon": "salary",
        "date": "2026-06-10",
        "description": "Proprietor drawings credited from business current account."
      },
      {
        "id": "evt-1",
        "label": "Vendor Payments Spiked",
        "icon": "business",
        "date": "2026-05-21",
        "description": "Vendor and supplier payments rose by 16% quarter on quarter."
      },
      {
        "id": "evt-2",
        "label": "GST Payment Increase",
        "icon": "business",
        "date": "2026-05-15",
        "description": "GST remittance increased, indicating higher turnover."
      },
      {
        "id": "evt-3",
        "label": "Working Capital Enquiry",
        "icon": "emi",
        "date": "2026-05-11",
        "description": "Enquired about working-capital limit via net banking."
      },
      {
        "id": "evt-4",
        "label": "Opportunity Identified",
        "icon": "opportunity",
        "date": "2026-05-05",
        "description": "FinSight flagged a Business Expansion Loan opportunity."
      }
    ],
    "loanHistory": [
      {
        "product": "Business Loan",
        "amount": 3645000,
        "status": "Prepaid",
        "startDate": "2022-10-07",
        "emi": 68800
      }
    ],
    "digitalBehaviour": {
      "emiCalculatorUsage": 2,
      "loanPageVisits": 1,
      "offerClicks": 4,
      "appLogins30d": 12,
      "lastActiveDaysAgo": 4
    },
    "relationshipInsights": [
      {
        "id": "ins-0",
        "text": "Rohan's business current account shows rising transaction volume."
      },
      {
        "id": "ins-1",
        "text": "Vendor and supplier payments have grown quarter on quarter."
      },
      {
        "id": "ins-2",
        "text": "GST remittances indicate healthy revenue growth."
      },
      {
        "id": "ins-3",
        "text": "Working-capital enquiry suggests near-term expansion plans."
      }
    ],
    "nextBestAction": {
      "headline": "Offer ₹51L Business Loan",
      "bullets": [
        "Interest Rate 11.3%",
        "Expected Acceptance 60%"
      ],
      "reason": "Rising vendor payments and GST remittances indicate a working-capital need.",
      "interestRate": 11.3,
      "expectedAcceptance": 60,
      "suggestedContactWindow": "3:00 PM – 5:00 PM"
    },
    "notes": [
      {
        "id": "note-0",
        "text": "First-time home buyer, needs guidance on documentation.",
        "date": "2026-07-01",
        "author": "Fatima Sheikh"
      },
      {
        "id": "note-1",
        "text": "Requested a branch visit next week.",
        "date": "2026-07-06",
        "author": "Fatima Sheikh"
      }
    ],
    "priority": 3,
    "actionType": "Manual Review",
    "enteredBuyingWindow": false,
    "lastContact": "2026-06-22",
    "phone": "+91 77491 38105",
    "email": "rohan.nair@examplemail.in"
  }
] as Customer[];

export const branchPerformance: BranchPerformance[] = [
  {
    "branch": "SG Highway Branch",
    "city": "Ahmedabad",
    "leads": 2,
    "conversions": 2,
    "conversionRate": 100,
    "revenue": 6780750,
    "topRM": "Sarah Thomas"
  },
  {
    "branch": "T. Nagar Branch",
    "city": "Chennai",
    "leads": 4,
    "conversions": 4,
    "conversionRate": 100,
    "revenue": 12434050,
    "topRM": "Sarah Thomas"
  },
  {
    "branch": "Andheri West Branch",
    "city": "Mumbai",
    "leads": 2,
    "conversions": 2,
    "conversionRate": 100,
    "revenue": 4587750,
    "topRM": "Sarah Thomas"
  },
  {
    "branch": "Banjara Hills Branch",
    "city": "Hyderabad",
    "leads": 2,
    "conversions": 2,
    "conversionRate": 100,
    "revenue": 5013900,
    "topRM": "Rohit Malhotra"
  },
  {
    "branch": "Indiranagar Branch",
    "city": "Bengaluru",
    "leads": 1,
    "conversions": 1,
    "conversionRate": 100,
    "revenue": 1204000,
    "topRM": "Sarah Thomas"
  },
  {
    "branch": "Baner Branch",
    "city": "Pune",
    "leads": 2,
    "conversions": 2,
    "conversionRate": 100,
    "revenue": 4418850,
    "topRM": "Sarah Thomas"
  },
  {
    "branch": "Cyber City Branch",
    "city": "Gurugram",
    "leads": 3,
    "conversions": 3,
    "conversionRate": 100,
    "revenue": 8123550,
    "topRM": "Fatima Sheikh"
  },
  {
    "branch": "Bandra Kurla Complex Branch",
    "city": "Mumbai",
    "leads": 4,
    "conversions": 3,
    "conversionRate": 75,
    "revenue": 8935400,
    "topRM": "Fatima Sheikh"
  },
  {
    "branch": "Connaught Place Branch",
    "city": "Delhi",
    "leads": 3,
    "conversions": 3,
    "conversionRate": 100,
    "revenue": 9471150,
    "topRM": "Sarah Thomas"
  },
  {
    "branch": "Koramangala Branch",
    "city": "Bengaluru",
    "leads": 2,
    "conversions": 1,
    "conversionRate": 50,
    "revenue": 2151550,
    "topRM": "Meenakshi Iyer"
  }
];
