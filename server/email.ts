import { Resend } from 'resend';
import { render } from '@react-email/render';
import { OrderConfirmationEmail } from './emails/order-confirmation';
import { AdminOrderNotification } from './emails/admin-order-notification';

// Initialize Resend
const resendApiKey = process.env.RESEND_API_KEY;
if (!resendApiKey) {
  console.warn('⚠️ RESEND_API_KEY not set - email notifications will be disabled');
}

const resend = resendApiKey ? new Resend(resendApiKey) : null;

interface OrderItem {
  productName: string;
  productPrice: number;
  quantity: number;
  grind: string;
  size: string;
}

interface OrderEmailData {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  items: OrderItem[];
  subtotal: number;
  shippingCost: number;
  total: number;
  shippingMethod: string;
  shippingAddress: {
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    state: string;
    zip: string;
  };
  orderId?: number;
}

/**
 * Send order confirmation email to customer
 */
export async function sendOrderConfirmationEmail(data: OrderEmailData) {
  if (!resend) {
    console.log('📧 [DEV MODE] Order confirmation email would be sent to:', data.customerEmail);
    console.log('   Order:', data.orderNumber);
    return { success: false, message: 'Email service not configured' };
  }

  try {
    const emailHtml = await render(
      OrderConfirmationEmail({
        orderNumber: data.orderNumber,
        customerName: data.customerName,
        items: data.items,
        subtotal: data.subtotal,
        shippingCost: data.shippingCost,
        total: data.total,
        shippingMethod: data.shippingMethod,
        shippingAddress: data.shippingAddress,
      })
    );

    const result = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'House of Uncommon Grounds <orders@yourdomain.com>',
      to: data.customerEmail,
      subject: `Order Confirmation - ${data.orderNumber}`,
      html: emailHtml,
    });

    console.log('✅ Order confirmation email sent to:', data.customerEmail);
    return { success: true, data: result };
  } catch (error) {
    console.error('❌ Failed to send order confirmation email:', error);
    return { success: false, error };
  }
}

/**
 * Send new order notification to admin
 */
export async function sendAdminOrderNotification(data: OrderEmailData) {
  const adminEmail = process.env.ADMIN_EMAIL;

  if (!resend) {
    console.log('📧 [DEV MODE] Admin notification would be sent to:', adminEmail || 'admin@yourdomain.com');
    console.log('   Order:', data.orderNumber);
    return { success: false, message: 'Email service not configured' };
  }

  if (!adminEmail) {
    console.warn('⚠️ ADMIN_EMAIL not set - admin notifications will not be sent');
    return { success: false, message: 'Admin email not configured' };
  }

  try {
    const emailHtml = await render(
      AdminOrderNotification({
        orderNumber: data.orderNumber,
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        items: data.items,
        subtotal: data.subtotal,
        shippingCost: data.shippingCost,
        total: data.total,
        shippingMethod: data.shippingMethod,
        shippingAddress: data.shippingAddress,
        orderId: data.orderId,
      })
    );

    const result = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'House of Uncommon Grounds <orders@yourdomain.com>',
      to: adminEmail,
      subject: `🔔 New Order: ${data.orderNumber}`,
      html: emailHtml,
    });

    console.log('✅ Admin notification sent to:', adminEmail);
    return { success: true, data: result };
  } catch (error) {
    console.error('❌ Failed to send admin notification:', error);
    return { success: false, error };
  }
}

/**
 * Send both customer and admin emails for a new order
 */
export async function sendOrderEmails(data: OrderEmailData) {
  const results = await Promise.allSettled([
    sendOrderConfirmationEmail(data),
    sendAdminOrderNotification(data),
  ]);

  return {
    customer: results[0].status === 'fulfilled' ? results[0].value : { success: false },
    admin: results[1].status === 'fulfilled' ? results[1].value : { success: false },
  };
}
