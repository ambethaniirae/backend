import { Router } from 'express';
import galleryController from './gallery.controller.js';
import { protect } from '../../middlewares/auth.middleware.js';
import { authorize } from '../../middlewares/role.middleware.js';
import { validate } from '../../middlewares/validate.middleware.js';
import {
  createGallerySchema,
  updateGallerySchema,
  galleryIdParamSchema,
} from './gallery.validation.js';

const router = Router();

router.get('/', galleryController.getAll);
router.get('/:id', validate(galleryIdParamSchema), galleryController.getById);

router.post('/', protect, authorize('admin'), validate(createGallerySchema), galleryController.create);
router.patch('/:id', protect, authorize('admin'), validate(updateGallerySchema), galleryController.update);
router.delete('/:id', protect, authorize('admin'), validate(galleryIdParamSchema), galleryController.delete);

export default router;
