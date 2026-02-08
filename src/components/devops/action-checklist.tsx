
"use client";

import { cn } from "@/lib/utils";
import { actionChecklistSchema, type ActionChecklistProps } from "@/schemas/action-checklist.schema";
import { CheckSquare, Square, AlertOctagon } from "lucide-react";
import { useState } from "react";

export function ActionChecklist({ title, items: initialItems }: ActionChecklistProps) {
    // Local state for interactivity, though AI refreshes might reset this without persistent storage
    // For a hackathon demo, local state is usually enough for "showing" interaction
    const [items, setItems] = useState(initialItems || []);

    const toggleItem = (id: string) => {
        setItems(current =>
            current.map(item =>
                item.id === id ? { ...item, checked: !item.checked } : item
            )
        );
    };

    const progress = Math.round((items.filter(i => i.checked).length / items.length) * 100) || 0;

    return (
        <div className="w-full rounded-lg border border-border bg-card text-card-foreground shadow-sm overflow-hidden group/card">
            <div className="px-4 py-3 border-b border-border bg-muted/30 flex justify-between items-center">
                <h3 className="font-semibold text-sm tracking-tight">{title}</h3>
                <div className="text-[10px] font-mono font-bold px-1.5 py-0.5 bg-background border border-border rounded text-muted-foreground">
                    {progress}% DONE
                </div>
            </div>

            {/* Progress bar */}
            <div className="h-1 w-full bg-muted">
                <div
                    className={cn(
                        "h-full transition-all duration-500 ease-out",
                        progress === 100 ? "bg-green-500" : "bg-primary"
                    )}
                    style={{ width: `${progress}%` }}
                />
            </div>

            <div className="p-1 max-h-[300px] overflow-y-auto">
                {items.map((item) => (
                    <div
                        key={item.id}
                        onClick={() => toggleItem(item.id)}
                        className={cn(
                            "group flex items-center gap-3 p-2 rounded cursor-pointer transition-all border border-transparent",
                            !item.checked && "hover:bg-muted/50 hover:border-border/30",
                            item.checked && "opacity-50 grayscale",
                            item.critical && !item.checked && "bg-destructive/5 hover:bg-destructive/10 border-destructive/20 hover:border-destructive/30"
                        )}
                    >
                        <div className={cn(
                            "flex-shrink-0 transition-colors",
                            item.checked ? "text-primary" : "text-muted-foreground group-hover:text-primary",
                            item.critical && !item.checked && "text-destructive"
                        )}>
                            {item.checked ? <CheckSquare className="w-4 h-4" /> : <Square className="w-4 h-4" />}
                        </div>

                        <div className="flex-grow flex flex-col justify-center">
                            <span className={cn(
                                "text-xs font-medium select-none transition-all leading-none",
                                item.checked && "line-through"
                            )}>
                                {item.label}
                            </span>
                            {item.critical && !item.checked && (
                                <span className="text-[9px] text-destructive font-bold uppercase tracking-wider mt-0.5">Critical Step</span>
                            )}
                        </div>

                        {item.critical && (
                            <AlertOctagon className={cn(
                                "w-3 h-3 flex-shrink-0 opacity-50",
                                item.checked ? "text-muted-foreground" : "text-destructive"
                            )} />
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

export { actionChecklistSchema };
