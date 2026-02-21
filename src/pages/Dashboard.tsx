import { Truck, AlertTriangle, Package, TrendingUp } from "lucide-react";
import AppLayout from "@/components/AppLayout";
import KpiCard from "@/components/KpiCard";
import PageHeader from "@/components/PageHeader";
import StatusPill from "@/components/StatusPill";
import { vehicles, trips, getVehicleById, getDriverById } from "@/data/mockData";

export default function Dashboard() {
  const activeFleet = vehicles.filter(v => v.status === "On Trip").length;
  const inShop = vehicles.filter(v => v.status === "In Shop").length;
  const available = vehicles.filter(v => v.status === "Available").length;
  const utilization = Math.round((activeFleet / (vehicles.length - vehicles.filter(v => v.status === "Retired").length)) * 100);
  const pendingCargo = trips.filter(t => t.status === "Draft").length;

  return (
    <AppLayout>
      <PageHeader title="Command Center" description="Fleet overview and operational status" />

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <KpiCard title="Active Fleet" value={activeFleet} icon={Truck} color={1} subtitle={`${available} available`} />
        <KpiCard title="Maintenance Alerts" value={inShop} icon={AlertTriangle} color={2} subtitle="Vehicles in shop" />
        <KpiCard title="Utilization Rate" value={`${utilization}%`} icon={TrendingUp} color={3} subtitle="Of operational fleet" />
        <KpiCard title="Pending Cargo" value={pendingCargo} icon={Package} color={4} subtitle="Awaiting dispatch" />
      </div>

      {/* Recent Trips */}
      <div className="rounded-lg border bg-card shadow-sm">
        <div className="px-5 py-4 border-b">
          <h2 className="font-display font-semibold text-foreground">Recent Trips</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="px-5 py-3 text-left font-medium text-muted-foreground">Trip ID</th>
                <th className="px-5 py-3 text-left font-medium text-muted-foreground">Vehicle</th>
                <th className="px-5 py-3 text-left font-medium text-muted-foreground">Driver</th>
                <th className="px-5 py-3 text-left font-medium text-muted-foreground">Route</th>
                <th className="px-5 py-3 text-left font-medium text-muted-foreground">Cargo (kg)</th>
                <th className="px-5 py-3 text-left font-medium text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {trips.map(trip => {
                const vehicle = getVehicleById(trip.vehicleId);
                const driver = getDriverById(trip.driverId);
                return (
                  <tr key={trip.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                    <td className="px-5 py-3 font-medium text-foreground">{trip.id}</td>
                    <td className="px-5 py-3 text-muted-foreground">{vehicle?.name ?? trip.vehicleId}</td>
                    <td className="px-5 py-3 text-muted-foreground">{driver?.name ?? trip.driverId}</td>
                    <td className="px-5 py-3 text-muted-foreground">{trip.origin} → {trip.destination}</td>
                    <td className="px-5 py-3 text-muted-foreground">{trip.cargoWeight}</td>
                    <td className="px-5 py-3"><StatusPill status={trip.status} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}
