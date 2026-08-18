import { useEffect, useMemo, useState } from "react";
import { Card, CardHeader } from "../common/Card";
import { formatINR } from "../../utils/format";
import type { Customer } from "../../types";
import { motion } from "framer-motion";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CheckCircle2 } from "lucide-react";
import { useBankingPlatform } from "../../hooks/useBankingPlatform";

function computeEMI(principal: number, annualRate: number, months: number) {
  const r = annualRate / 12 / 100;
  if (r === 0) return principal / months;
  return (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
}

export function WhatIfSimulator({ customer }: { customer: Customer }) {
  const { applySimulation } = useBankingPlatform();
  const [salary, setSalary] = useState(customer.monthlyIncome);
  const [expenses, setExpenses] = useState(customer.financialTwin.expenses);
  const [creditScore, setCreditScore] = useState(customer.creditScore);
  const [existingEMI, setExistingEMI] = useState(customer.currentEMI);
  const [investments, setInvestments] = useState(Math.round(customer.financialTwin.assets * 0.3));
  const [age, setAge] = useState(customer.age);
  const [amount, setAmount] = useState(customer.recommendedAmount);
  const [rate, setRate] = useState(customer.nextBestAction.interestRate);
  const [tenure, setTenure] = useState(180);
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    setSalary(customer.monthlyIncome);
    setExpenses(customer.financialTwin.expenses);
    setCreditScore(customer.creditScore);
    setExistingEMI(customer.currentEMI);
    setInvestments(Math.round(customer.financialTwin.assets * 0.3));
    setAge(customer.age);
    setAmount(customer.recommendedAmount);
    setRate(customer.nextBestAction.interestRate);
    setTenure(180);
    setApplied(false);
  }, [customer]);

  const results = useMemo(() => {
    const emi = computeEMI(amount, rate, tenure);
    const disposableIncome = Math.max(0, salary - expenses - existingEMI);
    const emiToIncomeRatio = (emi + existingEMI) / Math.max(salary, 1);
    const salaryDelta = (salary - customer.monthlyIncome) / Math.max(customer.monthlyIncome, 1);
    const scoreDelta = creditScore - customer.creditScore;
    const investmentDelta = (investments - customer.financialTwin.assets * 0.3) / Math.max(customer.financialTwin.assets, 1);
    const ageAdjustment = age >= 25 && age <= 50 ? 2 : age > 60 ? -5 : 0;
    const lrs = Math.round(Math.max(20, Math.min(99, customer.lri + salaryDelta * 24 + scoreDelta * 0.09 + investmentDelta * 10 + ageAdjustment - Math.max(0, emiToIncomeRatio - 0.42) * 45)));
    const riskScore = Math.round(Math.max(5, Math.min(95, emiToIncomeRatio * 100 + (850 - creditScore) * 0.08 + (age > 58 ? 7 : 0))));
    const acceptance = Math.round(Math.max(20, Math.min(98, customer.expectedAcceptance + (lrs - customer.lri) * 0.7 - Math.max(0, riskScore - 45) * 0.25)));
    const eligibleAmount = Math.round(Math.max(200_000, Math.min(10_000_000, disposableIncome * (creditScore >= 750 ? 72 : creditScore >= 700 ? 58 : 42) + investments * 0.18)));
    const expectedRevenue = Math.round(Math.min(amount, eligibleAmount) * 0.018 * (acceptance / 100));
    const nextAction = lrs >= 88
      ? `Generate and call with ${customer.recommendedProduct} offer today`
      : lrs >= 72
        ? "Schedule RM consultation within 48 hours"
        : "Continue monitoring and improve affordability";
    return { emi, disposableIncome, lrs, riskScore, acceptance, eligibleAmount, expectedRevenue, nextAction };
  }, [age, amount, creditScore, customer, existingEMI, expenses, investments, rate, salary, tenure]);

  const riskColor = results.riskScore < 35 ? "text-emerald-600" : results.riskScore < 60 ? "text-amber-600" : "text-red-600";
  const comparisonData = [
    { metric: "LRS", current: customer.lri, scenario: results.lrs },
    { metric: "Acceptance", current: customer.expectedAcceptance, scenario: results.acceptance },
    { metric: "Capacity", current: customer.capacityScore, scenario: Math.min(100, Math.round((results.disposableIncome / Math.max(salary, 1)) * 150)) },
    { metric: "Risk", current: Math.round((customer.currentEMI / customer.monthlyIncome) * 100), scenario: results.riskScore },
  ];

  function applyScenario() {
    applySimulation(
      customer.id,
      results.lrs,
      `Eligibility ${formatINR(results.eligibleAmount, true)}, expected revenue ${formatINR(results.expectedRevenue, true)}, and next action: ${results.nextAction}.`,
    );
    setApplied(true);
    window.setTimeout(() => setApplied(false), 2200);
  }

  return (
    <Card>
      <CardHeader title="Financial Digital Twin Simulator" subtitle="Change customer assumptions and update connected lending intelligence in real time" />

      <div className="grid gap-6 xl:grid-cols-2">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-slate-400">Customer Assumptions</p>
          <div className="space-y-5">
            <SliderField label="Monthly Salary" value={salary} min={30000} max={500000} step={5000} display={formatINR(salary)} onChange={setSalary} />
            <SliderField label="Monthly Expenses" value={expenses} min={10000} max={300000} step={5000} display={formatINR(expenses)} onChange={setExpenses} />
            <SliderField label="Credit Score" value={creditScore} min={550} max={850} step={5} display={`${creditScore}`} onChange={setCreditScore} />
            <SliderField label="Existing EMI" value={existingEMI} min={0} max={200000} step={2500} display={formatINR(existingEMI)} onChange={setExistingEMI} />
            <SliderField label="Investments" value={investments} min={0} max={10000000} step={100000} display={formatINR(investments, true)} onChange={setInvestments} />
            <SliderField label="Age" value={age} min={21} max={65} step={1} display={`${age} years`} onChange={setAge} />
          </div>
        </div>

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-slate-400">Offer Assumptions</p>
          <div className="space-y-5">
            <SliderField label="Loan Amount" value={amount} min={200000} max={10000000} step={50000} display={formatINR(amount, true)} onChange={setAmount} />
            <SliderField label="Interest Rate" value={rate} min={7.5} max={16} step={0.1} display={`${rate.toFixed(1)}%`} onChange={setRate} />
            <SliderField label="Loan Tenure" value={tenure} min={12} max={300} step={6} display={`${Math.round(tenure / 12)} yrs`} onChange={setTenure} />
          </div>
          <div className="mt-6 h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData} margin={{ left: -20, right: 8 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="metric" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "#64748B" }} />
                <YAxis domain={[0, 100]} tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: "#94A3B8" }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E2E8F0", fontSize: 12 }} />
                <Bar dataKey="current" name="Current" fill="#CBD5E1" radius={[5, 5, 0, 0]} maxBarSize={24} />
                <Bar dataKey="scenario" name="Scenario" fill="#2563EB" radius={[5, 5, 0, 0]} maxBarSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <ResultTile label="Future LRS" value={`${results.lrs}/100`} valueClass="text-blue-600" />
        <ResultTile label="Loan Eligibility" value={formatINR(results.eligibleAmount, true)} />
        <ResultTile label="Risk Score" value={`${results.riskScore}`} valueClass={riskColor} />
        <ResultTile label="Expected Revenue" value={formatINR(results.expectedRevenue, true)} valueClass="text-emerald-600" />
        <ResultTile label="Monthly EMI" value={formatINR(Math.round(results.emi))} />
        <ResultTile label="Acceptance Probability" value={`${results.acceptance}%`} valueClass="text-blue-600" />
        <ResultTile label="Disposable Income" value={formatINR(results.disposableIncome, true)} />
        <ResultTile label="Recommended Offer" value={customer.recommendedProduct} />
      </div>

      <div className="mt-4 flex flex-col gap-3 rounded-xl border border-blue-100 bg-blue-50/50 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-blue-600">Updated Next Best Action</p>
          <p className="mt-1 text-sm font-semibold text-slate-800">{results.nextAction}</p>
        </div>
        <button
          onClick={applyScenario}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          {applied ? <CheckCircle2 size={15} /> : null}
          {applied ? "Applied Across Platform" : "Apply Scenario"}
        </button>
      </div>
    </Card>
  );
}

function SliderField({ label, value, min, max, step, display, onChange }: { label: string; value: number; min: number; max: number; step: number; display: string; onChange: (v: number) => void }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-slate-600">{label}</span>
        <span className="text-sm font-semibold text-slate-900 tabular-nums">{display}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-blue-600 h-1.5 cursor-pointer"
      />
    </div>
  );
}

function ResultTile({ label, value, valueClass }: { label: string; value: string; valueClass?: string }) {
  return (
    <motion.div
      key={value}
      initial={{ opacity: 0.4 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      className="rounded-xl bg-slate-50 border border-slate-100 p-3.5"
    >
      <p className="text-[11px] text-slate-500">{label}</p>
      <p className={`text-lg font-bold tabular-nums mt-0.5 ${valueClass ?? "text-slate-900"}`}>{value}</p>
    </motion.div>
  );
}
