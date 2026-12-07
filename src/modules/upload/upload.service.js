import cloudinary from '../../config/cloudinary.js';
import AppError from '../../utils/AppError.js';

class UploadService {
  ensureConfigured() {
    if (
      !process.env.CLOUDINARY_CLOUD_NAME ||
      !process.env.CLOUDINARY_API_KEY ||
      !process.env.CLOUDINARY_API_SECRET
    ) {
      throw new AppError(
        'Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in .env',
        500
      );
    }
  }

  uploadBufferToCloudinary(file) {
    this.ensureConfigured();

    const folder = process.env.CLOUDINARY_FOLDER || 'ayah-bella';

    return new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: 'image',
        },
        (error, result) => {
          if (error || !result) {
            return reject(
              new AppError(error?.message || 'Failed to upload image to Cloudinary', 502)
            );
          }

          return resolve({
            url: result.secure_url,
            publicId: result.public_id,
            filename: result.public_id,
            originalName: file.originalname,
            mimeType: file.mimetype,
            size: result.bytes ?? file.size,
            width: result.width,
            height: result.height,
            format: result.format,
          });
        }
      );

      stream.end(file.buffer);
    });
  }

  async uploadSingle(file) {
    return this.uploadBufferToCloudinary(file);
  }

  async uploadMultiple(files) {
    return Promise.all(files.map((file) => this.uploadBufferToCloudinary(file)));
  }

  async deleteFile(publicId) {
    this.ensureConfigured();

    if (!publicId || typeof publicId !== 'string') {
      throw new AppError('Valid Cloudinary publicId is required', 400);
    }

    const decodedId = decodeURIComponent(publicId).trim();
    const result = await cloudinary.uploader.destroy(decodedId, {
      resource_type: 'image',
    });

    if (result.result !== 'ok' && result.result !== 'not found') {
      throw new AppError(`Failed to delete image from Cloudinary: ${result.result}`, 502);
    }

    return {
      publicId: decodedId,
      filename: decodedId,
      deleted: result.result === 'ok',
      status: result.result,
    };
  }
}

export default new UploadService();
