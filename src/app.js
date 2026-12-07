import express from 'express';
import cors from 'cors';

import authRoutes from './modules/auth/auth.route.js';
import userRoutes from './modules/user/user.route.js';
import postRoutes from './modules/post/post.route.js';
import commentRoutes from './modules/comment/comment.route.js';
import uploadRoutes from './modules/upload/upload.route.js';
import homepageRoutes from './modules/homepage/homepage.route.js';
import aboutRoutes from './modules/about/about.route.js';
import galleryRoutes from './modules/gallery/gallery.route.js';
import ratesRoutes from './modules/rates/rates.route.js';
import depositPolicyRoutes from './modules/depositPolicy/depositPolicy.route.js';
import contractRoutes from './modules/contract/contract.route.js';
import privateDelightsProfileRoutes from './modules/privateDelightsProfile/privateDelightsProfile.route.js';

import notFound from './middlewares/notFound.middleware.js';
import globalErrorHandler from './middlewares/error.middleware.js';

const app = express();

const corsOrigin = process.env.CORS_ORIGIN || '*';
app.use(
  cors({
    origin: corsOrigin === '*' ? '*' : corsOrigin.split(',').map((origin) => origin.trim()),
    credentials: corsOrigin !== '*',
  })
);

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

app.get('/api/v1/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API is healthy',
    data: {
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    },
  });
});

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/posts', postRoutes);
app.use('/api/v1/comments', commentRoutes);
app.use('/api/v1/uploads', uploadRoutes);
app.use('/api/v1/homepage', homepageRoutes);
app.use('/api/v1/about', aboutRoutes);
app.use('/api/v1/gallery', galleryRoutes);
app.use('/api/v1/rates', ratesRoutes);
app.use('/api/v1/deposit-policy', depositPolicyRoutes);
app.use('/api/v1/contract', contractRoutes);
app.use('/api/v1/private-delights-profile', privateDelightsProfileRoutes);

app.use(notFound);
app.use(globalErrorHandler);

export default app;
