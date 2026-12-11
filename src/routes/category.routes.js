import { Router } from 'express';
import * as categories from '../controllers/category.controller.js';
import { validate } from '../middleware/validate.js';
import { createCategorySchema, putCategorySchema } from '../validators/category.schema.js'

const router = Router();

router.get('/', categories.index);
router.get('/:id', categories.show);
router.post('/', validate(createCategorySchema), categories.store);
router.put('/:id', validate(putCategorySchema), categories.update);

export default router;