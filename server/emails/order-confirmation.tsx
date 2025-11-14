import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Img,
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

interface OrderConfirmationEmailProps {
  orderNumber: string;
  customerName: string;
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
}

export const OrderConfirmationEmail = ({
  orderNumber,
  customerName,
  items,
  subtotal,
  shippingCost,
  total,
  shippingMethod,
  shippingAddress,
}: OrderConfirmationEmailProps) => {
  const formatPrice = (cents: number) => `$${(cents / 100).toFixed(2)}`;

  return (
    <Html>
      <Head />
      <Preview>Thank you for your order #{orderNumber}</Preview>
      <Body style={main}>
        <Container style={container}>
          {/* Header */}
          <Section style={header}>
            <Heading style={h1}>House of Uncommon Grounds</Heading>
            <Text style={tagline}>Specialty Coffee Roaster</Text>
          </Section>

          {/* Order Confirmation Message */}
          <Section style={messageSection as any}>
            <Heading style={h2}>Thank You for Your Order!</Heading>
            <Text style={text as any}>
              Hi {customerName},
            </Text>
            <Text style={text as any}>
              We've received your order and we're getting it ready. You'll receive
              a shipping confirmation email with tracking information once your
              order ships.
            </Text>
          </Section>

          {/* Order Number */}
          <Section style={orderNumberSection as any}>
            <Text style={orderNumberLabel as any}>Order Number</Text>
            <Text style={orderNumber as any}>{orderNumber}</Text>
          </Section>

          <Hr style={divider} />

          {/* Order Items */}
          <Section>
            <Heading style={h3}>Order Details</Heading>
            {items.map((item, index) => (
              <Row key={index} style={itemRow}>
                <Column>
                  <Text style={itemName}>{item.productName}</Text>
                  <Text style={itemDetails}>
                    {item.size} · {item.grind}
                  </Text>
                </Column>
                <Column align="right">
                  <Text style={itemPrice}>
                    {item.quantity} × {formatPrice(item.productPrice)}
                  </Text>
                  <Text style={itemTotal}>
                    {formatPrice(item.productPrice * item.quantity)}
                  </Text>
                </Column>
              </Row>
            ))}
          </Section>

          <Hr style={divider} />

          {/* Order Summary */}
          <Section>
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
          <Section>
            <Heading style={h3}>Shipping Address</Heading>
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
              Questions about your order?{' '}
              <Link href="mailto:support@houseofuncommongrounds.com" style={link}>
                Contact us
              </Link>
            </Text>
            <Text style={footerText}>
              © {new Date().getFullYear()} House of Uncommon Grounds. All rights
              reserved.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default OrderConfirmationEmail;

// Styles
const main = {
  backgroundColor: '#f5f1e8',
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
  backgroundColor: '#2c1810',
};

const h1 = {
  color: '#f5f1e8',
  fontSize: '28px',
  fontWeight: '700',
  margin: '0 0 8px',
  fontFamily: 'Georgia, serif',
};

const tagline = {
  color: '#d4a574',
  fontSize: '14px',
  margin: '0',
  textTransform: 'uppercase' as const,
  letterSpacing: '1px',
};

const messageSection = {
  padding: '32px 32px 24px',
};

const h2 = {
  color: '#2c1810',
  fontSize: '24px',
  fontWeight: '700',
  margin: '0 0 24px',
};

const h3 = {
  color: '#2c1810',
  fontSize: '18px',
  fontWeight: '600',
  margin: '0 0 16px',
  padding: '0 32px',
};

const text = {
  color: '#374151',
  fontSize: '16px',
  lineHeight: '24px',
  margin: '0 0 16px',
};

const orderNumberSection = {
  padding: '24px 32px',
  textAlign: 'center' as const,
  backgroundColor: '#f9fafb',
};

const orderNumberLabel = {
  color: '#6b7280',
  fontSize: '12px',
  fontWeight: '600',
  margin: '0 0 8px',
  textTransform: 'uppercase' as const,
  letterSpacing: '1px',
};

const orderNumber = {
  color: '#2c1810',
  fontSize: '24px',
  fontWeight: '700',
  margin: '0',
  fontFamily: '"Courier New", monospace',
};

const divider = {
  borderColor: '#e5e7eb',
  margin: '24px 0',
};

const itemRow = {
  padding: '12px 32px',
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

const itemPrice = {
  color: '#6b7280',
  fontSize: '14px',
  margin: '0 0 4px',
};

const itemTotal = {
  color: '#2c1810',
  fontSize: '16px',
  fontWeight: '600',
  margin: '0',
};

const summaryRow = {
  padding: '8px 32px',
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
  padding: '16px 32px',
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
  padding: '0 32px',
};

const footer = {
  padding: '32px 32px 0',
  textAlign: 'center' as const,
};

const footerText = {
  color: '#6b7280',
  fontSize: '14px',
  lineHeight: '20px',
  margin: '0 0 12px',
};

const link = {
  color: '#c1674a',
  textDecoration: 'underline',
};
