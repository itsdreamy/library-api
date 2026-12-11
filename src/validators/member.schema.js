import { z } from "zod";

export const createMemberSchema = z.object({
    name: z.string().trim().min(1).max(120),
    email: z.string().trim().email(),
    phone: z.string().trim().min(10).max(15).optional(),
});

export const putMemberSchema = createMemberSchema;
