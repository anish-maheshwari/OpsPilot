
import { z } from "zod";

export const logTableSchema = z.object({
    title: z.string().describe("Table title (e.g. 'Recent Error Logs')"),
    columns: z.array(z.string()).describe("List of column headers"),
    rows: z.array(
        z.object({
            id: z.string(),
            timestamp: z.string(),
            level: z.enum(["INFO", "WARN", "ERROR", "DEBUG"]),
            message: z.string(),
            source: z.string().optional()
        })
    ).describe("Array of log entries")
});

export type LogTableProps = z.infer<typeof logTableSchema>;
