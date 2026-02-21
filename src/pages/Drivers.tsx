import AppLayout from "@/components/AppLayout";
import PageHeader from "@/components/PageHeader";
import StatusPill from "@/components/StatusPill";
import { drivers } from "@/data/mockData";
import { AlertTriangle } from "lucide-react";

export default function Drivers() {
  const isExpired = (date: string) => new Date(date) < new Date();

  return (
    <AppLayout>
      <PageHeader title="Driver Performance & Safety" description="Compliance management and performance tracking" />

      <div className="rounded-lg border bg-card shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">Name</th>
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">License #</th>
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">Expiry</th>
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">Completion Rate</th>
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">Safety Score</th>
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">Complaints</th>
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">Status</th>
            </tr>
          </thead>
          <tbody>
            {drivers.map(d => (
              <tr key={d.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                <td className="px-5 py-3 font-medium text-foreground">{d.name}</td>
                <td className="px-5 py-3 font-mono text-sm text-muted-foreground">{d.licenseNumber}</td>
                <td className="px-5 py-3">
                  <span className={`flex items-center gap-1.5 ${isExpired(d.licenseExpiry) ? "text-fleet-danger" : "text-muted-foreground"}`}>
                    {isExpired(d.licenseExpiry) && <AlertTriangle className="h-3.5 w-3.5" />}
                    {d.licenseExpiry}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-16 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full rounded-full bg-fleet-active"
                        style={{ width: `${d.completionRate}%` }}
                      />
                    </div>
                    <span className="text-muted-foreground text-xs">{d.completionRate}%</span>
                  </div>
                </td>
                <td className="px-5 py-3">
                  <span className={`font-medium ${d.safetyScore >= 90 ? "text-fleet-active" : d.safetyScore >= 75 ? "text-fleet-warning" : "text-fleet-danger"}`}>
                    {d.safetyScore}
                  </span>
                </td>
                <td className="px-5 py-3 text-muted-foreground">{d.complaints}</td>
                <td className="px-5 py-3"><StatusPill status={d.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}
