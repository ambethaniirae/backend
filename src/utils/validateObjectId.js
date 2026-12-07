import mongoose from 'mongoose';
import AppError from './AppError.js';

export const validateObjectId = (id, label = 'Resource ID') => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError(`Invalid ${label}`, 400);
  }
};
