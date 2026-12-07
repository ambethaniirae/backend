import { Router } from 'express';
import depositPolicyController from './depositPolicy.controller.js';
import { protect } from '../../middlewares/auth.middleware.js';
import { authorize } from '../../middlewares/role.middleware.js';
import { validate } from '../../middlewares/validate.middleware.js';
import {
  createDepositPolicySchema,
  updateDepositPolicySchema,
  depositPolicyIdParamSchema,
} from './depositPolicy.validation.js';

const router = Router();

router.get('/', depositPolicyController.getAll);
router.get('/:id', validate(depositPolicyIdParamSchema), depositPolicyController.getById);

router.post('/', protect, authorize('admin'), validate(createDepositPolicySchema), depositPolicyController.create);
router.patch('/:id', protect, authorize('admin'), validate(updateDepositPolicySchema), depositPolicyController.update);
router.delete('/:id', protect, authorize('admin'), validate(depositPolicyIdParamSchema), depositPolicyController.delete);

export default router;
