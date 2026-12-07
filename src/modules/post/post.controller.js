import postService from './post.service.js';
import catchAsync from '../../utils/catchAsync.js';
import sendResponse from '../../utils/sendResponse.js';

class PostController {
  createPost = catchAsync(async (req, res) => {
    const post = await postService.createPost(req.body, req.user);
    return sendResponse(res, {
      statusCode: 201,
      message: 'Post created successfully',
      data: post,
    });
  });

  getAllPosts = catchAsync(async (req, res) => {
    const { posts, meta } = await postService.getAllPosts(req.query, req.user);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Posts retrieved successfully',
      data: posts,
      meta,
    });
  });

  getPostById = catchAsync(async (req, res) => {
    const detail = await postService.getPostById(req.params.id, req.user);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Post retrieved successfully',
      data: detail,
    });
  });

  getPostBySlug = catchAsync(async (req, res) => {
    const detail = await postService.getPostBySlug(req.params.slug, req.user);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Post retrieved successfully',
      data: detail,
    });
  });

  updatePost = catchAsync(async (req, res) => {
    const post = await postService.updatePost(req.params.id, req.body, req.user);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Post updated successfully',
      data: post,
    });
  });

  publishPost = catchAsync(async (req, res) => {
    const post = await postService.updatePostStatus(req.params.id, 'published', req.user);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Post published successfully',
      data: post,
    });
  });

  archivePost = catchAsync(async (req, res) => {
    const post = await postService.updatePostStatus(req.params.id, 'archived', req.user);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Post archived successfully',
      data: post,
    });
  });

  deletePost = catchAsync(async (req, res) => {
    await postService.deletePost(req.params.id, req.user);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Post deleted successfully',
      data: null,
    });
  });
}

export default new PostController();
