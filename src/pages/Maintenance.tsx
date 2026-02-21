import { useState } from "react";
import { Plus } from "lucide-react";
import AppLayout from "@/components/AppLayout";
import PageHeader from "@/components/PageHeader";
import StatusPill from "@/components/StatusPill";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { maintenanceLogs as initialLogs, vehicles, getVehicleById, type MaintenanceLog } from "@/data/mockData";

export default function Maintenance() {
  const [logs, setLogs] = useState<MaintenanceLog[]>(initialLogs);
  const [open, setOpen] = useState(false);

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const newLog: MaintenanceLog = {
      id: `SRV-${String(logs.length + 1).padStart(3, "0")}`,
      vehicleId: fd.get("vehicle") as string,
      issue: fd.get("issue") as string,
      date: fd.get("date") as string,
      cost: Number(fd.get("cost")),
      status: "Scheduled",
    };
    setLogs(prev => [...prev, newLog]);
    setOpen(false);
  };

  return (
    <AppLayout>
      <PageHeader title="Maintenance & Service Logs" description="Preventative and reactive vehicle health tracking">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Plus className="h-4 w-4 mr-1" /> New Service
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="font-display">Create Service Log</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="space-y-2">
                <Label>Vehicle</Label>
                <select name="vehicle" className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm" required>
                  <option value="">Select vehicle</option>
                  {vehicles.map(v => (
                    <option key={v.id} value={v.id}>{v.name} ({v.id})</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label>Issue / Service</Label>
                <Input name="issue" required placeholder="e.g. Oil Change" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input name="date" type="date" required />
                </div>
                <div className="space-y-2">
                  <Label>Estimated Cost (₹)</Label>
                  <Input name="cost" type="number" required placeholder="5000" />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90">Create</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </PageHeader>

      <div className="rounded-lg border bg-card shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">Log ID</th>
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">Vehicle</th>
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">Issue / Service</th>
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">Date</th>
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">Cost (₹)</th>
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">Status</th>
            </tr>
          </thead>
          <tbody>
            {logs.map(log => {
              const vehicle = getVehicleById(log.vehicleId);
              return (
                <tr key={log.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-5 py-3 font-medium text-foreground">{log.id}</td>
                  <td className="px-5 py-3 text-muted-foreground">{vehicle?.name ?? log.vehicleId}</td>
                  <td className="px-5 py-3 text-muted-foreground">{log.issue}</td>
                  <td className="px-5 py-3 text-muted-foreground">{log.date}</td>
                  <td className="px-5 py-3 text-muted-foreground">₹{log.cost.toLocaleString()}</td>
                  <td className="px-5 py-3"><StatusPill status={log.status} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}
