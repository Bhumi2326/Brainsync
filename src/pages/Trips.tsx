import { useState } from "react";
import { Plus } from "lucide-react";
import AppLayout from "@/components/AppLayout";
import PageHeader from "@/components/PageHeader";
import StatusPill from "@/components/StatusPill";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { vehicles, drivers, trips as initialTrips, getVehicleById, getDriverById, type Trip } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";

export default function Trips() {
  const [tripList, setTripList] = useState<Trip[]>(initialTrips);
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  const availableVehicles = vehicles.filter(v => v.status === "Available");
  const availableDrivers = drivers.filter(d => d.status === "On Duty" && new Date(d.licenseExpiry) > new Date());

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const vehicleId = fd.get("vehicle") as string;
    const cargoWeight = Number(fd.get("cargo"));
    const vehicle = getVehicleById(vehicleId);

    if (vehicle && cargoWeight > vehicle.maxCapacity) {
      toast({
        title: "Overload!",
        description: `Cargo ${cargoWeight}kg exceeds ${vehicle.name}'s capacity of ${vehicle.maxCapacity}kg`,
        variant: "destructive",
      });
      return;
    }

    const newTrip: Trip = {
      id: `TRP-${String(tripList.length + 1).padStart(3, "0")}`,
      vehicleId,
      driverId: fd.get("driver") as string,
      origin: fd.get("origin") as string,
      destination: fd.get("destination") as string,
      cargoWeight,
      estimatedFuelCost: Number(fd.get("fuel")),
      status: "Dispatched",
      date: new Date().toISOString().split("T")[0],
    };
    setTripList(prev => [...prev, newTrip]);
    setOpen(false);
    toast({ title: "Trip dispatched!", description: `${newTrip.id} created successfully` });
  };

  return (
    <AppLayout>
      <PageHeader title="Trip Dispatcher" description="Create and manage delivery trips">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Plus className="h-4 w-4 mr-1" /> New Trip
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="font-display">Dispatch New Trip</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Vehicle</Label>
                  <select name="vehicle" className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm" required>
                    <option value="">Select vehicle</option>
                    {availableVehicles.map(v => (
                      <option key={v.id} value={v.id}>{v.name} ({v.maxCapacity}kg)</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>Driver</Label>
                  <select name="driver" className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm" required>
                    <option value="">Select driver</option>
                    {availableDrivers.map(d => (
                      <option key={d.id} value={d.id}>{d.name}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>Origin</Label>
                  <Input name="origin" required placeholder="Mumbai" />
                </div>
                <div className="space-y-2">
                  <Label>Destination</Label>
                  <Input name="destination" required placeholder="Pune" />
                </div>
                <div className="space-y-2">
                  <Label>Cargo Weight (kg)</Label>
                  <Input name="cargo" type="number" required placeholder="450" />
                </div>
                <div className="space-y-2">
                  <Label>Est. Fuel Cost (₹)</Label>
                  <Input name="fuel" type="number" required placeholder="3000" />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90">Confirm & Dispatch</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </PageHeader>

      <div className="rounded-lg border bg-card shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">Trip ID</th>
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">Vehicle</th>
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">Driver</th>
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">Origin</th>
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">Destination</th>
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">Cargo (kg)</th>
              <th className="px-5 py-3 text-left font-medium text-muted-foreground">Status</th>
            </tr>
          </thead>
          <tbody>
            {tripList.map(trip => {
              const vehicle = getVehicleById(trip.vehicleId);
              const driver = getDriverById(trip.driverId);
              return (
                <tr key={trip.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-5 py-3 font-medium text-foreground">{trip.id}</td>
                  <td className="px-5 py-3 text-muted-foreground">{vehicle?.name ?? trip.vehicleId}</td>
                  <td className="px-5 py-3 text-muted-foreground">{driver?.name ?? trip.driverId}</td>
                  <td className="px-5 py-3 text-muted-foreground">{trip.origin}</td>
                  <td className="px-5 py-3 text-muted-foreground">{trip.destination}</td>
                  <td className="px-5 py-3 text-muted-foreground">{trip.cargoWeight}</td>
                  <td className="px-5 py-3"><StatusPill status={trip.status} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}
