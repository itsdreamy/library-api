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

export const getMember = async (id) => {
    const member = await prisma.member.findUnique({ where: { id } });
    if (!member) throw new HttpError(404, 'Member not found');
    return member;
};

export const createMember = (data) => prisma.member.create({ data });

export const replaceMember = (id, data) => prisma.member.update({ where: { id }, data });