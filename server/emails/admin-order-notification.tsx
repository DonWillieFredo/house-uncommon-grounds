import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Link,
  Preview,
  Row,
  Section,
  Text,
  Column,
  Hr,
} from '@react-email/components';
import * as React from 'react';

interface OrderItem {
  productName: string;
  productPrice: number;
  quantity: number;
  grind: string;
  size: string;
}

interface AdminOrderNotificationProps {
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

export const AdminOrderNotification = ({
  orderNumber,
  customerName,
  customerEmail,
  items,
  subtotal,
  shippingCost,
  total,
  shippingMethod,
  shippingAddress,
  orderId,
}: AdminOrderNotificationProps) => {
  const formatPrice = (cents: number) => `$${(cents / 100).toFixed(2)}`;
  const dashboardUrl = process.env.NODE_ENV === 'production'
    ? `https://yourdomain.com/admin/orders${orderId ? `/${orderId}` : ''}`
    : `http://localhost:3000/admin/orders${orderId ? `/${orderId}` : ''}`;

  return (
    <Html>
      <Head />
      <Preview>New order received: {orderNumber}</Preview>
      <Body style={main}>
        <Container style={container}>
          {/* Header */}
          <Section style={header as any}>
            <Heading style={h1}>🔔 New Order Received</Heading>
            <Text style={orderNumber as any}>{orderNumber}</Text>
          </Section>

          {/* Quick Actions */}
          <Section style={actionsSection}>
            <Link href={dashboardUrl} style={button}>
              View in Admin Dashboard
            </Link>
          </Section>

          <Hr style={divider} />

          {/* Customer Info */}
          <Section style={section as any}>
            <Heading style={h2}>Customer Information</Heading>
            <Text style={text as any}>
              <strong>Name:</strong> {customerName}
            </Text>
            <Text style={text as any}>
              <strong>Email:</strong>{' '}
              <Link href={`mailto:${customerEmail}`} style={link}>
                {customerEmail}
              </Link>
            </Text>
          </Section>

          <Hr style={divider} />

          {/* Order Items */}
          <Section style={section}>
            <Heading style={h2}>Order Items</Heading>
            {items.map((item, index) => (
              <Row key={index} style={itemRow}>
                <Column>
                  <Text style={itemName}>{item.productName}</Text>
                  <Text style={itemDetails}>
                    Quantity: {item.quantity} · {item.size} · {item.grind}
                  </Text>
                </Column>
                <Column align="right">
                  <Text style={itemTotal}>
                    {formatPrice(item.productPrice * item.quantity)}
                  </Text>
                </Column>
              </Row>
            ))}
          </Section>

          <Hr style={divider} />

          {/* Order Summary */}
          <Section style={section}>
            <Heading style={h2}>Order Summary</Heading>
            <Row style={summaryRow}>
              <Column>
                <Text style={summaryLabel}>Subtotal</Text>
              </Column>
              <Column align="right">
                <Text style={summaryValue}>{formatPrice(subtotal)}</Text>
              </Column>
            </Row>
            <Row style={summaryRow}>
              <Column>
                <Text style={summaryLabel}>
                  Shipping ({shippingMethod})
                </Text>
              </Column>
              <Column align="right">
                <Text style={summaryValue}>
                  {shippingCost === 0 ? 'FREE' : formatPrice(shippingCost)}
                </Text>
              </Column>
            </Row>
            <Row style={totalRow}>
              <Column>
                <Text style={totalLabel}>Total</Text>
              </Column>
              <Column align="right">
                <Text style={totalValue}>{formatPrice(total)}</Text>
              </Column>
            </Row>
          </Section>

          <Hr style={divider} />

          {/* Shipping Address */}
          <Section style={section}>
            <Heading style={h2}>Shipping Address</Heading>
            <Text style={address}>
              {shippingAddress.firstName} {shippingAddress.lastName}
              <br />
              {shippingAddress.address}
              <br />
              {shippingAddress.city}, {shippingAddress.state}{' '}
              {shippingAddress.zip}
            </Text>
          </Section>

          {/* Footer */}
          <Section style={footer}>
            <Text style={footerText}>
              This order is ready to be processed in your admin dashboard.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default AdminOrderNotification;

// Styles
const main = {
  backgroundColor: '#f3f4f6',
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
};

const container = {
  backgroundColor: '#ffffff',
  margin: '0 auto',
  padding: '20px 0 48px',
  marginBottom: '64px',
  maxWidth: '600px',
};

const header = {
  padding: '32px 32px 20px',
  textAlign: 'center' as const,
  backgroundColor: '#3a4f41',
};

const h1 = {
  color: '#ffffff',
  fontSize: '24px',
  fontWeight: '700',
  margin: '0 0 12px',
};

const orderNumber = {
  color: '#d4a574',
  fontSize: '20px',
  fontWeight: '700',
  margin: '0',
  fontFamily: '"Courier New", monospace',
};

const actionsSection = {
  padding: '24px 32px',
  textAlign: 'center' as const,
};

const button = {
  backgroundColor: '#c1674a',
  borderRadius: '6px',
  color: '#ffffff',
  fontSize: '16px',
  fontWeight: '600',
  textDecoration: 'none',
  textAlign: 'center' as const,
  display: 'inline-block',
  padding: '12px 24px',
};

const section = {
  padding: '0 32px',
};

const h2 = {
  color: '#2c1810',
  fontSize: '18px',
  fontWeight: '600',
  margin: '0 0 16px',
};

const text = {
  color: '#374151',
  fontSize: '16px',
  lineHeight: '24px',
  margin: '0 0 12px',
};

const divider = {
  borderColor: '#e5e7eb',
  margin: '24px 0',
};

const itemRow = {
  padding: '12px 0',
};

const itemName = {
  color: '#2c1810',
  fontSize: '16px',
  fontWeight: '600',
  margin: '0 0 4px',
};

const itemDetails = {
  color: '#6b7280',
  fontSize: '14px',
  margin: '0',
};

const itemTotal = {
  color: '#2c1810',
  fontSize: '16px',
  fontWeight: '600',
  margin: '0',
};

const summaryRow = {
  padding: '8px 0',
};

const summaryLabel = {
  color: '#374151',
  fontSize: '16px',
  margin: '0',
};

const summaryValue = {
  color: '#374151',
  fontSize: '16px',
  margin: '0',
};

const totalRow = {
  padding: '16px 0 0',
};

const totalLabel = {
  color: '#2c1810',
  fontSize: '18px',
  fontWeight: '700',
  margin: '0',
};

const totalValue = {
  color: '#2c1810',
  fontSize: '18px',
  fontWeight: '700',
  margin: '0',
};

const address = {
  color: '#374151',
  fontSize: '16px',
  lineHeight: '24px',
  margin: '0',
  whiteSpace: 'pre-line' as const,
};

const footer = {
  padding: '32px 32px 0',
  textAlign: 'center' as const,
};

const footerText = {
  color: '#6b7280',
  fontSize: '14px',
  lineHeight: '20px',
  margin: '0',
};

const link = {
  color: '#c1674a',
  textDecoration: 'underline',
};
