import * as categoryService from '../services/category.service.js';
import { HttpError } from '../utils/HttpError.js';

const parseId = (rawId) => {
    const id = Number(rawId);
    if(!Number.isInteger(id) || id <= 0) throw new HttpError(400, 'Invalid ID');
    return id;
};

export const index = async (req, res) => {
    const page = Math.max(1, Number(req.query.page) || 1);
    res.json(await categoryService.listCategories({ q: req.query.q, page }));
};

export const show = async (req, res) => {
    res.json(await categoryService.getCategory(parseId(req.params.id)));
};

export const store = async (req, res) => {
    res.status(201).json(await categoryService.createCategory(req.body));
};

export const update = async (req, res) => {
    res.json(await categoryService.replaceCategory(parseId(req.params.id), req.body));
};