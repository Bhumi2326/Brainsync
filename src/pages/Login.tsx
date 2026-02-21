import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Truck, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="flex min-h-screen">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary items-center justify-center p-12">
        <div className="max-w-md text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent mx-auto mb-8">
            <Truck className="h-8 w-8 text-primary-foreground" />
          </div>
          <h2 className="text-3xl font-display font-bold text-primary-foreground mb-4">
            FleetFlow
          </h2>
          <p className="text-primary-foreground/70 text-lg leading-relaxed">
            Modular Fleet & Logistics Management System. Monitor your fleet, optimize routes, and track performance — all in one place.
          </p>
          <div className="mt-12 grid grid-cols-3 gap-6 text-primary-foreground/60">
            <div>
              <p className="text-2xl font-display font-bold text-accent">220+</p>
              <p className="text-xs mt-1">Active Vehicles</p>
            </div>
            <div>
              <p className="text-2xl font-display font-bold text-accent">98%</p>
              <p className="text-xs mt-1">On-Time Rate</p>
            </div>
            <div>
              <p className="text-2xl font-display font-bold text-accent">₹2.6L</p>
              <p className="text-xs mt-1">Monthly Savings</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex flex-1 items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <div className="flex items-center gap-3 mb-8 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent">
              <Truck className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-display text-xl font-bold">FleetFlow</span>
          </div>

          <h1 className="text-2xl font-display font-bold text-foreground mb-2">Welcome back</h1>
          <p className="text-muted-foreground mb-8">Sign in to your fleet management dashboard</p>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="manager@fleetflow.in" defaultValue="manager@fleetflow.in" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  defaultValue="password123"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-muted-foreground">
                <input type="checkbox" className="rounded border-input" defaultChecked />
                Remember me
              </label>
              <button type="button" className="text-accent hover:underline font-medium">
                Forgot password?
              </button>
            </div>

            <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
              Sign In
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
