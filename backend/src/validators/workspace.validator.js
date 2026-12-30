import z from "zod"
export const workspaceSchema=z.object({
    body:z.object({
        workspace:z.string().trim().min(3).max(50),
        description:z.string().trim().optional(),
    }),
    params:z.object({}),
    query:z.object({})
})