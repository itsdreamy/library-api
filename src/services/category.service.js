import { prisma } from "../lib/prisma.js";
import { HttpError } from "../utils/HttpError.js";

export const listCategories = async ({ q = '', page = 1, size = 20}) => {
    const where = q ? {name: {contains: q}} : {};
    const [data, total] = await prisma.$transaction([
        prisma.category.findMany({
            where,
            orderBy: { id: 'asc' },
            skip: (page - 1) * size,
            take: size,
        }),
        prisma.category.count({ where }),
    ]);
    return {data, meta: {page, size, total}};
};

export const getCategory = async (id) => {
    const category = await prisma.category.findUnique({ where: { id } });
    if (!category) throw new HttpError(404, 'Category not found');
    return category;
};

export const createCategory = (data) => prisma.category.create({ data });

export const replaceCategory = (id, data) => prisma.category.update({ where: { id }, data });