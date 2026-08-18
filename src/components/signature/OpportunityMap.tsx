import { ScatterChart, Scatter, XAxis, YAxis, ZAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from "recharts";
import { useNavigate } from "react-router-dom";
import type { Customer, LoanProduct } from "../../types";
import { Card, CardHeader } from "../common/Card";

const PRODUCT_COLORS: Record<LoanProduct, string> = {
  "Home Loan": "#2563EB",
  "Auto Loan": "#F59E0B",
  "Personal Loan": "#7C3AED",
  "Business Loan": "#0F766E",
  "Education Loan": "#DB2777",
  "Gold Loan": "#CA8A04",
  "Loan Against Property": "#EF4444",
};

export function OpportunityMap({ customers }: { customers: Customer[] }) {
  const navigate = useNavigate();
  const data = customers.map((c) => ({
    x: c.intentScore,
    y: c.capacityScore,
    z: c.expectedAcceptance,
    id: c.id,
    name: c.name,
    product: c.recommendedProduct,
  }));

  return (
    <Card>
      <CardHeader title="Opportunity Map" subtitle="Borrowing Intent vs. Repayment Capacity · bubble size = conversion probability" />
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 10, right: 20, bottom: 10, left: -10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
            <XAxis type="number" dataKey="x" name="Intent" domain={[30, 100]} tick={{ fontSize: 11, fill: "#94A3B8" }} label={{ value: "Borrowing Intent", position: "insideBottom", offset: -5, fontSize: 11, fill: "#94A3B8" }} />
            <YAxis type="number" dataKey="y" name="Capacity" domain={[30, 100]} tick={{ fontSize: 11, fill: "#94A3B8" }} label={{ value: "Repayment Capacity", angle: -90, position: "insideLeft", fontSize: 11, fill: "#94A3B8" }} />
            <ZAxis type="number" dataKey="z" range={[70, 500]} />
            <Tooltip
              cursor={{ strokeDasharray: "3 3" }}
              contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB", fontSize: 12 }}
              formatter={(value: any, key: any) => [value, key === "z" ? "Conversion %" : key === "x" ? "Intent" : "Capacity"]}
              labelFormatter={() => ""}
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const d = payload[0].payload;
                return (
                  <div className="bg-white border border-slate-200 rounded-xl shadow-lg p-3 text-xs">
                    <p className="font-semibold text-slate-800 mb-1">{d.name}</p>
                    <p className="text-slate-500">{d.product}</p>
                    <p className="text-slate-500">Intent {d.x} · Capacity {d.y} · Conversion {d.z}%</p>
                  </div>
                );
              }}
            />
            <Scatter data={data} onClick={(d: any) => navigate(`/customer-360?id=${d.id}`)} cursor="pointer">
              {data.map((d, i) => (
                <Cell key={i} fill={PRODUCT_COLORS[d.product]} fillOpacity={0.75} stroke={PRODUCT_COLORS[d.product]} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      <div className="flex flex-wrap gap-3 mt-3 pt-3 border-t border-slate-100">
        {Object.entries(PRODUCT_COLORS).map(([product, color]) => (
          <div key={product} className="flex items-center gap-1.5 text-xs text-slate-500">
            <span className="w-2 h-2 rounded-full" style={{ background: color }} />
            {product}
          </div>
        ))}
      </div>
    </Card>
  );
}
