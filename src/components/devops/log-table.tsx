
"use client";

import { cn } from "@/lib/utils";
import { logTableSchema, type LogTableProps } from "@/schemas/log-table.schema";

const levelColors = {
    INFO: "text-blue-600 dark:text-blue-400",
    WARN: "text-yellow-600 dark:text-yellow-400",
    ERROR: "text-red-600 dark:text-red-400 font-bold",
    DEBUG: "text-gray-500 dark:text-gray-400",
};

export function LogTable({ title, columns, rows }: LogTableProps) {
    return (
        <div className="w-full rounded-lg border border-border bg-card text-card-foreground shadow-sm overflow-hidden font-mono text-xs">
            <div className="px-4 py-2 border-b border-border bg-muted/50 flex items-center justify-between">
                <h3 className="font-bold tracking-tight uppercase text-[10px] text-muted-foreground">LOG_OUTPUT // {title}</h3>
                <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-red-500/50" />
                    <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                    <div className="w-2 h-2 rounded-full bg-green-500/50" />
                </div>
            </div>
            <div className="overflow-x-auto max-h-[300px]">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-muted/80 text-muted-foreground sticky top-0 z-10 backdrop-blur-sm">
                        <tr>
                            {(columns || []).map((col, i) => (
                                <th key={i} className="px-3 py-2 font-medium tracking-wider border-b border-border whitespace-nowrap">
                                    {col}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                        {(rows || []).map((row) => (
                            <tr key={row.id} className="hover:bg-muted/30 transition-colors group">
                                <td className="px-3 py-1.5 opacity-60 whitespace-nowrap border-r border-border/30">{row.timestamp}</td>
                                <td className={cn("px-3 py-1.5 font-bold border-r border-border/30 w-20 text-center", levelColors[row.level])}>
                                    {row.level}
                                </td>
                                <td className="px-3 py-1.5 break-all text-foreground/90 group-hover:text-foreground">{row.message}</td>
                                <td className="px-3 py-1.5 opacity-60 whitespace-nowrap text-right">{row.source || "-"}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export { logTableSchema };
