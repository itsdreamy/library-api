import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/app.js';
import { prisma } from '../src/lib/prisma.js';

let server;
let baseUrl;
const createdCategoryIds = [];
const createdBookIds = [];
const createdMemberIds = [];

const req = async (method, path, body) => {
    const opts = {
        method,
        headers: { 'Content-Type': 'application/json' },
    };
    if (body !== undefined) {
        opts.body = typeof body === 'string' ? body : JSON.stringify(body);
    }
    const res = await fetch(`${baseUrl}${path}`, opts);
    const data = await res.json();
    return { status: res.status, data };
};

before(async () => {
    server = app.listen(0);
    baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
    if (createdBookIds.length) {
        await prisma.book.deleteMany({ where: { id: { in: createdBookIds } } });
    }
    if (createdCategoryIds.length) {
        await prisma.category.deleteMany({ where: { id: { in: createdCategoryIds } } });
    }
    if (createdMemberIds.length) {
        await prisma.member.deleteMany({ where: { id: { in: createdMemberIds } } });
    }
    await prisma.$disconnect();
    server.close();
});

test('Categories CRUD and pagination', async () => {
    const suffix = Date.now();
    const createRes = await req('POST', '/api/categories', { name: `Cat-${suffix}` });
    assert.equal(createRes.status, 201);
    assert.equal(createRes.data.name, `Cat-${suffix}`);
    createdCategoryIds.push(createRes.data.id);

    const showRes = await req('GET', `/api/categories/${createRes.data.id}`);
    assert.equal(showRes.status, 200);
    assert.equal(showRes.data.id, createRes.data.id);

    const updateRes = await req('PUT', `/api/categories/${createRes.data.id}`, { name: `CatUpd-${suffix}` });
    assert.equal(updateRes.status, 200);
    assert.equal(updateRes.data.name, `CatUpd-${suffix}`);

    const pageRes = await req('GET', '/api/categories?page=2');
    assert.equal(pageRes.status, 200);
    assert.equal(pageRes.data.meta.page, 2);

    const badPageRes = await req('GET', '/api/categories?page=abc');
    assert.equal(badPageRes.status, 200);
    assert.equal(badPageRes.data.meta.page, 1);

    const notFoundRes = await req('GET', '/api/categories/999999');
    assert.equal(notFoundRes.status, 404);
});

test('Books CRUD and pagination', async () => {
    const suffix = Date.now();
    const catRes = await req('POST', '/api/categories', { name: `BookCat-${suffix}` });
    assert.equal(catRes.status, 201);
    createdCategoryIds.push(catRes.data.id);

    const createRes = await req('POST', '/api/books', {
        isbn: `978${String(suffix).slice(-10)}`,
        title: `Title-${suffix}`,
        author: 'Author',
        stock: 3,
        categoryId: catRes.data.id,
    });
    assert.equal(createRes.status, 201);
    createdBookIds.push(createRes.data.id);

    const updateRes = await req('PUT', `/api/books/${createRes.data.id}`, {
        isbn: createRes.data.isbn,
        title: `TitleUpd-${suffix}`,
        author: 'Author Two',
        stock: 5,
        categoryId: catRes.data.id,
    });
    assert.equal(updateRes.status, 200);
    assert.equal(updateRes.data.title, `TitleUpd-${suffix}`);
    assert.equal(updateRes.data.stock, 5);

    const badPageRes = await req('GET', '/api/books?page=abc');
    assert.equal(badPageRes.status, 200);
    assert.equal(badPageRes.data.meta.page, 1);
});

test('Members CRUD', async () => {
    const suffix = Date.now();
    const createRes = await req('POST', '/api/members', {
        name: `Member-${suffix}`,
        email: `member-${suffix}@example.com`,
        phone: '081234567890',
    });
    assert.equal(createRes.status, 201);
    createdMemberIds.push(createRes.data.id);

    const showRes = await req('GET', `/api/members/${createRes.data.id}`);
    assert.equal(showRes.status, 200);
    assert.equal(showRes.data.email, `member-${suffix}@example.com`);

    const updateRes = await req('PUT', `/api/members/${createRes.data.id}`, {
        name: `MemberUpd-${suffix}`,
        email: `member-${suffix}@example.com`,
    });
    assert.equal(updateRes.status, 200);
    assert.equal(updateRes.data.name, `MemberUpd-${suffix}`);
});
