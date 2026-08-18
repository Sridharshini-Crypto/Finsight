import { useMemo } from "react";
import { customers } from "../data/customers";
import { MorningBrief } from "../components/dashboard/MorningBrief";
import { KPICards } from "../components/dashboard/KPICards";
import { WorkQueue } from "../components/dashboard/WorkQueue";
import { LeadFunnelChart, LoanDistributionChart, ConversionTrendChart, CustomerSegmentsChart, TopOpportunities } from "../components/dashboard/DashboardCharts";
import { InsightAlerts } from "../components/signature/InsightAlerts";
import { LiveActivityFeed } from "../components/common/LiveActivityFeed";
import { useBankingPlatform } from "../hooks/useBankingPlatform";

export default function LendingCommandCenter() {
  const { lrsByCustomer } = useBankingPlatform();
  const liveCustomers = useMemo(
    () => customers.map((customer) => ({ ...customer, lri: lrsByCustomer[customer.id] ?? customer.lri })),
    [lrsByCustomer],
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Lending Command Center</h1>
        <p className="text-slate-500 text-sm mt-1">Who to contact today, why, and the best offer to make.</p>
      </div>

      <MorningBrief customers={liveCustomers} />
      <KPICards customers={liveCustomers} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <WorkQueue customers={liveCustomers} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <LoanDistributionChart customers={liveCustomers} />
            <CustomerSegmentsChart customers={liveCustomers} />
          </div>
          <ConversionTrendChart />
        </div>
        <div className="space-y-6">
          <InsightAlerts customers={liveCustomers} />
          <LiveActivityFeed limit={5} compact title="Portfolio Activity" />
          <LeadFunnelChart customers={liveCustomers} />
          <TopOpportunities customers={liveCustomers} />
        </div>
      </div>
    </div>
  );
}
