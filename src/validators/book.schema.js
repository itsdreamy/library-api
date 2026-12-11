import { z } from "zod";

export const createBookSchema = z.object({
    isbn: z.string().trim().min(10).max(20),
    title: z.string().trim().min(1).max(200),
    author: z.string().trim().min(1).max(120),
    stock: z.number().int().min(0).default(0),
    categoryId: z.number().int().positive(),
});

export const putBookSchema = createBookSchema;