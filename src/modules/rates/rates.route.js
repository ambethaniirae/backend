import { Router } from 'express';
import ratesController from './rates.controller.js';
import { protect } from '../../middlewares/auth.middleware.js';
import { authorize } from '../../middlewares/role.middleware.js';
import { validate } from '../../middlewares/validate.middleware.js';
import { createRatesSchema, updateRatesSchema, ratesIdParamSchema } from './rates.validation.js';

const router = Router();

router.get('/', ratesController.getAll);
router.get('/:id', validate(ratesIdParamSchema), ratesController.getById);

router.post('/', protect, authorize('admin'), validate(createRatesSchema), ratesController.create);
router.patch('/:id', protect, authorize('admin'), validate(updateRatesSchema), ratesController.update);
router.delete('/:id', protect, authorize('admin'), validate(ratesIdParamSchema), ratesController.delete);

export default router;
