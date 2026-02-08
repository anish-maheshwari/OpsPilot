
"use client";

import { cn } from "@/lib/utils";
import { statusCardSchema, type StatusCardProps } from "@/schemas/status-card.schema";
import { Activity, AlertTriangle, CheckCircle, Server } from "lucide-react";

const icons = {
    check: CheckCircle,
    alert: AlertTriangle,
    server: Server,
    activity: Activity,
};

const statusColors = {
    success: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800",
    warning: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800",
    error: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800",
    neutral: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400 border-gray-200 dark:border-gray-700",
};

export function StatusCard(props: StatusCardProps) {
    // Validate props at runtime in dev, or just use types
    const { title, value, status, trend, icon } = props;

    const IconComponent = icon ? icons[icon] : null;

    return (
        <div className={cn("p-5 rounded-lg border bg-card shadow-sm transition-all hover:shadow-md", statusColors[status])}>
            <div className="flex items-start justify-between mb-2">
                <h3 className="font-medium text-xs uppercase tracking-wider opacity-70 font-mono">{title}</h3>
                {IconComponent && <IconComponent className="w-4 h-4 opacity-70" />}
            </div>
            <div className="flex items-baseline gap-2 mt-1">
                <div className="text-2xl font-bold tracking-tight font-mono">{value}</div>
                {trend && (
                    <div className="text-xs font-medium opacity-80 bg-background/50 px-1.5 py-0.5 rounded">
                        {trend}
                    </div>
                )}
            </div>
            {/* Status bar */}
            <div className={cn("mt-4 h-1 w-full rounded-full opacity-20 bg-current")} />
        </div>
    );
}

// Export schema for Tambo registration
export { statusCardSchema };
