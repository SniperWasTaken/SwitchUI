import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { prisma } from '@/lib/prisma'
import Stripe from 'stripe'

export async function POST(request: NextRequest) {
  try {
    const body = await request.text()
    const signature = request.headers.get('stripe-signature')

    if (!signature) {
      return NextResponse.json(
        { error: 'No signature' },
        { status: 400 }
      )
    }

    let event: Stripe.Event

    try {
      event = stripe.webhooks.constructEvent(
        body,
        signature,
        process.env.STRIPE_WEBHOOK_SECRET!
      )
    } catch (error) {
      console.error('Webhook signature verification failed:', error)
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 400 }
      )
    }

    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session
        
        if (session.mode === 'subscription') {
          const subscription = await stripe.subscriptions.retrieve(session.subscription as string)
          
          await prisma.subscription.create({
            data: {
              stripeSubscriptionId: subscription.id,
              stripePriceId: subscription.items.data[0].price.id,
              stripeCustomerId: subscription.customer as string,
              tier: session.metadata?.planId || 'starter',
              status: subscription.status,
              currentPeriodStart: new Date(subscription.current_period_start * 1000),
              currentPeriodEnd: new Date(subscription.current_period_end * 1000),
              creditsIncluded: getCreditsForPlan(session.metadata?.planId || 'starter'),
              userId: session.metadata?.userId!
            }
          })

          // Update user subscription tier and reset credits
          await prisma.user.update({
            where: { id: session.metadata?.userId },
            data: {
              subscriptionTier: session.metadata?.planId || 'starter',
              creditsBalance: getCreditsForPlan(session.metadata?.planId || 'starter'),
              creditsUsed: 0
            }
          })
        }
        break
      }

      case 'subscription.updated': {
        const subscription = event.data.object as Stripe.Subscription
        
        await prisma.subscription.update({
          where: { stripeSubscriptionId: subscription.id },
          data: {
            status: subscription.status,
            currentPeriodStart: new Date(subscription.current_period_start * 1000),
            currentPeriodEnd: new Date(subscription.current_period_end * 1000),
          }
        })
        break
      }

      case 'subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription
        
        await prisma.subscription.update({
          where: { stripeSubscriptionId: subscription.id },
          data: { status: 'canceled' }
        })

        // Downgrade user to free tier
        const existingSubscription = await prisma.subscription.findUnique({
          where: { stripeSubscriptionId: subscription.id }
        })

        if (existingSubscription) {
          await prisma.user.update({
            where: { id: existingSubscription.userId },
            data: {
              subscriptionTier: 'free',
              creditsBalance: 10000, // Free tier credits
              creditsUsed: 0
            }
          })
        }
        break
      }

      case 'invoice.payment_succeeded': {
        const invoice = event.data.object as Stripe.Invoice
        
        if (invoice.subscription) {
          // Reset monthly credits on successful payment
          const subscription = await prisma.subscription.findUnique({
            where: { stripeSubscriptionId: invoice.subscription as string }
          })

          if (subscription) {
            await prisma.user.update({
              where: { id: subscription.userId },
              data: {
                creditsBalance: subscription.creditsIncluded,
                creditsUsed: 0
              }
            })

            // Create invoice record
            await prisma.invoice.create({
              data: {
                stripeInvoiceId: invoice.id,
                amount: invoice.amount_paid,
                currency: invoice.currency,
                status: 'paid',
                paidAt: invoice.status_transitions.paid_at ? new Date(invoice.status_transitions.paid_at * 1000) : new Date(),
                baseAmount: invoice.amount_paid,
                overageAmount: 0, // TODO: Calculate overage
                userId: subscription.userId
              }
            })
          }
        }
        break
      }

      case 'invoice.payment_failed': {
        const invoice = event.data.object as Stripe.Invoice
        
        if (invoice.subscription) {
          await prisma.subscription.update({
            where: { stripeSubscriptionId: invoice.subscription as string },
            data: { status: 'past_due' }
          })
        }
        break
      }
    }

    return NextResponse.json({ received: true })

  } catch (error) {
    console.error('Webhook processing error:', error)
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    )
  }
}

function getCreditsForPlan(planId: string): number {
  const creditMap: Record<string, number> = {
    free: 10000,
    starter: 30000,
    creator: 100000,
    pro: 500000,
    scale: 2000000,
    business: 11000000
  }
  
  return creditMap[planId] || 10000
}