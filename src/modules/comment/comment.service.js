import mongoose from 'mongoose';
import Comment from './comment.model.js';
import Post from '../post/post.model.js';
import AppError from '../../utils/AppError.js';
import { validateObjectId } from '../../utils/validateObjectId.js';

class CommentService {
  async recalculatePostRating(postId) {
    const objectId = new mongoose.Types.ObjectId(postId);

    const [stats] = await Comment.aggregate([
      {
        $match: {
          post: objectId,
          isApproved: true,
        },
      },
      {
        $group: {
          _id: '$post',
          averageRating: { $avg: '$rating' },
          reviewCount: { $sum: 1 },
        },
      },
    ]);

    const averageRating = stats ? Number(stats.averageRating.toFixed(2)) : 0;
    const reviewCount = stats ? stats.reviewCount : 0;

    await Post.findByIdAndUpdate(postId, {
      averageRating,
      reviewCount,
    });

    return { averageRating, reviewCount };
  }

  async createComment(payload, user = null) {
    validateObjectId(payload.post, 'post ID');

    const post = await Post.findById(payload.post).select('_id status');
    if (!post) {
      throw new AppError('Post not found', 404);
    }

    if (post.status !== 'published' && (!user || user.role !== 'admin')) {
      throw new AppError('Cannot comment on an unpublished post', 400);
    }

    const comment = await Comment.create({
      post: payload.post,
      user: user ? user._id : null,
      reviewerName: payload.reviewerName,
      comment: payload.comment,
      rating: payload.rating,
      isGenerated: false,
      isApproved: false,
    });

    return comment;
  }

  async getAllCommentsAdmin(query = {}) {
    const page = Math.max(parseInt(query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(query.limit, 10) || 20, 1), 100);
    const skip = (page - 1) * limit;

    const filter = {};
    if (query.postId) {
      validateObjectId(query.postId, 'post ID');
      filter.post = query.postId;
    }
    if (query.isApproved !== undefined && query.isApproved !== '') {
      filter.isApproved = query.isApproved === 'true' || query.isApproved === true;
    }
    if (query.isGenerated !== undefined && query.isGenerated !== '') {
      filter.isGenerated = query.isGenerated === 'true' || query.isGenerated === true;
    }
    if (query.rating) {
      const parsedRating = Number(query.rating);
      if (!Number.isNaN(parsedRating)) {
        filter.rating = parsedRating;
      }
    }

    const allowedSortFields = ['createdAt', 'updatedAt', 'rating'];
    const sortBy = allowedSortFields.includes(query.sortBy) ? query.sortBy : 'createdAt';
    const sortOrder = query.sortOrder === 'asc' ? 1 : -1;

    const [comments, total] = await Promise.all([
      Comment.find(filter)
        .populate('post', 'title slug')
        .populate('user', 'name email')
        .sort({ [sortBy]: sortOrder })
        .skip(skip)
        .limit(limit),
      Comment.countDocuments(filter),
    ]);

    return {
      comments,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getCommentsByPostId(postId, query = {}, user = null) {
    validateObjectId(postId, 'post ID');

    const post = await Post.findById(postId).select('_id averageRating reviewCount');
    if (!post) {
      throw new AppError('Post not found', 404);
    }

    const page = Math.max(parseInt(query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(query.limit, 10) || 20, 1), 100);
    const skip = (page - 1) * limit;

    const isAdmin = user && user.role === 'admin';
    const includeUnapproved = isAdmin && (query.includeUnapproved === 'true' || query.includeUnapproved === true);

    const filter = { post: postId };
    if (!includeUnapproved) {
      filter.isApproved = true;
    }
    if (isAdmin && query.isGenerated !== undefined && query.isGenerated !== '') {
      filter.isGenerated = query.isGenerated === 'true' || query.isGenerated === true;
    }

    const allowedSortFields = ['createdAt', 'rating'];
    const sortBy = allowedSortFields.includes(query.sortBy) ? query.sortBy : 'createdAt';
    const sortOrder = query.sortOrder === 'asc' ? 1 : -1;

    const [comments, total] = await Promise.all([
      Comment.find(filter)
        .populate('user', 'name')
        .sort({ [sortBy]: sortOrder })
        .skip(skip)
        .limit(limit),
      Comment.countDocuments(filter),
    ]);

    return {
      comments,
      ratingSummary: {
        averageRating: post.averageRating,
        reviewCount: post.reviewCount,
      },
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getCommentById(commentId, user = null) {
    validateObjectId(commentId, 'comment ID');

    const comment = await Comment.findById(commentId)
      .populate('post', 'title slug')
      .populate('user', 'name email');

    if (!comment) {
      throw new AppError('Comment not found', 404);
    }

    const isAdmin = user && user.role === 'admin';
    if (!comment.isApproved && !isAdmin) {
      throw new AppError('Comment not found', 404);
    }

    return comment;
  }

  async updateComment(commentId, payload, user) {
    validateObjectId(commentId, 'comment ID');

    const comment = await Comment.findById(commentId);
    if (!comment) {
      throw new AppError('Comment not found', 404);
    }

    const isAdmin = user.role === 'admin';
    const isOwner = comment.user && comment.user.toString() === user._id.toString();

    if (!isAdmin && !isOwner) {
      throw new AppError('You are not authorized to update this comment', 403);
    }

    const allowedFields = ['reviewerName', 'comment', 'rating'];
    for (const field of allowedFields) {
      if (payload[field] !== undefined) {
        comment[field] = payload[field];
      }
    }

    await comment.save();

    if (comment.isApproved) {
      await this.recalculatePostRating(comment.post);
    }

    return comment;
  }

  async setApprovalStatus(commentId, isApproved) {
    validateObjectId(commentId, 'comment ID');

    const comment = await Comment.findByIdAndUpdate(
      commentId,
      { isApproved },
      { new: true, runValidators: true }
    );

    if (!comment) {
      throw new AppError('Comment not found', 404);
    }

    const ratingSummary = await this.recalculatePostRating(comment.post);

    return {
      comment,
      ratingSummary,
    };
  }

  async deleteComment(commentId, user) {
    validateObjectId(commentId, 'comment ID');

    const comment = await Comment.findById(commentId);
    if (!comment) {
      throw new AppError('Comment not found', 404);
    }

    const isAdmin = user.role === 'admin';
    const isOwner = comment.user && comment.user.toString() === user._id.toString();

    if (!isAdmin && !isOwner) {
      throw new AppError('You are not authorized to delete this comment', 403);
    }

    await Comment.findByIdAndDelete(commentId);

    if (comment.isApproved) {
      await this.recalculatePostRating(comment.post);
    }

    return comment;
  }
}

export default new CommentService();
