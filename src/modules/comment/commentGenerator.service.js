import Post from '../post/post.model.js';
import Comment from './comment.model.js';
import AppError from '../../utils/AppError.js';
import { validateObjectId } from '../../utils/validateObjectId.js';

const DEFAULT_TEMPLATES = {
  reviewerPrefixes: [
    'Demo Reviewer',
    'Sample Previewer',
    'Placeholder Entry',
    'Test Reviewer',
    'Preview Account',
  ],
  openers: [
    '[Sample Preview] Clean layout and clearly structured profile details.',
    '[Demo Entry] All key sections including schedule and gallery loaded smoothly.',
    '[Sample Preview] Profile information and contact tabs are easy to navigate.',
    '[Demo Entry] Well-organized listing details with clear screening guidelines.',
    '[Sample Preview] Responsive gallery presentation and readable profile attributes.',
    '[Demo Entry] Straightforward navigation across about, schedule, and review tabs.',
  ],
  middles: [
    'Dynamic fields rendered consistently with zero missing placeholders.',
    'Section headings and metadata display cleanly across the profile view.',
    'Rates, availability, and preferences are presented in a clear format.',
    'Image captions and attribute lists appear in the expected order.',
    'Screening instructions and policy notes are easy to locate.',
    'Rating summary and review list integration works as expected.',
  ],
  closings: [
    'Generated for admin preview and layout testing only.',
    'Pending administrator review before any visibility changes.',
    'Created as placeholder review data for dashboard verification.',
    'Sample record intended for UI and pagination testing.',
    'Demo review item awaiting moderation action.',
  ],
  ratings: [4, 4, 5, 5, 3, 5],
};

class CommentGeneratorService {
  constructor(templates = DEFAULT_TEMPLATES) {
    this.templates = templates;
  }

  pickRandom(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  buildCandidateComment(index) {
    const prefix = this.pickRandom(this.templates.reviewerPrefixes);
    const opener = this.pickRandom(this.templates.openers);
    const middle = this.pickRandom(this.templates.middles);
    const closing = this.pickRandom(this.templates.closings);
    const rating = this.pickRandom(this.templates.ratings);

    return {
      reviewerName: `${prefix} #${index}`,
      comment: `${opener} ${middle} ${closing}`,
      rating,
    };
  }

  /**
   * Independent sample comment generator.
   * Designed so an external AI provider can replace buildCandidateComment later
   * without changing the controller, route, or persistence flow.
   */
  async generateForPost({ postId, limit }) {
    validateObjectId(postId, 'post ID');

    const post = await Post.findById(postId).select('_id title');
    if (!post) {
      throw new AppError('Post not found', 404);
    }

    const existingComments = await Comment.find({ post: postId }).select('comment');
    const existingSet = new Set(existingComments.map((item) => item.comment.trim().toLowerCase()));
    const existingCount = existingComments.length;

    const docsToInsert = [];
    let skippedDuplicates = 0;
    const maxAttempts = limit * 10;
    let attempts = 0;

    while (docsToInsert.length < limit && attempts < maxAttempts) {
      attempts += 1;
      const candidate = this.buildCandidateComment(existingCount + docsToInsert.length + 1);
      const normalizedKey = candidate.comment.trim().toLowerCase();

      if (existingSet.has(normalizedKey)) {
        skippedDuplicates += 1;
        continue;
      }

      existingSet.add(normalizedKey);
      docsToInsert.push({
        post: post._id,
        user: null,
        reviewerName: candidate.reviewerName,
        comment: candidate.comment,
        rating: candidate.rating,
        isGenerated: true,
        isApproved: false,
      });
    }

    const createdComments = docsToInsert.length > 0 ? await Comment.insertMany(docsToInsert) : [];

    return {
      postId: post._id,
      postTitle: post.title,
      requested: limit,
      generated: createdComments.length,
      skippedDuplicates,
      isApproved: false,
      isGenerated: true,
      comments: createdComments,
    };
  }
}

export default new CommentGeneratorService();
