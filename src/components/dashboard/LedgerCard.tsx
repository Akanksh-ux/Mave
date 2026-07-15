import React from 'react';
import { Landmark, ArrowUpRight, ArrowDownRight, Sparkles, TrendingUp } from 'lucide-react';
import { Card } from '../ui/Card';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export interface CashFlowData {
  month: string;
  revenue: number;
  expenses: number;
}

interface LedgerCardProps {
  data: CashFlowData[];
}

export const LedgerCard: React.FC<LedgerCardProps> = ({ data }) => {
  return (
    <Card className="w-full flex flex-col gap-5">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-neutral-900 pb-4 gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-950/20 border border-emerald-900/30 flex items-center justify-center shrink-0">
            <Landmark className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <h2 className="text-base font-heading font-semibold text-neutral-100">
              Executive Financial Ledger
            </h2>
            <p className="text-xs text-neutral-400 mt-0.5">
              Net Runway: <span className="text-emerald-400 font-semibold font-mono">14.9 Months</span>
            </p>
          </div>
        </div>

        {/* Action Suggestion */}
        <div className="flex items-center gap-2 p-2 rounded-lg border border-neutral-850 bg-neutral-950/40 select-none max-w-sm">
          <Sparkles className="w-4.5 h-4.5 text-emerald-400 shrink-0 animate-pulse" />
          <p className="text-[10px] text-neutral-400 leading-normal">
            Maven detected <span className="text-neutral-200 font-medium">3 idle subscriptions</span> ($89/mo). Deactivation recommended.
          </p>
        </div>
      </div>

      {/* Grid Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Stat 1 */}
        <div className="p-4 rounded-xl border border-neutral-850 bg-neutral-950/20 flex flex-col select-none">
          <span className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">
            Total Cash Position
          </span>
          <span className="text-xl font-bold font-mono text-neutral-100 mt-1">
            $185,420.00
          </span>
          <div className="flex items-center gap-1 text-[10px] text-emerald-400 mt-2 font-mono">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+8.2% from last month</span>
          </div>
        </div>

        {/* Stat 2 */}
        <div className="p-4 rounded-xl border border-neutral-850 bg-neutral-950/20 flex flex-col select-none">
          <span className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">
            Monthly Net Burn
          </span>
          <span className="text-xl font-bold font-mono text-rose-400 mt-1">
            $12,400.00
          </span>
          <div className="flex items-center gap-1 text-[10px] text-rose-400/80 mt-2 font-mono">
            <ArrowDownRight className="w-3.5 h-3.5" />
            <span>-4.1% reduction in SaaS fees</span>
          </div>
        </div>

        {/* Stat 3 */}
        <div className="p-4 rounded-xl border border-neutral-850 bg-neutral-950/20 flex flex-col select-none">
          <span className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">
            Annual Forecasted Yield
          </span>
          <span className="text-xl font-bold font-mono text-sky-400 mt-1">
            $312,850.00
          </span>
          <div className="flex items-center gap-1 text-[10px] text-sky-400 mt-2 font-mono">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Projections stable</span>
          </div>
        </div>
      </div>

      {/* Area Chart visualization */}
      <div className="h-64 w-full bg-neutral-950/20 rounded-xl border border-neutral-850/80 p-3 select-none">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#89AACC" stopOpacity={0.25}/>
                <stop offset="95%" stopColor="#4E85BF" stopOpacity={0.0}/>
              </linearGradient>
              <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.15}/>
                <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.0}/>
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#1f2937" strokeDasharray="3 3" opacity={0.2} vertical={false} />
            <XAxis
              dataKey="month"
              stroke="#6b7280"
              fontSize={10}
              tickLine={false}
              axisLine={false}
              dy={10}
            />
            <YAxis
              stroke="#6b7280"
              fontSize={10}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `$${v/1000}k`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#111827',
                borderColor: '#1f2937',
                borderRadius: '8px',
                color: '#f9fafb',
                fontFamily: 'monospace',
                fontSize: '11px',
              }}
              formatter={(value) => [`$${value}`, '']}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              name="Inflow (Revenue)"
              stroke="#89AACC"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorRevenue)"
            />
            <Area
              type="monotone"
              dataKey="expenses"
              name="Outflow (Expenses)"
              stroke="#f43f5e"
              strokeWidth={1.5}
              fillOpacity={1}
              fill="url(#colorExpenses)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
