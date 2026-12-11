import * as bookService from '../services/book.service.js';
import { HttpError } from '../utils/HttpError.js';

const parseId = (rawId) => {
    const id = Number(rawId);
    if (!Number.isInteger(id) || id <= 0) throw new HttpError(400, 'Invalid Id');
    return id;
};

export const index = async (req, res) => {
    const page = Math.max(1, Number(req.query.page) || 1);
    res.json(await bookService.listBooks({ q: req.query.q, page }));
};

export const show = async (req, res) => {
    res.json(await bookService.getBook(parseId(req.params.id)));
};

export const store = async (req, res) => {
    res.status(201).json(await bookService.createBook(req.body));
};

export const update = async (req, res) => {
    res.json(await bookService.replaceBook(parseId(req.params.id), req.body));
};