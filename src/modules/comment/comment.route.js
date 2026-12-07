import { Router } from 'express';
import commentController from './comment.controller.js';
import { protect, optionalAuth } from '../../middlewares/auth.middleware.js';
import { authorize } from '../../middlewares/role.middleware.js';
import { validate } from '../../middlewares/validate.middleware.js';
import {
  createCommentSchema,
  updateCommentSchema,
  commentIdParamSchema,
  postIdCommentParamSchema,
  generateCommentsSchema,
} from './comment.validation.js';

const router = Router();

router.post('/generate', protect, authorize('admin'), validate(generateCommentsSchema), commentController.generateComments);
router.get('/', protect, authorize('admin'), commentController.getAllComments);

router.post('/', optionalAuth, validate(createCommentSchema), commentController.createComment);
router.get('/post/:postId', optionalAuth, validate(postIdCommentParamSchema), commentController.getCommentsByPostId);
router.get('/:id', optionalAuth, validate(commentIdParamSchema), commentController.getCommentById);

router.patch('/:id', protect, validate(updateCommentSchema), commentController.updateComment);
router.delete('/:id', protect, validate(commentIdParamSchema), commentController.deleteComment);

router.patch('/:id/approve', protect, authorize('admin'), validate(commentIdParamSchema), commentController.approveComment);
router.patch('/:id/reject', protect, authorize('admin'), validate(commentIdParamSchema), commentController.rejectComment);

export default router;
