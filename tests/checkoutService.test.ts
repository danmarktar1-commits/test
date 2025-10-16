import { describe, expect, it } from 'vitest';
import { CheckoutService } from '../src/services/checkoutService';

const user = { id: 'user-1', email: 'founder@example.com', name: 'Founding Operator' };

describe('CheckoutService', () => {
  it('creates checkout session for supported plan', () => {
    const service = new CheckoutService();
    const session = service.createCheckoutSession(
      {
        planId: 'starter',
        successUrl: 'https://app.example.com/success',
        cancelUrl: 'https://app.example.com/cancel'
      },
      user
    );

    expect(session.sessionId).toMatch(/^sess_/);
    expect(session.checkoutUrl).toContain('payments.example.com/checkout');
    expect(session.amountDue).toBe(4900);
    expect(session.currency).toBe('usd');
  });

  it('rejects unsupported plan', () => {
    const service = new CheckoutService();
    expect(() =>
      service.createCheckoutSession(
        {
          planId: 'vip' as 'starter',
          successUrl: 'https://example.com',
          cancelUrl: 'https://example.com'
        },
        user
      )
    ).toThrow('Unsupported plan');
  });
});
