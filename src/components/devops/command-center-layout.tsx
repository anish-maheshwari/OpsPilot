
"use client";

import { Activity, Clock, LayoutDashboard, Terminal } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface CommandCenterLayoutProps {
    children: React.ReactNode;
}

export function CommandCenterLayout({ children }: CommandCenterLayoutProps) {
    const [environment, setEnvironment] = useState<"Production" | "Staging" | "Dev">("Production");
    const [timestamp, setTimestamp] = useState<string>("");

    useEffect(() => {
        // Initial timestamp
        setTimestamp(new Date().toLocaleTimeString());

        // Update every second
        const interval = setInterval(() => {
            setTimestamp(new Date().toLocaleTimeString());
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const envStyles = {
        Production: "text-red-600 bg-red-50 border-red-200 dark:bg-red-950/30 dark:border-red-900 dark:text-red-400",
        Staging: "text-yellow-600 bg-yellow-50 border-yellow-200 dark:bg-yellow-950/30 dark:border-yellow-900 dark:text-yellow-400",
        Dev: "text-green-600 bg-green-50 border-green-200 dark:bg-green-950/30 dark:border-green-900 dark:text-green-400",
    };

    return (
        <div className="flex flex-col h-screen bg-background text-foreground">

            {/* Top Header */}
            <header className="h-14 border-b border-border flex items-center justify-between px-4 bg-card/50 backdrop-blur-sm shrink-0 z-10 sticky top-0">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-md border border-primary/20">
                        <Terminal className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex flex-col">
                        <h1 className="font-bold text-sm tracking-tight leading-none text-foreground">DEV_OPS // COMMAND_CENTER</h1>
                        <span className="text-[10px] text-muted-foreground font-mono tracking-wider uppercase">v2.4.0-stable</span>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    {/* Environment Selector */}
                    <div className="flex bg-muted/30 p-0.5 rounded-lg border border-border/50">
                        {(["Production", "Staging", "Dev"] as const).map((env) => (
                            <button
                                key={env}
                                onClick={() => setEnvironment(env)}
                                className={cn(
                                    "px-3 py-1 text-[11px] font-medium rounded-md transition-all font-mono uppercase tracking-wide",
                                    environment === env
                                        ? "bg-background shadow-sm text-foreground border border-border/50"
                                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                                )}
                            >
                                {env}
                            </button>
                        ))}
                    </div>

                    {/* Status Indicator */}
                    <div className={cn(
                        "flex items-center gap-2 px-3 py-1.5 rounded border text-[11px] font-bold uppercase tracking-wider shadow-[0_0_10px_-3px_currentColor]",
                        envStyles[environment]
                    )}>
                        <Activity className="w-3.5 h-3.5 animate-pulse" />
                        {environment}
                    </div>

                    {/* Clock */}
                    <div className="flex items-center gap-2 text-xs text-primary font-mono bg-muted/30 px-3 py-1.5 rounded border border-primary/20 shadow-inner">
                        <Clock className="w-3.5 h-3.5" />
                        {timestamp}
                    </div>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="flex-1 overflow-hidden relative">
                {children}
            </main>
        </div>
    );
}
