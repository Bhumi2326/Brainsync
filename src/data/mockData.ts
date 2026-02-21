export interface Vehicle {
  id: string;
  name: string;
  licensePlate: string;
  model: string;
  type: "Truck" | "Van" | "Bike" | "Trailer";
  maxCapacity: number;
  odometer: number;
  status: "Available" | "On Trip" | "In Shop" | "Retired";
}

export interface Driver {
  id: string;
  name: string;
  licenseNumber: string;
  licenseExpiry: string;
  category: string;
  completionRate: number;
  safetyScore: number;
  complaints: number;
  status: "On Duty" | "Off Duty" | "Suspended" | "On Trip";
}

export interface Trip {
  id: string;
  vehicleId: string;
  driverId: string;
  origin: string;
  destination: string;
  cargoWeight: number;
  estimatedFuelCost: number;
  status: "Draft" | "Dispatched" | "On Trip" | "Completed" | "Cancelled";
  date: string;
}

export interface MaintenanceLog {
  id: string;
  vehicleId: string;
  issue: string;
  date: string;
  cost: number;
  status: "Scheduled" | "In Progress" | "Completed";
}

export interface Expense {
  id: string;
  tripId: string;
  driverId: string;
  distance: number;
  fuelCost: number;
  miscExpense: number;
  status: "Pending" | "Approved" | "Done";
}

export const vehicles: Vehicle[] = [
  { id: "VAN-01", name: "City Runner", licensePlate: "MH02 AB 1234", model: "Tata Ace", type: "Van", maxCapacity: 500, odometer: 45200, status: "Available" },
  { id: "TRK-01", name: "Highway King", licensePlate: "MH04 CD 5678", model: "Ashok Leyland", type: "Truck", maxCapacity: 2000, odometer: 120300, status: "On Trip" },
  { id: "VAN-02", name: "Quick Dash", licensePlate: "MH01 EF 9012", model: "Mahindra Bolero", type: "Van", maxCapacity: 750, odometer: 67800, status: "In Shop" },
  { id: "TRK-02", name: "Thunder Haul", licensePlate: "MH03 GH 3456", model: "BharatBenz", type: "Truck", maxCapacity: 3000, odometer: 89500, status: "Available" },
  { id: "BKE-01", name: "Flash Rider", licensePlate: "MH02 IJ 7890", model: "TVS XL", type: "Bike", maxCapacity: 50, odometer: 12400, status: "Available" },
  { id: "TRL-01", name: "Mega Mover", licensePlate: "MH05 KL 2345", model: "Volvo FH", type: "Trailer", maxCapacity: 5000, odometer: 210000, status: "On Trip" },
  { id: "VAN-03", name: "Street Swift", licensePlate: "MH01 MN 6789", model: "Force Traveller", type: "Van", maxCapacity: 600, odometer: 34100, status: "Available" },
  { id: "TRK-03", name: "Iron Horse", licensePlate: "MH04 OP 0123", model: "Eicher Pro", type: "Truck", maxCapacity: 1500, odometer: 78900, status: "Retired" },
];

export const drivers: Driver[] = [
  { id: "DRV-01", name: "Rajesh Kumar", licenseNumber: "MH0220230001", licenseExpiry: "2027-03-15", category: "Heavy", completionRate: 95, safetyScore: 92, complaints: 1, status: "On Duty" },
  { id: "DRV-02", name: "Priya Sharma", licenseNumber: "MH0420230042", licenseExpiry: "2026-08-22", category: "Light", completionRate: 98, safetyScore: 96, complaints: 0, status: "On Trip" },
  { id: "DRV-03", name: "Amit Patel", licenseNumber: "MH0120230103", licenseExpiry: "2025-12-01", category: "Heavy", completionRate: 88, safetyScore: 78, complaints: 4, status: "Off Duty" },
  { id: "DRV-04", name: "Suresh Reddy", licenseNumber: "MH0320230204", licenseExpiry: "2027-06-30", category: "Heavy", completionRate: 92, safetyScore: 89, complaints: 2, status: "On Duty" },
  { id: "DRV-05", name: "Neha Gupta", licenseNumber: "MH0220230305", licenseExpiry: "2026-11-15", category: "Light", completionRate: 97, safetyScore: 94, complaints: 0, status: "On Duty" },
  { id: "DRV-06", name: "Vikram Singh", licenseNumber: "MH0520230406", licenseExpiry: "2024-05-10", category: "Heavy", completionRate: 75, safetyScore: 65, complaints: 7, status: "Suspended" },
];

