import { Router } from 'express';
import aboutController from './about.controller.js';
import { protect } from '../../middlewares/auth.middleware.js';
import { authorize } from '../../middlewares/role.middleware.js';
import { validate } from '../../middlewares/validate.middleware.js';
import { createAboutSchema, updateAboutSchema, aboutIdParamSchema } from './about.validation.js';

const router = Router();

router.get('/', aboutController.getAll);
router.get('/:id', validate(aboutIdParamSchema), aboutController.getById);

router.post('/', protect, authorize('admin'), validate(createAboutSchema), aboutController.create);
router.patch('/:id', protect, authorize('admin'), validate(updateAboutSchema), aboutController.update);
router.delete('/:id', protect, authorize('admin'), validate(aboutIdParamSchema), aboutController.delete);

export default router;
