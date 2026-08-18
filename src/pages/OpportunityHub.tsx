import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Search, X } from "lucide-react";
import { customers } from "../data/customers";
import { OpportunityMap } from "../components/signature/OpportunityMap";
import { Card, CardHeader } from "../components/common/Card";
import { Badge } from "../components/common/Badge";
import { priorityTone } from "../utils/badgeTone";
import { formatINR, initials } from "../utils/format";
import type { LoanProduct, PersonaType } from "../types";
import clsx from "clsx";
import { useBankingPlatform } from "../hooks/useBankingPlatform";

const PRODUCTS: LoanProduct[] = ["Home Loan", "Auto Loan", "Personal Loan", "Business Loan", "Education Loan", "Gold Loan", "Loan Against Property"];
const PERSONAS: PersonaType[] = ["Dream Home Buyer", "Vehicle Upgrader", "Business Growth Seeker", "Education Planner", "Wealth Builder"];
const SEGMENTS = ["Salaried", "Self-Employed", "Business Owner", "Professional"] as const;

type Focus = "all" | "qualified" | "high-intent" | "buying-window";

const FOCUS_LABELS: Record<Focus, string> = {
  all: "All opportunities",
  qualified: "Qualified leads (LRI ≥ 65)",
  "high-intent": "High-intent customers (intent ≥ 80)",
  "buying-window": "Customers in an active buying window",
};

export default function OpportunityHub() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { lrsByCustomer, workflows, actionStatuses } = useBankingPlatform();

  const [product, setProduct] = useState<LoanProduct | "All">("All");
  const [persona, setPersona] = useState<PersonaType | "All">("All");
  const [segment, setSegment] = useState<(typeof SEGMENTS)[number] | "All">("All");
  const [focus, setFocus] = useState<Focus>("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const productParam = searchParams.get("product");
    const personaParam = searchParams.get("persona");
    const segmentParam = searchParams.get("segment");
    const focusParam = searchParams.get("focus") as Focus | null;
    const searchTerm = searchParams.get("search");
    if (productParam && (PRODUCTS as string[]).includes(productParam)) setProduct(productParam as LoanProduct);
    if (personaParam && (PERSONAS as string[]).includes(personaParam)) setPersona(personaParam as PersonaType);
    if (segmentParam && (SEGMENTS as readonly string[]).includes(segmentParam)) setSegment(segmentParam as (typeof SEGMENTS)[number]);
    if (focusParam && focusParam in FOCUS_LABELS) setFocus(focusParam);
    if (searchTerm) setSearch(searchTerm);
  }, [searchParams]);

  const liveCustomers = useMemo(
    () => customers.map((customer) => ({ ...customer, lri: lrsByCustomer[customer.id] ?? customer.lri })),
    [lrsByCustomer],
  );

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return liveCustomers
      .filter((c) => product === "All" || c.recommendedProduct === product)
      .filter((c) => persona === "All" || c.persona === persona)
      .filter((c) => segment === "All" || c.segment === segment)
      .filter((c) => {
        if (focus === "qualified") return c.lri >= 65;
        if (focus === "high-intent") return c.intentScore >= 80;
        if (focus === "buying-window") return c.enteredBuyingWindow;
        return true;
      })
      .filter((c) => !term || [c.name, c.city, c.branch, c.relationshipManager, c.recommendedProduct].some((value) => value.toLowerCase().includes(term)))
      .sort((a, b) => b.lri - a.lri);
  }, [liveCustomers, product, persona, segment, focus, search]);

  const filtersActive = product !== "All" || persona !== "All" || segment !== "All" || focus !== "all" || search.trim().length > 0;

  function resetFilters() {
    setProduct("All");
    setPersona("All");
    setSegment("All");
    setFocus("all");
    setSearch("");
    setSearchParams({}, { replace: true });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Opportunity Hub</h1>
          <p className="text-slate-500 text-sm mt-1">Explore, filter, and prioritise loan opportunities across the portfolio.</p>
        </div>
        {focus !== "all" && (
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 ring-1 ring-inset ring-blue-200">
            {FOCUS_LABELS[focus]}
            <button onClick={resetFilters} aria-label="Clear focus"><X size={13} /></button>
          </span>
        )}
      </div>

      <OpportunityMap customers={liveCustomers} />

      <Card>
        <CardHeader
          title="All Opportunities"
          subtitle={`${filtered.length} of ${customers.length} customers match your filters`}
          action={filtersActive ? (
            <button onClick={resetFilters} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50">
              <X size={13} /> Clear filters
            </button>
          ) : undefined}
        />

        <div className="relative mb-4 max-w-sm">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by name, city, branch, or RM…"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-700 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <div className="flex flex-wrap gap-4 mb-5">
          <FilterGroup label="Loan Type" active={product} onChange={setProduct} options={["All", ...PRODUCTS]} />
          <FilterGroup label="Persona" active={persona} onChange={setPersona} options={["All", ...PERSONAS]} />
          <FilterGroup label="Segment" active={segment} onChange={setSegment} options={["All", ...SEGMENTS]} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5">
          {filtered.map((c) => (
            <button
              key={c.id}
              onClick={() => navigate(`/customer-360?id=${c.id}`)}
              className="text-left p-4 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50/20 transition"
            >
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold text-white shrink-0" style={{ background: c.avatarColor }}>
                  {initials(c.name)}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-800 truncate">{c.name}</p>
                  <p className="text-xs text-slate-400 truncate">{c.city} · {c.persona}</p>
                </div>
                <Badge tone={priorityTone(c.priority)}>P{c.priority}</Badge>
              </div>
              <div className="flex items-center justify-between mt-3.5 pt-3.5 border-t border-slate-100">
                <div>
                  <p className="text-xs text-slate-400">{c.recommendedProduct}</p>
                  <p className="text-sm font-bold text-slate-900">{formatINR(c.recommendedAmount, true)}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400">LRI</p>
                  <p className="text-sm font-bold text-blue-600 tabular-nums">{c.lri}</p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between rounded-lg bg-slate-50 px-2.5 py-2">
                <span className="text-[10px] font-medium text-slate-500">{workflows[c.id]?.currentStage ?? "Opportunity Identified"}</span>
                <span className="text-[10px] font-semibold text-blue-600">{actionStatuses[c.id] ?? "Recommended"}</span>
              </div>
            </button>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full flex flex-col items-center gap-3 py-12 text-center">
              <p className="text-sm text-slate-400">No customers match these filters. Try widening your selection.</p>
              {filtersActive && (
                <button onClick={resetFilters} className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50">
                  Clear filters
                </button>
              )}
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}

function FilterGroup<T extends string>({ label, active, onChange, options }: { label: string; active: T; onChange: (v: T) => void; options: T[] }) {
  return (
    <div>
      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {options.map((o) => (
          <button
            key={o}
            onClick={() => onChange(o)}
            className={clsx(
              "px-3 py-1.5 rounded-lg text-xs font-medium border transition",
              active === o ? "bg-blue-600 border-blue-600 text-white" : "bg-white border-slate-200 text-slate-600 hover:border-blue-300"
            )}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}
