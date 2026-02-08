
"use client";

import { cn } from "@/lib/utils";
import { incidentTimelineSchema, type IncidentTimelineProps } from "@/schemas/incident-timeline.schema";
import { Circle, CheckCircle2, Clock, AlertCircle } from "lucide-react";

const statusIcons = {
    investigating: AlertCircle,
    identified: Clock,
    monitoring: Circle,
    resolved: CheckCircle2,
};

const statusStyles = {
    investigating: "text-red-500 bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-900",
    identified: "text-yellow-500 bg-yellow-50 dark:bg-yellow-950/30 border-yellow-200 dark:border-yellow-900",
    monitoring: "text-blue-500 bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-900",
    resolved: "text-green-500 bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-900",
};

export function IncidentTimeline({ incidentId, summary, events }: IncidentTimelineProps) {
    return (
        <div className="w-full p-4 rounded-lg border border-border bg-card text-card-foreground shadow-sm">
            <div className="flex flex-col gap-1 mb-6 border-b border-border/50 pb-4">
                <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-muted text-muted-foreground uppercase border border-border">
                        {incidentId}
                    </span>
                    <div className="h-4 w-[1px] bg-border/50" />
                    <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Incident Report</span>
                </div>
                <h3 className="text-lg font-bold mt-1 tracking-tight">{summary}</h3>
            </div>

            <div className="relative pl-2 ml-1 space-y-0">
                {/* Continuous line background */}
                <div className="absolute top-2 bottom-4 left-[21px] w-[2px] bg-border/50" />

                {(events || []).map((event, idx) => {
                    const Icon = statusIcons[event.status] || Circle;
                    return (
                        <div key={idx} className="relative pl-10 pb-8 last:pb-0">
                            <span className={cn(
                                "absolute left-[12px] top-0 p-1 rounded-full border-2 bg-card z-10 transition-transform hover:scale-110",
                                statusStyles[event.status] ? statusStyles[event.status].split(" ")[0] : "text-muted-foreground",
                                statusStyles[event.status] ? statusStyles[event.status].split(" ").pop() : "border-border"
                            )}>
                                <Icon className="w-3.5 h-3.5" />
                            </span>

                            <div className="flex flex-col gap-1 bg-muted/20 p-3 rounded-md border border-border/20 hover:border-border/50 transition-colors">
                                <div className="flex items-center justify-between">
                                    <span className={cn(
                                        "text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider",
                                        statusStyles[event.status]
                                    )}>
                                        {event.status}
                                    </span>
                                    <span className="text-[10px] font-mono text-muted-foreground">
                                        {event.time}
                                    </span>
                                </div>
                                <p className="mt-1 text-sm text-foreground/90 leading-relaxed font-medium">
                                    {event.description}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export { incidentTimelineSchema };
