import { Router } from 'express';
import homepageController from './homepage.controller.js';
import { protect } from '../../middlewares/auth.middleware.js';
import { authorize } from '../../middlewares/role.middleware.js';

const router = Router();

router.get('/published', homepageController.getPublished);
router.get('/', homepageController.getAll);
router.get('/:id', homepageController.getById);

router.post('/', protect, authorize('admin'), homepageController.create);
router.patch('/:id', protect, authorize('admin'), homepageController.update);
router.delete('/:id', protect, authorize('admin'), homepageController.delete);

export default router;
