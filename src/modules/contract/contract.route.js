import { Router } from 'express';
import contractController from './contract.controller.js';
import { protect } from '../../middlewares/auth.middleware.js';
import { authorize } from '../../middlewares/role.middleware.js';
import { validate } from '../../middlewares/validate.middleware.js';
import {
  createContractSchema,
  updateContractSchema,
  contractIdParamSchema,
} from './contract.validation.js';

const router = Router();

router.get('/', contractController.getAll);
router.get('/:id', validate(contractIdParamSchema), contractController.getById);

router.post('/', protect, authorize('admin'), validate(createContractSchema), contractController.create);
router.patch('/:id', protect, authorize('admin'), validate(updateContractSchema), contractController.update);
router.delete('/:id', protect, authorize('admin'), validate(contractIdParamSchema), contractController.delete);

export default router;
