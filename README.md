# 🚛 FleetFlow

## Modular Fleet & Logistics Management System

------------------------------------------------------------------------

## 📌 Objective

FleetFlow replaces inefficient manual logbooks with a centralized,
rule-based digital system that optimizes fleet lifecycle management,
monitors driver safety, and tracks operational & financial performance
in real time.

------------------------------------------------------------------------

# 🧱 Tech Stack

## Frontend

-   React (JavaScript)
-   Tailwind CSS
-   React Router
-   Context API / Zustand

## Backend & Database

-   Supabase (PostgreSQL)
-   Supabase Auth (RBAC)
-   Supabase Realtime
-   Supabase Storage

------------------------------------------------------------------------

# 👥 Target Users

### 🚛 Fleet Managers

-   Monitor vehicle health
-   Manage lifecycle & scheduling
-   Track maintenance

### 📦 Dispatchers

-   Create & assign trips
-   Assign drivers
-   Validate cargo loads

### 🛡️ Safety Officers

-   Monitor compliance
-   Track license expirations
-   Manage safety scores

### 📊 Financial Analysts

-   Audit fuel spend
-   Monitor maintenance ROI
-   Analyze operational costs

------------------------------------------------------------------------

# 🖥️ Core System Pages

## 🔐 1. Login & Authentication

-   Email / Password login
-   Forgot password
-   Role-Based Access Control (RBAC)

## 📊 2. Command Center (Dashboard)

-   Active Fleet (On Trip)
-   Maintenance Alerts (In Shop)
-   Utilization Rate
-   Pending Cargo
-   Filters by Type, Status, Region

## 🚘 3. Vehicle Registry

-   Name / Model
-   License Plate (Unique)
-   Max Load Capacity
-   Odometer
-   Status (Available, On Trip, In Shop, Retired)

## 🚦 4. Trip Dispatcher

Validation Rule: IF CargoWeight \> MaxCapacity → Prevent Creation

Lifecycle: Draft → Dispatched → Completed → Cancelled

## 🛠️ 5. Maintenance Logs

Adding vehicle to Service Log: Status → In Shop Hidden from dispatcher
pool

## ⛽ 6. Expense & Fuel Logging

Total Operational Cost = Fuel + Maintenance

## 👨‍✈️ 7. Driver Safety Profiles

-   License expiry tracking
-   Trip completion rate
-   Safety score
-   Status: On Duty / Off Duty / Suspended

## 📈 8. Analytics & Reports

Fuel Efficiency = km / L Vehicle ROI = (Revenue - (Maintenance + Fuel))
/ Acquisition Cost Exports: CSV / PDF

------------------------------------------------------------------------

# 🗄️ Database Tables

vehicles\
drivers\
trips\
maintenance_logs\
fuel_logs

Relational links via Foreign Keys (Vehicle ID, Driver ID)

------------------------------------------------------------------------

# 🚀 Installation Guide

## 📦 Prerequisites

-   Node.js v18+
-   npm
-   Supabase account

## 1️⃣ Clone Repo

git clone https://github.com/your-username/fleetflow.git cd fleetflow

## 2️⃣ Install Dependencies

npm install

## 3️⃣ Setup Supabase

Create project → Copy URL & Anon Key

## 4️⃣ Environment Variables (.env)

VITE_SUPABASE_URL=your_project_url\
VITE_SUPABASE_ANON_KEY=your_anon_key

## 5️⃣ Run Dev Server

npm run dev

## 🏗️ Production Build

npm run build

------------------------------------------------------------------------

# 🔮 Future Enhancements

-   GPS Tracking
-   Predictive Maintenance
-   Route Optimization
-   Driver Mobile App
-   Multi-tenant SaaS
-   Subscription Billing

------------------------------------------------------------------------

# 📄 License

MIT License
