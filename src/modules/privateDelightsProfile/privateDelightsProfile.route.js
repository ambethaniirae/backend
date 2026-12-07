import { Router } from 'express';
import privateDelightsProfileController from './privateDelightsProfile.controller.js';
import { protect } from '../../middlewares/auth.middleware.js';
import { authorize } from '../../middlewares/role.middleware.js';
import { validate } from '../../middlewares/validate.middleware.js';
import {
  createPrivateDelightsProfileSchema,
  updatePrivateDelightsProfileSchema,
  privateDelightsProfileIdParamSchema,
} from './privateDelightsProfile.validation.js';

const router = Router();

router.get('/', privateDelightsProfileController.getAll);
router.get('/:id', validate(privateDelightsProfileIdParamSchema), privateDelightsProfileController.getById);

router.post(
  '/',
  protect,
  authorize('admin'),
  validate(createPrivateDelightsProfileSchema),
  privateDelightsProfileController.create
);
router.patch(
  '/:id',
  protect,
  authorize('admin'),
  validate(updatePrivateDelightsProfileSchema),
  privateDelightsProfileController.update
);
router.delete(
  '/:id',
  protect,
  authorize('admin'),
  validate(privateDelightsProfileIdParamSchema),
  privateDelightsProfileController.delete
);

export default router;
