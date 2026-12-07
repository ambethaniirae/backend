import Post from './post.model.js';
import Comment from '../comment/comment.model.js';
import AppError from '../../utils/AppError.js';
import { validateObjectId } from '../../utils/validateObjectId.js';

const slugify = (text) =>
  text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

class PostService {
  async generateUniqueSlug(baseText, excludePostId = null) {
    const baseSlug = slugify(baseText) || 'post';
    let slug = baseSlug;
    let counter = 1;

    while (true) {
      const query = { slug };
      if (excludePostId) {
        query._id = { $ne: excludePostId };
      }

      const existing = await Post.findOne(query).select('_id');
      if (!existing) {
        return slug;
      }

      slug = `${baseSlug}-${counter}`;
      counter += 1;
    }
  }

  ensureCanManage(post, user) {
    if (!user) {
      throw new AppError('Authentication required', 401);
    }

    const isOwner = post.user.toString() === user._id.toString();
    const isAdmin = user.role === 'admin';

    if (!isAdmin && !isOwner) {
      throw new AppError('You are not authorized to modify this post', 403);
    }
  }

  ensureCanView(post, user) {
    if (post.status === 'published') {
      return;
    }

    if (!user) {
      throw new AppError('Post not found', 404);
    }

    const ownerId = post.user?._id ? post.user._id.toString() : post.user.toString();
    const isOwner = ownerId === user._id.toString();
    const isAdmin = user.role === 'admin';

    if (!isAdmin && !isOwner) {
      throw new AppError('Post not found', 404);
    }
  }

  async createPost(payload, user) {
    const slug = payload.slug
      ? slugify(payload.slug)
      : await this.generateUniqueSlug(payload.title);

    const existingSlug = await Post.findOne({ slug }).select('_id');
    if (existingSlug) {
      throw new AppError('A post with this slug already exists', 409);
    }

    const post = await Post.create({
      ...payload,
      slug,
      user: user._id,
    });

    return post;
  }

  async getAllPosts(query = {}, user = null) {
    const page = Math.max(parseInt(query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(query.limit, 10) || 12, 1), 100);
    const skip = (page - 1) * limit;

    const filter = {};
    const isAdmin = user && user.role === 'admin';

    if (isAdmin && query.status && ['draft', 'published', 'archived'].includes(query.status)) {
      filter.status = query.status;
    } else if (!isAdmin) {
      filter.status = 'published';
    }

    if (query.category) {
      filter.category = query.category.trim();
    }

    if (query.location) {
      const locationRegex = new RegExp(query.location.trim(), 'i');
      filter.$or = [
        { 'profile.location': locationRegex },
        { 'profile.city': locationRegex },
        { 'profile.state': locationRegex },
        { 'profile.country': locationRegex },
      ];
    }

    if (query.search) {
      const searchRegex = new RegExp(query.search.trim(), 'i');
      const searchCondition = [
        { title: searchRegex },
        { description: searchRegex },
        { 'profile.displayName': searchRegex },
        { 'profile.location': searchRegex },
        { category: searchRegex },
      ];

      if (filter.$or) {
        filter.$and = [{ $or: filter.$or }, { $or: searchCondition }];
        delete filter.$or;
      } else {
        filter.$or = searchCondition;
      }
    }

    const allowedSortFields = ['createdAt', 'updatedAt', 'title', 'averageRating', 'reviewCount'];
    const sortBy = allowedSortFields.includes(query.sortBy) ? query.sortBy : 'createdAt';
    const sortOrder = query.sortOrder === 'asc' ? 1 : -1;

    const [posts, total] = await Promise.all([
      Post.find(filter)
        .select(
          'title slug description category status mainImage profile.displayName profile.location profile.city averageRating reviewCount user createdAt updatedAt'
        )
        .populate('user', 'name email role')
        .sort({ [sortBy]: sortOrder })
        .skip(skip)
        .limit(limit),
      Post.countDocuments(filter),
    ]);

    return {
      posts,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async buildSinglePostDetail(post, user = null) {
    this.ensureCanView(post, user);

    if (Array.isArray(post.gallery)) {
      post.gallery.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    }
    if (Array.isArray(post.attributes)) {
      post.attributes.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    }
    if (Array.isArray(post.customSections)) {
      post.customSections.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    }

    const [approvedComments, previousPost, nextPost] = await Promise.all([
      Comment.find({ post: post._id, isApproved: true })
        .populate('user', 'name')
        .sort({ createdAt: -1 }),
      Post.findOne({
        status: 'published',
        createdAt: { $lt: post.createdAt },
      })
        .sort({ createdAt: -1 })
        .select('title slug mainImage'),
      Post.findOne({
        status: 'published',
        createdAt: { $gt: post.createdAt },
      })
        .sort({ createdAt: 1 })
        .select('title slug mainImage'),
    ]);

    return {
      post,
      comments: approvedComments,
      ratingSummary: {
        averageRating: post.averageRating,
        reviewCount: post.reviewCount,
      },
      navigation: {
        previous: previousPost || null,
        next: nextPost || null,
      },
    };
  }

  async getPostById(postId, user = null) {
    validateObjectId(postId, 'post ID');
    const post = await Post.findById(postId).populate('user', 'name email role');
    if (!post) {
      throw new AppError('Post not found', 404);
    }

    return this.buildSinglePostDetail(post, user);
  }

  async getPostBySlug(slug, user = null) {
    const post = await Post.findOne({ slug: slug.toLowerCase().trim() }).populate(
      'user',
      'name email role'
    );
    if (!post) {
      throw new AppError('Post not found', 404);
    }

    return this.buildSinglePostDetail(post, user);
  }

  async updatePost(postId, payload, user) {
    validateObjectId(postId, 'post ID');
    const post = await Post.findById(postId);
    if (!post) {
      throw new AppError('Post not found', 404);
    }

    this.ensureCanManage(post, user);

    if (payload.slug && slugify(payload.slug) !== post.slug) {
      const normalizedSlug = slugify(payload.slug);
      const existing = await Post.findOne({ slug: normalizedSlug, _id: { $ne: postId } }).select(
        '_id'
      );
      if (existing) {
        throw new AppError('A post with this slug already exists', 409);
      }
      payload.slug = normalizedSlug;
    }

    delete payload.user;
    delete payload.averageRating;
    delete payload.reviewCount;

    const updatedPost = await Post.findByIdAndUpdate(postId, payload, {
      new: true,
      runValidators: true,
    }).populate('user', 'name email role');

    return updatedPost;
  }

  async updatePostStatus(postId, status, user) {
    validateObjectId(postId, 'post ID');
    const post = await Post.findById(postId);
    if (!post) {
      throw new AppError('Post not found', 404);
    }

    this.ensureCanManage(post, user);

    post.status = status;
    await post.save();
    return post;
  }

  async deletePost(postId, user) {
    validateObjectId(postId, 'post ID');
    const post = await Post.findById(postId);
    if (!post) {
      throw new AppError('Post not found', 404);
    }

    this.ensureCanManage(post, user);

    await Promise.all([
      Post.findByIdAndDelete(postId),
      Comment.deleteMany({ post: postId }),
    ]);

    return post;
  }
}

export default new PostService();
