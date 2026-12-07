import { Router } from 'express';
import postController from './post.controller.js';
import { protect, optionalAuth } from '../../middlewares/auth.middleware.js';
import { validate } from '../../middlewares/validate.middleware.js';
import {
  createPostSchema,
  updatePostSchema,
  postIdParamSchema,
  postSlugParamSchema,
} from './post.validation.js';

const router = Router();

router.get('/', optionalAuth, postController.getAllPosts);
router.get('/slug/:slug', optionalAuth, validate(postSlugParamSchema), postController.getPostBySlug);
router.get('/:id', optionalAuth, validate(postIdParamSchema), postController.getPostById);

router.post('/', protect, validate(createPostSchema), postController.createPost);
router.patch('/:id', protect, validate(updatePostSchema), postController.updatePost);
router.patch('/:id/publish', protect, validate(postIdParamSchema), postController.publishPost);
router.patch('/:id/archive', protect, validate(postIdParamSchema), postController.archivePost);
router.delete('/:id', protect, validate(postIdParamSchema), postController.deletePost);

export default router;
