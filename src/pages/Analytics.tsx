import { Fuel, TrendingUp, PieChart } from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import AppLayout from "@/components/AppLayout";
import PageHeader from "@/components/PageHeader";
import KpiCard from "@/components/KpiCard";
import { monthlyFinancials, fuelEfficiencyData, expenses, maintenanceLogs } from "@/data/mockData";

export default function Analytics() {
  const totalFuel = expenses.reduce((s, e) => s + e.fuelCost, 0);
  const totalMaintenance = maintenanceLogs.reduce((s, l) => s + l.cost, 0);
  const totalRevenue = monthlyFinancials.reduce((s, m) => s + m.revenue, 0);
  const roi = ((totalRevenue - totalFuel - totalMaintenance) / totalRevenue * 100).toFixed(1);

  return (
    <AppLayout>
      <PageHeader title="Operational Analytics" description="Data-driven insights and financial reports" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <KpiCard title="Total Fuel Cost" value={`₹${(totalFuel / 100000).toFixed(1)}L`} icon={Fuel} color={2} />
        <KpiCard title="Fleet ROI" value={`+${roi}%`} icon={TrendingUp} color={1} />
        <KpiCard title="Utilization Rate" value="82%" icon={PieChart} color={3} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Fuel Efficiency Trend */}
        <div className="rounded-lg border bg-card p-5 shadow-sm">
          <h3 className="font-display font-semibold text-foreground mb-4">Fuel Efficiency Trend (km/L)</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={fuelEfficiencyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(210 15% 90%)" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(210 10% 50%)" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(210 10% 50%)" />
              <Tooltip />
              <Line type="monotone" dataKey="kmPerL" stroke="hsl(172 66% 50%)" strokeWidth={2.5} dot={{ fill: "hsl(172 66% 50%)", r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue vs Cost */}
        <div className="rounded-lg border bg-card p-5 shadow-sm">
          <h3 className="font-display font-semibold text-foreground mb-4">Revenue vs Costs</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={monthlyFinancials}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(210 15% 90%)" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(210 10% 50%)" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(210 10% 50%)" tickFormatter={v => `₹${v / 1000}k`} />
              <Tooltip formatter={(value: number) => `₹${value.toLocaleString()}`} />
              <Legend />
              <Bar dataKey="revenue" fill="hsl(172 66% 50%)" radius={[4, 4, 0, 0]} name="Revenue" />
              <Bar dataKey="fuelCost" fill="hsl(38 92% 50%)" radius={[4, 4, 0, 0]} name="Fuel" />
              <Bar dataKey="maintenance" fill="hsl(0 72% 51%)" radius={[4, 4, 0, 0]} name="Maintenance" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly Financial Summary */}
      <div className="rounded-lg border bg-card shadow-sm">
        <div className="px-5 py-4 border-b">
          <h3 className="font-display font-semibold text-foreground">Monthly Financial Summary</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="px-5 py-3 text-left font-medium text-muted-foreground">Month</th>
                <th className="px-5 py-3 text-left font-medium text-muted-foreground">Revenue</th>
                <th className="px-5 py-3 text-left font-medium text-muted-foreground">Fuel Cost</th>
                <th className="px-5 py-3 text-left font-medium text-muted-foreground">Maintenance</th>
                <th className="px-5 py-3 text-left font-medium text-muted-foreground">Net Profit</th>
              </tr>
            </thead>
            <tbody>
              {monthlyFinancials.map(m => (
                <tr key={m.month} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-5 py-3 font-medium text-foreground">{m.month}</td>
                  <td className="px-5 py-3 text-fleet-active font-medium">₹{(m.revenue / 100000).toFixed(1)}L</td>
                  <td className="px-5 py-3 text-muted-foreground">₹{(m.fuelCost / 100000).toFixed(1)}L</td>
                  <td className="px-5 py-3 text-muted-foreground">₹{(m.maintenance / 100000).toFixed(1)}L</td>
                  <td className="px-5 py-3 font-medium text-foreground">
                    ₹{((m.revenue - m.fuelCost - m.maintenance) / 100000).toFixed(1)}L
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}
