import "dotenv/config";
import express from "express";
import { createServer } from "http";
import net from "net";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "./oauth";
import { appRouter } from "../routers";
import { createContext } from "./context";
import { serveStatic, setupVite } from "./vite";

function isPortAvailable(port: number): Promise<boolean> {
  return new Promise(resolve => {
    const server = net.createServer();
    server.listen(port, () => {
      server.close(() => resolve(true));
    });
    server.on("error", () => resolve(false));
  });
}

async function findAvailablePort(startPort: number = 3000): Promise<number> {
  for (let port = startPort; port < startPort + 20; port++) {
    if (await isPortAvailable(port)) {
      return port;
    }
  }
  throw new Error(`No available port found starting from ${startPort}`);
}

async function startServer() {
  const app = express();
  const server = createServer(app);
  
  // Stripe webhook MUST come before express.json() for signature verification
  app.post('/api/stripe', express.raw({ type: 'application/json' }), async (req, res) => {
    const { stripe } = await import('../stripe');
    const { ENV } = await import('./env');
    const db = await import('../db');
    
    const sig = req.headers['stripe-signature'];
    if (!sig) {
      return res.status(400).send('Missing stripe-signature header');
    }

    try {
      const event = stripe.webhooks.constructEvent(
        req.body,
        sig,
        ENV.stripeWebhookSecret
      );

      // Handle the checkout.session.completed event
      if (event.type === 'checkout.session.completed') {
        const session = event.data.object as any;
        const metadata = session.metadata;

        // Create order in database
        const orderData = {
          userId: metadata.userId ? parseInt(metadata.userId) : null,
          customerEmail: metadata.customerEmail,
          customerName: metadata.customerName,
          orderNumber: metadata.orderNumber,
          shippingFirstName: metadata.shippingFirstName,
          shippingLastName: metadata.shippingLastName,
          shippingAddress: metadata.shippingAddress,
          shippingCity: metadata.shippingCity,
          shippingState: metadata.shippingState,
          shippingZip: metadata.shippingZip,
          subtotal: parseInt(metadata.subtotal),
          shippingCost: parseInt(metadata.shippingCost),
          total: session.amount_total,
          shippingMethod: metadata.shippingMethod,
          stripeSessionId: session.id,
          stripePaymentIntentId: session.payment_intent,
          status: 'paid',
          paidAt: new Date(),
        };

        const orderResult = await db.createOrder(orderData);
        const orderId = orderResult[0].insertId;

        // Create order items
        const items = JSON.parse(metadata.items);
        const orderItems = await Promise.all(
          items.map(async (item: any) => {
            const product = await db.getProductById(item.productId);
            return {
              orderId,
              productId: item.productId,
              productName: product?.name || 'Unknown Product',
              productPrice: product?.price || 0,
              quantity: item.quantity,
              grind: item.grind || 'Whole Bean',
              size: item.size || '1 lb',
            };
          })
        );

        await db.createOrderItems(orderItems);

        console.log(`✓ Order ${metadata.orderNumber} created successfully`);

        // Send email notifications
        const emailService = await import('../email');
        await emailService.sendOrderEmails({
          orderNumber: metadata.orderNumber,
          customerName: metadata.customerName,
          customerEmail: metadata.customerEmail,
          items: orderItems,
          subtotal: parseInt(metadata.subtotal),
          shippingCost: parseInt(metadata.shippingCost),
          total: session.amount_total,
          shippingMethod: metadata.shippingMethod,
          shippingAddress: {
            firstName: metadata.shippingFirstName,
            lastName: metadata.shippingLastName,
            address: metadata.shippingAddress,
            city: metadata.shippingCity,
            state: metadata.shippingState,
            zip: metadata.shippingZip,
          },
          orderId,
        });
      }

      res.json({ received: true });
    } catch (err: any) {
      console.error('Webhook error:', err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }
  });
  
  // Configure body parser with larger size limit for file uploads
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));
  // OAuth callback under /api/oauth/callback
  registerOAuthRoutes(app);
  // tRPC API
  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext,
    })
  );
  // development mode uses Vite, production mode uses static files
  if (process.env.NODE_ENV === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  const preferredPort = parseInt(process.env.PORT || "3000");
  const port = await findAvailablePort(preferredPort);

  if (port !== preferredPort) {
    console.log(`Port ${preferredPort} is busy, using port ${port} instead`);
  }

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);
