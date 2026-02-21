import { useState } from "react";
import { Plus } from "lucide-react";
import AppLayout from "@/components/AppLayout";
import PageHeader from "@/components/PageHeader";
import StatusPill from "@/components/StatusPill";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { vehicles as initialVehicles, type Vehicle } from "@/data/mockData";

export default function Vehicles() {
  const [vehicleList, setVehicleList] = useState<Vehicle[]>(initialVehicles);
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all" ? vehicleList : vehicleList.filter(v => v.type === filter);

  const handleAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const newVehicle: Vehicle = {
      id: `NEW-${Date.now()}`,
      name: fd.get("name") as string,
      licensePlate: fd.get("plate") as string,
      model: fd.get("model") as string,
      type: fd.get("type") as Vehicle["type"],
      maxCapacity: Number(fd.get("capacity")),
      odometer: Number(fd.get("odometer")),
      status: "Available",
    };
    setVehicleList(prev => [...prev, newVehicle]);
    setOpen(false);
  };

  return (
    <AppLayout>
      <PageHeader title="Vehicle Registry" description="Manage your fleet assets">
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-36">
            <SelectValue placeholder="Filter type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="Truck">Truck</SelectItem>
            <SelectItem value="Van">Van</SelectItem>
            <SelectItem value="Bike">Bike</SelectItem>
            <SelectItem value="Trailer">Trailer</SelectItem>
          </SelectContent>
        </Select>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Plus className="h-4 w-4 mr-1" /> New Vehicle
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="font-display">Register New Vehicle</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAdd} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Vehicle Name</Label>
                  <Input name="name" required placeholder="e.g. City Runner" />
                </div>
                <div className="space-y-2">
                  <Label>License Plate</Label>
                  <Input name="plate" required placeholder="MH02 AB 1234" />
                </div>
                <div className="space-y-2">
                  <Label>Model</Label>
                  <Input name="model" required placeholder="Tata Ace" />
                </div>
                <div className="space-y-2">
                  <Label>Type</Label>
                  <select name="type" className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm" required>
                    <option value="Truck">Truck</option>
                    <option value="Van">Van</option>
                    <option value="Bike">Bike</option>
                    <option value="Trailer">Trailer</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>Max Capacity (kg)</Label>
                  <Input name="capacity" type="number" required placeholder="500" />
                </div>
                <div className="space-y-2">
                  <Label>Initial Odometer</Label>
                  <Input name="odometer" type="number" required placeholder="0" />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90">Save Vehicle</Button>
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
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">License Plate</th>
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">Model</th>
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">Type</th>
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">Capacity (kg)</th>
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">Odometer</th>
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(v => (
              <tr key={v.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                <td className="px-5 py-3 font-medium text-foreground">{v.id}</td>
                <td className="px-5 py-3 font-mono text-sm text-muted-foreground">{v.licensePlate}</td>
                <td className="px-5 py-3 text-muted-foreground">{v.model}</td>
                <td className="px-5 py-3 text-muted-foreground">{v.type}</td>
                <td className="px-5 py-3 text-muted-foreground">{v.maxCapacity.toLocaleString()}</td>
                <td className="px-5 py-3 text-muted-foreground">{v.odometer.toLocaleString()} km</td>
                <td className="px-5 py-3"><StatusPill status={v.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}
