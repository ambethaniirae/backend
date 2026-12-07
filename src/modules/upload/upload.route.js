import { Router } from 'express';
import uploadController from './upload.controller.js';
import { protect } from '../../middlewares/auth.middleware.js';
import { authorize } from '../../middlewares/role.middleware.js';
import { uploadImage } from '../../middlewares/upload.middleware.js';

const router = Router();

router.use(protect, authorize('admin'));

router.post('/single', uploadImage.single('image'), uploadController.uploadSingle);
router.post('/multiple', uploadImage.array('images', 20), uploadController.uploadMultiple);
router.delete('/', uploadController.deleteFile);
router.delete('/:filename', uploadController.deleteFile);

export default router;
