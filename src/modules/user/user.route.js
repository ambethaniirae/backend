import { Router } from 'express';
import userController from './user.controller.js';
import { protect } from '../../middlewares/auth.middleware.js';
import { authorize } from '../../middlewares/role.middleware.js';
import { validate } from '../../middlewares/validate.middleware.js';
import { createUserSchema, updateUserSchema, userIdParamSchema } from './user.validation.js';

const router = Router();

router.use(protect, authorize('admin'));

router.post('/', validate(createUserSchema), userController.createUser);
router.get('/', userController.getAllUsers);
router.get('/:id', validate(userIdParamSchema), userController.getUserById);
router.patch('/:id', validate(updateUserSchema), userController.updateUser);
router.patch('/:id/block', validate(userIdParamSchema), userController.blockUser);
router.patch('/:id/unblock', validate(userIdParamSchema), userController.unblockUser);
router.delete('/:id', validate(userIdParamSchema), userController.deleteUser);

export default router;
