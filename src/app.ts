import express from 'express';
import path from 'path';
import { AuthService } from './services/authService';
import { UploadService } from './services/uploadService';
import { CheckoutService } from './services/checkoutService';

export type AppDependencies = {
  authService?: AuthService;
  uploadService?: UploadService;
  checkoutService?: CheckoutService;
};

export function createApp({
  authService = new AuthService(),
  uploadService = new UploadService(),
  checkoutService = new CheckoutService()
}: AppDependencies = {}) {
  const app = express();

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  const publicDir = path.join(__dirname, '../public');
  app.use(express.static(publicDir));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/login', (req, res) => {
    try {
      const { email, password } = req.body ?? {};
      if (typeof email !== 'string' || typeof password !== 'string') {
        res.status(400).json({ message: 'Email and password are required' });
        return;
      }

      const loginResult = authService.login(email, password);
      res.json(loginResult);
    } catch (error) {
      res.status(401).json({ message: (error as Error).message });
    }
  });

  app.post('/api/upload', (req, res) => {
    try {
      const authHeader = req.headers.authorization;
      const token = authHeader?.replace('Bearer ', '');
      const user = authService.verifyToken(token);
      const { fileName, fileSize = 0, contentType = 'application/octet-stream' } =
        req.body ?? {};

      if (typeof fileName !== 'string' || typeof contentType !== 'string') {
        res.status(400).json({ message: 'fileName and contentType are required' });
        return;
      }

      const normalizedSize = Number(fileSize);
      if (!Number.isFinite(normalizedSize) || normalizedSize <= 0) {
        res.status(400).json({ message: 'fileSize must be a positive number' });
        return;
      }

      const result = uploadService.createUploadRequest(
        {
          fileName,
          fileSize: normalizedSize,
          contentType
        },
        user
      );

      res.json(result);
    } catch (error) {
      const message = (error as Error).message;
      const unauthorizedMessages = ['Invalid session token', 'Missing token'];
      const statusCode = unauthorizedMessages.includes(message) ? 401 : 400;
      res.status(statusCode).json({ message });
    }
  });

  app.post('/api/checkout', (req, res) => {
    try {
      const authHeader = req.headers.authorization;
      const token = authHeader?.replace('Bearer ', '');
      const user = authService.verifyToken(token);

      const { planId, successUrl, cancelUrl } = req.body ?? {};
      if (typeof planId !== 'string' || typeof successUrl !== 'string' || typeof cancelUrl !== 'string') {
        res.status(400).json({ message: 'planId, successUrl and cancelUrl are required' });
        return;
      }

      const allowedPlans = ['starter', 'growth', 'scale'] as const;
      if (!allowedPlans.includes(planId as (typeof allowedPlans)[number])) {
        res.status(400).json({ message: 'Unsupported plan' });
        return;
      }

      const session = checkoutService.createCheckoutSession(
        {
          planId: planId as (typeof allowedPlans)[number],
          successUrl,
          cancelUrl
        },
        user
      );

      res.json(session);
    } catch (error) {
      const message = (error as Error).message;
      const unauthorizedMessages = ['Invalid session token', 'Missing token'];
      const statusCode = unauthorizedMessages.includes(message) ? 401 : 400;
      res.status(statusCode).json({ message });
    }
  });

  return app;
}
