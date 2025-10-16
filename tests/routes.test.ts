import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../src/app';

const app = createApp();

describe('API routes', () => {
  it('health endpoint responds with ok', async () => {
    const response = await request(app).get('/api/health');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });

  it('login endpoint returns token for valid credentials', async () => {
    const response = await request(app)
      .post('/api/login')
      .send({ email: 'founder@example.com', password: 'password123' });

    expect(response.status).toBe(200);
    expect(response.body.token).toBeDefined();
    expect(response.body.user.email).toBe('founder@example.com');
  });

  it('requires authentication for upload', async () => {
    const response = await request(app)
      .post('/api/upload')
      .send({ fileName: 'logo.png', fileSize: 2048, contentType: 'image/png' });

    expect(response.status).toBe(401);
  });

  it('resolves upload flow when authenticated', async () => {
    const login = await request(app)
      .post('/api/login')
      .send({ email: 'founder@example.com', password: 'password123' });

    const token = login.body.token as string;

    const response = await request(app)
      .post('/api/upload')
      .set('Authorization', `Bearer ${token}`)
      .send({ fileName: 'logo.png', fileSize: 2048, contentType: 'image/png' });

    expect(response.status).toBe(200);
    expect(response.body.uploadUrl).toContain('s3.example.com/uploads');
  });

  it('creates checkout session for authenticated user', async () => {
    const login = await request(app)
      .post('/api/login')
      .send({ email: 'founder@example.com', password: 'password123' });

    const token = login.body.token as string;

    const response = await request(app)
      .post('/api/checkout')
      .set('Authorization', `Bearer ${token}`)
      .send({
        planId: 'starter',
        successUrl: 'https://app.example.com/success',
        cancelUrl: 'https://app.example.com/cancel'
      });

    expect(response.status).toBe(200);
    expect(response.body.checkoutUrl).toContain('payments.example.com/checkout');
  });
});
