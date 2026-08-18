import { Card, CardHeader } from "../common/Card";
import { Lightbulb, ArrowRight } from "lucide-react";
import type { Customer } from "../../types";

export function ExplainableInsights({ customer }: { customer: Customer }) {
  const facts = customer.timeline.slice(-4).map((e) => e.description);

  return (
    <Card>
      <CardHeader title="Explainable Insights" subtitle="Why FinSight is making this recommendation" action={<Lightbulb size={18} className="text-amber-500" />} />
      <ul className="space-y-2 mb-5">
        {facts.map((f, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-2 shrink-0" />
            {f}
          </li>
        ))}
      </ul>

      <div className="rounded-xl bg-gradient-to-br from-blue-50 to-teal-50 border border-blue-100 p-4">
        <p className="text-sm text-slate-700 font-medium mb-3">
          Customer is likely pursuing a {customer.recommendedProduct.toLowerCase()} within the next few weeks.
        </p>
        <div className="flex items-center gap-2 text-sm font-semibold text-blue-700">
          <ArrowRight size={15} />
          Recommended Action: Offer {customer.recommendedProduct} within 5 days
        </div>
      </div>
    </Card>
  );
}
