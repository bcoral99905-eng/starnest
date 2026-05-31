/**
 * Stripe Client
 * Handles membership subscriptions and payments
 */

import Stripe from "stripe";

let stripeClient: Stripe | null = null;

function getClient(): Stripe {
  if (!stripeClient) {
    const secretKey = process.env.STRIPE_SECRET_KEY;
    if (!secretKey) {
      console.warn("STRIPE_SECRET_KEY not set, using mock checkout");
      return null as any;
    }
    stripeClient = new Stripe(secretKey, {
      apiVersion: "2023-10-16",
    });
  }
  return stripeClient;
}

export const STRIPE_PRICES: Record<"plus" | "pro", string> = {
  plus: process.env.STRIPE_PRICE_PLUS || "price_plus_monthly",
  pro: process.env.STRIPE_PRICE_PRO || "price_pro_monthly",
};

export interface CheckoutSession {
  url?: string;
  error?: string;
}

export async function createCheckoutSession(
  userId: string,
  plan: "plus" | "pro"
): Promise<CheckoutSession> {
  const client = getClient();
  if (!client) {
    // Mock checkout for development
    const mockUrl = `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/membership?success=true&plan=${plan}`;
    return { url: mockUrl };
  }

  try {
    const session = await client.checkout.sessions.create({
      customer_email: undefined, // You'd fetch from user
      line_items: [
        {
          price: STRIPE_PRICES[plan],
          quantity: 1,
        },
      ],
      mode: "subscription",
      success_url: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/membership?success=true&plan=${plan}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/membership?canceled=true`,
      metadata: {
        userId,
        plan,
      },
    });

    return { url: session.url || undefined };
  } catch (error) {
    console.error("Stripe checkout error:", error);
    return { error: "Failed to create checkout session" };
  }
}

export async function handleWebhook(
  payload: string,
  signature: string
): Promise<{ success: boolean; event?: any; error?: string }> {
  const client = getClient();
  if (!client) {
    // Mock webhook handling
    return { success: true, event: { type: "checkout.session.completed" } };
  }

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) {
    return { success: false, error: "Webhook secret not configured" };
  }

  try {
    const event = client.webhooks.constructEvent(payload, signature, webhookSecret);
    return { success: true, event };
  } catch (error) {
    console.error("Webhook verification failed:", error);
    return { success: false, error: "Invalid webhook signature" };
  }
}

export async function cancelSubscription(subscriptionId: string): Promise<{ success: boolean; error?: string }> {
  const client = getClient();
  if (!client) {
    return { success: true };
  }

  try {
    await client.subscriptions.cancel(subscriptionId);
    return { success: true };
  } catch (error) {
    console.error("Subscription cancellation error:", error);
    return { success: false, error: "Failed to cancel subscription" };
  }
}

// Mock subscription status check
export async function getSubscriptionStatus(userId: string): Promise<{
  plan: "free" | "plus" | "pro";
  status: "active" | "past_due" | "canceled" | "trialing";
  currentPeriodEnd: string | null;
}> {
  // In production, this would query the database and Stripe
  return {
    plan: "free",
    status: "active",
    currentPeriodEnd: null,
  };
}