
import { z } from "zod";

export const actionChecklistSchema = z.object({
    title: z.string().describe("Checklist title (e.g. 'Rollback Procedure')"),
    items: z.array(
        z.object({
            id: z.string(),
            label: z.string().describe("The action item text"),
            checked: z.boolean().optional().default(false),
            critical: z.boolean().optional().describe("If true, highlights as critical step")
        })
    ).describe("List of action items")
});

export type ActionChecklistProps = z.infer<typeof actionChecklistSchema>;
