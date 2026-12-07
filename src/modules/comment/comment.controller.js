import commentService from './comment.service.js';
import commentGeneratorService from './commentGenerator.service.js';
import catchAsync from '../../utils/catchAsync.js';
import sendResponse from '../../utils/sendResponse.js';

class CommentController {
  createComment = catchAsync(async (req, res) => {
    const comment = await commentService.createComment(req.body, req.user);
    return sendResponse(res, {
      statusCode: 201,
      message: 'Comment submitted successfully and is pending approval',
      data: comment,
    });
  });

  getAllComments = catchAsync(async (req, res) => {
    const { comments, meta } = await commentService.getAllCommentsAdmin(req.query);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Comments retrieved successfully',
      data: comments,
      meta,
    });
  });

  getCommentsByPostId = catchAsync(async (req, res) => {
    const { comments, ratingSummary, meta } = await commentService.getCommentsByPostId(
      req.params.postId,
      req.query,
      req.user
    );
    return sendResponse(res, {
      statusCode: 200,
      message: 'Post comments retrieved successfully',
      data: {
        comments,
        ratingSummary,
      },
      meta,
    });
  });

  getCommentById = catchAsync(async (req, res) => {
    const comment = await commentService.getCommentById(req.params.id, req.user);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Comment retrieved successfully',
      data: comment,
    });
  });

  updateComment = catchAsync(async (req, res) => {
    const comment = await commentService.updateComment(req.params.id, req.body, req.user);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Comment updated successfully',
      data: comment,
    });
  });

  approveComment = catchAsync(async (req, res) => {
    const result = await commentService.setApprovalStatus(req.params.id, true);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Comment approved successfully',
      data: result,
    });
  });

  rejectComment = catchAsync(async (req, res) => {
    const result = await commentService.setApprovalStatus(req.params.id, false);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Comment rejected successfully',
      data: result,
    });
  });

  deleteComment = catchAsync(async (req, res) => {
    await commentService.deleteComment(req.params.id, req.user);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Comment deleted successfully',
      data: null,
    });
  });

  generateComments = catchAsync(async (req, res) => {
    const summary = await commentGeneratorService.generateForPost(req.body);
    return sendResponse(res, {
      statusCode: 201,
      message: 'Sample comments generated successfully (unpublished until reviewed)',
      data: summary,
    });
  });
}

export default new CommentController();
