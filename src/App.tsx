import { lazy, Suspense, type ReactNode } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { BankingPlatformProvider } from "./state/BankingPlatformProvider";

const LendingCommandCenter = lazy(() => import("./pages/LendingCommandCenter"));
const Customer360 = lazy(() => import("./pages/Customer360"));
const OpportunityHub = lazy(() => import("./pages/OpportunityHub"));
const NextBestAction = lazy(() => import("./pages/NextBestAction"));
const Underwriting = lazy(() => import("./pages/Underwriting"));
const Analytics = lazy(() => import("./pages/Analytics"));
const Reports = lazy(() => import("./pages/Reports"));
const Settings = lazy(() => import("./pages/Settings"));

function PageLoader() {
  return (
    <div className="space-y-5 animate-pulse" aria-label="Loading page">
      <div className="h-8 w-64 rounded-lg bg-slate-200" />
      <div className="h-4 w-96 max-w-full rounded bg-slate-200" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="h-28 rounded-2xl border border-slate-200 bg-white" />
        ))}
      </div>
      <div className="h-96 rounded-2xl border border-slate-200 bg-white" />
    </div>
  );
}

function Page({ children }: { children: ReactNode }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>;
}

export default function App() {
  return (
    <BrowserRouter>
      <BankingPlatformProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Page><LendingCommandCenter /></Page>} />
            <Route path="/customer-360" element={<Page><Customer360 /></Page>} />
            <Route path="/opportunity-hub" element={<Page><OpportunityHub /></Page>} />
            <Route path="/next-best-action" element={<Page><NextBestAction /></Page>} />
            <Route path="/underwriting" element={<Page><Underwriting /></Page>} />
            <Route path="/analytics" element={<Page><Analytics /></Page>} />
            <Route path="/reports" element={<Page><Reports /></Page>} />
            <Route path="/settings" element={<Page><Settings /></Page>} />
          </Route>
        </Routes>
      </BankingPlatformProvider>
    </BrowserRouter>
  );
}
