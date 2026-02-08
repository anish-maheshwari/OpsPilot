
import { z } from "zod";

export const statusCardSchema = z.object({
  title: z.string().describe("Title of the metric (e.g. 'System Uptime')"),
  value: z.string().describe("The main value to display (e.g. '99.9%', 'Healthy')"),
  status: z.enum(["success", "warning", "error", "neutral"]).describe("Visual status indicator color"),
  trend: z.string().optional().describe("Optional trend text (e.g. '+2% vs last week')"),
  icon: z.enum(["check", "alert", "server", "activity"]).optional().describe("Icon to display"),
});

export type StatusCardProps = z.infer<typeof statusCardSchema>;
