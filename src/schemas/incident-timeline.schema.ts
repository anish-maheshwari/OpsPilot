
import { z } from "zod";

export const incidentTimelineSchema = z.object({
    incidentId: z.string().describe("ID of the incident"),
    summary: z.string().describe("Brief summary of the incident"),
    events: z.array(
        z.object({
            time: z.string().describe("Time of the event"),
            description: z.string().describe("Description of what happened"),
            status: z.enum(["investigating", "identified", "monitoring", "resolved"]).describe("Status at this stage")
        })
    ).describe("Chronological list of events")
});

export type IncidentTimelineProps = z.infer<typeof incidentTimelineSchema>;
