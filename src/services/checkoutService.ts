import { AuthenticatedUser } from './authService';

const PLAN_PRICE_MAP: Record<string, number> = {
  starter: 4900,
  growth: 9900,
  scale: 19900
};

export type CheckoutRequest = {
  planId: keyof typeof PLAN_PRICE_MAP;
  successUrl: string;
  cancelUrl: string;
};

export type CheckoutSession = {
  checkoutUrl: string;
  sessionId: string;
  amountDue: number;
  currency: string;
  ownerId: string;
};

export class CheckoutService {
  createCheckoutSession(
    request: CheckoutRequest,
    user: AuthenticatedUser
  ): CheckoutSession {
    if (!PLAN_PRICE_MAP[request.planId]) {
      throw new Error('Unsupported plan');
    }

    const sessionId = `sess_${Date.now()}`;
    const checkoutUrl = `https://payments.example.com/checkout/${sessionId}`;

    return {
      sessionId,
      checkoutUrl,
      amountDue: PLAN_PRICE_MAP[request.planId],
      currency: 'usd',
      ownerId: user.id
    };
  }
}
