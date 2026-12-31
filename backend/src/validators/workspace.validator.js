import z from "zod"
export const workspaceSchema=z.object({
    body:z.object({
        workspace:z.string().trim().min(3).max(50),
        description:z.string().trim().optional(),
    }),
    params:z.object({}),
    query:z.object({})
})

export const getWorkspaceSchema=z.object({
    body:z.object({}),
    params:z.object({}),
    query:z.object({
        workspace:z.string().min(3).max(50).trim()
    })
})

export const updateWorkspaceSchema=z.object({
    body:z.object({
        workspace:z.string().trim().min(3).max(50),
    }),
    params:z.object({
        workspaceId:z.string()
    }),
    query:z.object({})
})

export const deleteWorkspaceSchema=z.object({
    body:z.object({}),
    params:z.object({
        workspaceId:z.string()
    }),
    query:z.object({})
})