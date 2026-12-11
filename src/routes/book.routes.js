import { Router } from 'express';
import * as books from '../controllers/book.controller.js';
import { validate } from '../middleware/validate.js';
import { createBookSchema, putBookSchema } from '../validators/book.schema.js';

const router = Router();

router.get('/', books.index);
router.get('/:id', books.show);
router.post('/', validate(createBookSchema), books.store);
router.put('/:id', validate(putBookSchema), books.update);

export default router;