import { NextRequest, NextResponse } from "next/server";
import { handleWebhook } from "@/lib/stripe";
import { createSubscription, updateSubscriptionStatus } from "@/lib/db";

// POST - Handle Stripe webhook
export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = request.headers.get("stripe-signature");

    if (!signature) {
      return NextResponse.json(
        { success: false, error: "No signature provided" },
        { status: 400 }
      );
    }

    const { success, event, error } = await handleWebhook(body, signature);

    if (!success) {
      return NextResponse.json(
        { success: false, error },
        { status: 400 }
      );
    }

    // Handle event types
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;
        const { userId, plan } = session.metadata;

        await createSubscription({
          id: session.id,
          user_id: userId,
          plan: plan as "plus" | "pro",
          provider: "stripe",
          provider_subscription_id: session.subscription as string,
          status: "active",
          current_period_end: new Date(
            session.current_period_end * 1000
          ).toISOString(),
          created_at: new Date().toISOString(),
        });
        break;
      }

      case "customer.subscription.updated": {
        const subscription = event.data.object;
        const userId = subscription.metadata.userId;

        await updateSubscriptionStatus(userId, subscription.status);
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object;
        const userId = subscription.metadata.userId;

        await updateSubscriptionStatus(userId, "canceled");
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json(
      { success: false, error: "Webhook handler failed" },
      { status: 500 }
    );
  }
}