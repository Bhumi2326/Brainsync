import { useState } from "react";
import { Plus } from "lucide-react";
import AppLayout from "@/components/AppLayout";
import PageHeader from "@/components/PageHeader";
import StatusPill from "@/components/StatusPill";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { expenses as initialExpenses, trips, getDriverById, type Expense } from "@/data/mockData";

export default function Expenses() {
  const [expenseList, setExpenseList] = useState<Expense[]>(initialExpenses);
  const [open, setOpen] = useState(false);

  const completedTrips = trips.filter(t => t.status === "Completed" || t.status === "On Trip");

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const newExpense: Expense = {
      id: `EXP-${String(expenseList.length + 1).padStart(3, "0")}`,
      tripId: fd.get("trip") as string,
      driverId: fd.get("driver") as string,
      distance: Number(fd.get("distance")),
      fuelCost: Number(fd.get("fuel")),
      miscExpense: Number(fd.get("misc") || 0),
      status: "Pending",
    };
    setExpenseList(prev => [...prev, newExpense]);
    setOpen(false);
  };

  return (
    <AppLayout>
      <PageHeader title="Trip & Expense Logging" description="Track fuel costs and operational expenses">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Plus className="h-4 w-4 mr-1" /> Add Expense
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="font-display">New Expense Entry</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Trip</Label>
                  <select name="trip" className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm" required>
                    <option value="">Select trip</option>
                    {completedTrips.map(t => (
                      <option key={t.id} value={t.id}>{t.id} ({t.origin}→{t.destination})</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>Driver</Label>
                  <Input name="driver" required placeholder="DRV-01" />
                </div>
                <div className="space-y-2">
                  <Label>Distance (km)</Label>
                  <Input name="distance" type="number" required />
                </div>
                <div className="space-y-2">
                  <Label>Fuel Cost (₹)</Label>
                  <Input name="fuel" type="number" required />
                </div>
                <div className="space-y-2 col-span-2">
                  <Label>Misc Expense (₹)</Label>
                  <Input name="misc" type="number" placeholder="0" />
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
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">ID</th>
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">Trip</th>
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">Driver</th>
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">Distance</th>
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">Fuel (₹)</th>
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">Misc (₹)</th>
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">Total (₹)</th>
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">Status</th>
            </tr>
          </thead>
          <tbody>
            {expenseList.map(exp => {
              const driver = getDriverById(exp.driverId);
              return (
                <tr key={exp.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-5 py-3 font-medium text-foreground">{exp.id}</td>
                  <td className="px-5 py-3 text-muted-foreground">{exp.tripId}</td>
                  <td className="px-5 py-3 text-muted-foreground">{driver?.name ?? exp.driverId}</td>
                  <td className="px-5 py-3 text-muted-foreground">{exp.distance} km</td>
                  <td className="px-5 py-3 text-muted-foreground">₹{exp.fuelCost.toLocaleString()}</td>
                  <td className="px-5 py-3 text-muted-foreground">₹{exp.miscExpense.toLocaleString()}</td>
                  <td className="px-5 py-3 font-medium text-foreground">₹{(exp.fuelCost + exp.miscExpense).toLocaleString()}</td>
                  <td className="px-5 py-3"><StatusPill status={exp.status} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}
