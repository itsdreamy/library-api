import { prisma } from '../lib/prisma.js';
import { HttpError } from '../utils/HttpError.js';

export const listBooks = async ({ q = '', page = 1, size = 20 }) => {
  const where = q ? { title: { contains: q } } : {};
  const [data, total] = await prisma.$transaction([
    prisma.book.findMany({
      where,
      include: { category: true },
      orderBy: { title: 'asc' },
      skip: (page - 1) * size,
      take: size,
    }),
    prisma.book.count({ where }),
  ]);

  return { data, meta: { page, size, total } };
};

export const getBook = async (id) => {
  const book = await prisma.book.findUnique({
    where: { id },
    include: { category: true },
  });
  if (!book) throw new HttpError(404, 'Book not found');
  return book;
};

export const createBook = (data) => prisma.book.create({ data });

export const replaceBook = (id, data) =>
  prisma.book.update({ where: { id }, data });