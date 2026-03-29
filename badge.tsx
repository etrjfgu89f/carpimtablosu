import { Badge } from "@/components/ui/badge";
import { ServerStatus } from "@workspace/api-client-react";

export function StatusBadge({ status }: { status: ServerStatus }) {
  const statusConfig: Record<ServerStatus, { label: string, colorClass: string }> = {
    stopped: { label: "Offline", colorClass: "bg-muted text-muted-foreground border-muted-foreground/20" },
    starting: { label: "Starting", colorClass: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20" },
    running: { label: "Online", colorClass: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" },
    stopping: { label: "Stopping", colorClass: "bg-orange-500/10 text-orange-500 border-orange-500/20" },
  };

  const config = statusConfig[status] || statusConfig.stopped;

  return (
    <Badge variant="outline" className={`${config.colorClass} px-3 py-1 font-medium capitalize flex items-center gap-1.5`}>
      <span className={`w-1.5 h-1.5 rounded-full ${status === 'running' ? 'bg-emerald-500 animate-pulse' : 'bg-current'}`} />
      {config.label}
    </Badge>
  );
}
