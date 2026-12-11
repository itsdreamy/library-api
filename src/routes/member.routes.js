import { Router } from 'express';
import * as members from '../controllers/member.controller.js';
import { validate } from '../middleware/validate.js';
import { createMemberSchema, putMemberSchema } from '../validators/member.schema.js';

const router = Router();

router.get('/', members.index);
router.get('/:id', members.show);
router.post('/', validate(createMemberSchema), members.store);
router.put('/:id', validate(putMemberSchema), members.update);

export default router;