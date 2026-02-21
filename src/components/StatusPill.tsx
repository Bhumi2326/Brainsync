type StatusType = "active" | "warning" | "danger" | "idle" | "info";

const statusMap: Record<string, StatusType> = {
  Available: "active",
  "On Trip": "info",
  "In Shop": "warning",
  Retired: "idle",
  "On Duty": "active",
  "Off Duty": "idle",
  Suspended: "danger",
  Draft: "idle",
  Dispatched: "info",
  Completed: "active",
  Cancelled: "danger",
  Scheduled: "info",
  "In Progress": "warning",
  Pending: "warning",
  Approved: "active",
  Done: "active",
  "On way": "info",
};

export default function StatusPill({ status }: { status: string }) {
  const type = statusMap[status] || "idle";
  return (
    <span className={`status-pill status-${type}`}>
      <span className={`mr-1.5 h-1.5 w-1.5 rounded-full bg-fleet-${type}`} />
      {status}
    </span>
  );
}
