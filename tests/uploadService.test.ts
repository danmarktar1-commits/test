import { describe, expect, it } from 'vitest';
import { UploadService } from '../src/services/uploadService';

const user = { id: 'user-1', email: 'founder@example.com', name: 'Founding Operator' };

describe('UploadService', () => {
  it('creates upload requests for valid payloads', () => {
    const service = new UploadService();
    const response = service.createUploadRequest(
      { fileName: 'logo.png', fileSize: 1024, contentType: 'image/png' },
      user
    );

    expect(response.uploadUrl).toContain('s3.example.com/uploads');
    expect(response.fileKey).toMatch(/user-1\/.+/);
    expect(response.expiresInSeconds).toBe(3600);
    expect(response.ownerId).toBe(user.id);
  });

  it('throws for missing file name', () => {
    const service = new UploadService();
    expect(() =>
      service.createUploadRequest({ fileName: '   ', fileSize: 1024, contentType: 'image/png' }, user)
    ).toThrow('File name is required');
  });

  it('throws for invalid file size', () => {
    const service = new UploadService();
    expect(() =>
      service.createUploadRequest({ fileName: 'logo.png', fileSize: 0, contentType: 'image/png' }, user)
    ).toThrow('File size must be greater than zero');
  });
});