export const trips: Trip[] = [
  { id: "TRP-001", vehicleId: "TRK-01", driverId: "DRV-02", origin: "Mumbai", destination: "Pune", cargoWeight: 1800, estimatedFuelCost: 4500, status: "On Trip", date: "2026-02-20" },
  { id: "TRP-002", vehicleId: "TRL-01", driverId: "DRV-04", origin: "Delhi", destination: "Jaipur", cargoWeight: 4200, estimatedFuelCost: 8200, status: "On Trip", date: "2026-02-19" },
  { id: "TRP-003", vehicleId: "VAN-01", driverId: "DRV-01", origin: "Chennai", destination: "Bangalore", cargoWeight: 420, estimatedFuelCost: 3200, status: "Completed", date: "2026-02-18" },
  { id: "TRP-004", vehicleId: "VAN-03", driverId: "DRV-05", origin: "Hyderabad", destination: "Vizag", cargoWeight: 550, estimatedFuelCost: 5100, status: "Completed", date: "2026-02-17" },
  { id: "TRP-005", vehicleId: "BKE-01", driverId: "DRV-01", origin: "Mumbai Local", destination: "Andheri", cargoWeight: 30, estimatedFuelCost: 200, status: "Completed", date: "2026-02-16" },
  { id: "TRP-006", vehicleId: "TRK-02", driverId: "DRV-04", origin: "Pune", destination: "Nashik", cargoWeight: 2500, estimatedFuelCost: 6000, status: "Draft", date: "2026-02-21" },
];

export const maintenanceLogs: MaintenanceLog[] = [
  { id: "SRV-001", vehicleId: "VAN-02", issue: "Engine Overhaul", date: "2026-02-15", cost: 25000, status: "In Progress" },
  { id: "SRV-002", vehicleId: "TRK-01", issue: "Brake Pad Replacement", date: "2026-02-10", cost: 8000, status: "Completed" },
  { id: "SRV-003", vehicleId: "VAN-01", issue: "Oil Change", date: "2026-02-12", cost: 3500, status: "Completed" },
  { id: "SRV-004", vehicleId: "TRL-01", issue: "Tire Rotation", date: "2026-02-20", cost: 12000, status: "Scheduled" },
  { id: "SRV-005", vehicleId: "TRK-03", issue: "Transmission Repair", date: "2026-01-28", cost: 45000, status: "Completed" },
];

export const expenses: Expense[] = [
  { id: "EXP-001", tripId: "TRP-003", driverId: "DRV-01", distance: 340, fuelCost: 3100, miscExpense: 500, status: "Done" },
  { id: "EXP-002", tripId: "TRP-004", driverId: "DRV-05", distance: 620, fuelCost: 4800, miscExpense: 1200, status: "Done" },
  { id: "EXP-003", tripId: "TRP-005", driverId: "DRV-01", distance: 25, fuelCost: 180, miscExpense: 0, status: "Done" },
  { id: "EXP-004", tripId: "TRP-001", driverId: "DRV-02", distance: 150, fuelCost: 4200, miscExpense: 800, status: "Pending" },
  { id: "EXP-005", tripId: "TRP-002", driverId: "DRV-04", distance: 280, fuelCost: 7800, miscExpense: 1500, status: "Pending" },
];

export const getVehicleById = (id: string) => vehicles.find(v => v.id === id);
export const getDriverById = (id: string) => drivers.find(d => d.id === id);

export const monthlyFinancials = [
  { month: "Sep", revenue: 420000, fuelCost: 120000, maintenance: 45000 },
  { month: "Oct", revenue: 510000, fuelCost: 140000, maintenance: 30000 },
  { month: "Nov", revenue: 480000, fuelCost: 135000, maintenance: 55000 },
  { month: "Dec", revenue: 550000, fuelCost: 155000, maintenance: 40000 },
  { month: "Jan", revenue: 600000, fuelCost: 160000, maintenance: 52000 },
  { month: "Feb", revenue: 520000, fuelCost: 145000, maintenance: 35000 },
];

export const fuelEfficiencyData = [
  { month: "Sep", kmPerL: 5.2 },
  { month: "Oct", kmPerL: 5.8 },
  { month: "Nov", kmPerL: 5.5 },
  { month: "Dec", kmPerL: 6.1 },
  { month: "Jan", kmPerL: 5.9 },
  { month: "Feb", kmPerL: 6.3 },
];
