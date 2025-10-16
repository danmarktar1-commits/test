import { AuthenticatedUser } from './authService';

export type UploadRequest = {
  fileName: string;
  fileSize: number;
  contentType: string;
};

export type UploadResponse = {
  uploadUrl: string;
  fileKey: string;
  expiresInSeconds: number;
  ownerId: string;
};

export class UploadService {
  createUploadRequest(
    request: UploadRequest,
    user: AuthenticatedUser
  ): UploadResponse {
    const sanitizedName = request.fileName.trim();
    if (!sanitizedName) {
      throw new Error('File name is required');
    }

    if (request.fileSize <= 0) {
      throw new Error('File size must be greater than zero');
    }

    const fileKey = `${user.id}/${Date.now()}-${sanitizedName.replace(/\s+/g, '-')}`;
    const uploadUrl = `https://s3.example.com/uploads/${fileKey}`;

    return {
      uploadUrl,
      fileKey,
      ownerId: user.id,
      expiresInSeconds: 3600
    };
  }
}
