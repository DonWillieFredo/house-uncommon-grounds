import { z } from 'zod';
import { publicProcedure, protectedProcedure, router } from './_core/trpc';
import { stripe, SHIPPING_RATES, FREE_SHIPPING_THRESHOLD } from './stripe';
import * as db from './db';

// Generate unique order number
function generateOrderNumber(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `ORD-${timestamp}-${random}`;
}

export const orderRouter = router({
  // Create Stripe checkout session
  createCheckoutSession: publicProcedure
    .input(z.object({
      items: z.array(z.object({
        productId: z.number(),
        quantity: z.number(),
        grind: z.string().optional(),
        size: z.string().optional(),
      })),
      shippingMethod: z.enum(['standard', 'express', 'overnight']),
      shippingInfo: z.object({
        firstName: z.string(),
        lastName: z.string(),
        address: z.string(),
        city: z.string(),
        state: z.string(),
        zip: z.string(),
      }),
      customerEmail: z.string().email(),
    }))
    .mutation(async ({ input, ctx }) => {
      // Get products from database
      const productIds = input.items.map(item => item.productId);
      const products = await Promise.all(
        productIds.map(id => db.getProductById(id))
      );

      // Calculate totals
      let subtotal = 0;
      const lineItems: any[] = [];

      for (let i = 0; i < input.items.length; i++) {
        const product = products[i];
        const item = input.items[i];

        if (!product) {
          throw new Error(`Product ${item.productId} not found`);
        }

        const itemTotal = product.price * item.quantity;
        subtotal += itemTotal;

        lineItems.push({
          price_data: {
            currency: 'usd',
            product_data: {
              name: product.name,
              description: `${item.grind || 'Whole Bean'} - ${item.size || '1 lb'}`,
              images: [], // Could add product images here
            },
            unit_amount: product.price,
          },
          quantity: item.quantity,
        });
      }

      // Calculate shipping
      const shippingCost = subtotal >= FREE_SHIPPING_THRESHOLD 
        ? 0 
        : SHIPPING_RATES[input.shippingMethod].price;

      if (shippingCost > 0) {
        lineItems.push({
          price_data: {
            currency: 'usd',
            product_data: {
              name: SHIPPING_RATES[input.shippingMethod].name,
            },
            unit_amount: shippingCost,
          },
          quantity: 1,
        });
      }

      // Generate order number
      const orderNumber = generateOrderNumber();

      // Create checkout session
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: lineItems,
        mode: 'payment',
        success_url: `${ctx.req.headers.origin}/order-confirmation?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${ctx.req.headers.origin}/checkout`,
        customer_email: input.customerEmail,
        client_reference_id: ctx.user?.id?.toString() || 'guest',
        allow_promotion_codes: true,
        metadata: {
          orderNumber,
          userId: ctx.user?.id?.toString() || '',
          customerEmail: input.customerEmail,
          customerName: `${input.shippingInfo.firstName} ${input.shippingInfo.lastName}`,
          shippingMethod: input.shippingMethod,
          shippingFirstName: input.shippingInfo.firstName,
          shippingLastName: input.shippingInfo.lastName,
          shippingAddress: input.shippingInfo.address,
          shippingCity: input.shippingInfo.city,
          shippingState: input.shippingInfo.state,
          shippingZip: input.shippingInfo.zip,
          subtotal: subtotal.toString(),
          shippingCost: shippingCost.toString(),
          items: JSON.stringify(input.items),
        },
      });

      return {
        sessionId: session.id,
        url: session.url,
      };
    }),

  // Get order by session ID (after payment)
  getOrderBySessionId: publicProcedure
    .input(z.object({
      sessionId: z.string(),
    }))
    .query(async ({ input }) => {
      const { orders } = await import('../drizzle/schema');
      const db_instance = await db.getDb();
      if (!db_instance) return null;

      const { eq } = await import('drizzle-orm');
      const result = await db_instance
        .select()
        .from(orders)
        .where(eq(orders.stripeSessionId, input.sessionId))
        .limit(1);

      if (result.length === 0) return null;

      const order = result[0];
      const items = await db.getOrderItemsByOrderId(order.id);

      return {
        ...order,
        items,
      };
    }),

  // Get user's orders
  getMyOrders: protectedProcedure.query(async ({ ctx }) => {
    const orders = await db.getOrdersByUserId(ctx.user.id);
    
    // Get items for each order
    const ordersWithItems = await Promise.all(
      orders.map(async (order) => {
        const items = await db.getOrderItemsByOrderId(order.id);
        return { ...order, items };
      })
    );

    return ordersWithItems;
  }),

  // Admin: Get all orders
  getAllOrders: protectedProcedure.query(async ({ ctx }) => {
    if (ctx.user.role !== 'admin') {
      throw new Error('Unauthorized');
    }

    const orders = await db.getAllOrders();
    
    // Get items for each order
    const ordersWithItems = await Promise.all(
      orders.map(async (order) => {
        const items = await db.getOrderItemsByOrderId(order.id);
        return { ...order, items };
      })
    );

    return ordersWithItems;
  }),

  // Admin: Update order status
  updateOrderStatus: protectedProcedure
    .input(z.object({
      orderId: z.number(),
      status: z.enum(['pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled']),
    }))
    .mutation(async ({ input, ctx }) => {
      if (ctx.user.role !== 'admin') {
        throw new Error('Unauthorized');
      }

      const additionalFields: any = {};
      
      if (input.status === 'shipped' && !additionalFields.shippedAt) {
        additionalFields.shippedAt = new Date();
      }
      
      if (input.status === 'delivered' && !additionalFields.deliveredAt) {
        additionalFields.deliveredAt = new Date();
      }

      await db.updateOrderStatus(input.orderId, input.status, additionalFields);

      return { success: true };
    }),
});
