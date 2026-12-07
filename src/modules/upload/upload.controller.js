import uploadService from './upload.service.js';
import AppError from '../../utils/AppError.js';
import catchAsync from '../../utils/catchAsync.js';
import sendResponse from '../../utils/sendResponse.js';

class UploadController {
  uploadSingle = catchAsync(async (req, res) => {
    if (!req.file) {
      throw new AppError('No image file uploaded', 400);
    }
    const result = await uploadService.uploadSingle(req.file);
    return sendResponse(res, {
      statusCode: 201,
      message: 'Image uploaded to Cloudinary successfully',
      data: result,
    });
  });

  uploadMultiple = catchAsync(async (req, res) => {
    if (!req.files || req.files.length === 0) {
      throw new AppError('No image files uploaded', 400);
    }
    const results = await uploadService.uploadMultiple(req.files);
    return sendResponse(res, {
      statusCode: 201,
      message: `${results.length} image(s) uploaded to Cloudinary successfully`,
      data: results,
    });
  });

  deleteFile = catchAsync(async (req, res) => {
    const publicId = req.params.filename || req.query.publicId || req.body?.publicId;
    const result = await uploadService.deleteFile(publicId);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Image deleted from Cloudinary',
      data: result,
    });
  });
}

export default new UploadController();
