# House of Uncommon Grounds

A modern, full-stack e-commerce platform for a specialty coffee roaster, built with React, Express, and MySQL.

## Features

- 🛒 **Full E-Commerce** - Product catalog, shopping cart, checkout with Stripe
- ☕ **Coffee Subscriptions** - Flexible subscription plans for regular deliveries
- 📧 **Email Notifications** - Automated order confirmations and admin alerts via Resend
- 👨‍💼 **Admin Dashboard** - Order management, status tracking, and analytics
- 📱 **Responsive Design** - Mobile-first design with smooth animations
- 🔒 **Secure Payments** - Stripe integration with webhook handling
- 🎨 **Beautiful UI** - shadcn/ui components with custom coffee shop branding

## Tech Stack

### Frontend
- React 19 with Vite
- TypeScript
- Tailwind CSS 4
- Framer Motion (animations)
- shadcn/ui components
- tRPC + TanStack Query
- Wouter (routing)

### Backend
- Node.js + Express
- tRPC (type-safe APIs)
- Drizzle ORM
- MySQL database
- Stripe payment processing
- Resend email service
- AWS S3 file storage

## Quick Start

### Prerequisites

- Node.js 18+
- pnpm (or npm/yarn)
- MySQL 8+

### Installation

1. **Clone and install dependencies**
   ```bash
   git clone <repository-url>
   cd house-uncommon-grounds
   pnpm install
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Set up database**
   ```bash
   # Start MySQL (using Docker)
   docker run --name mysql-dev \\
     -e MYSQL_ROOT_PASSWORD=password \\
     -e MYSQL_DATABASE=house_uncommon_grounds \\
     -p 3306:3306 \\
     -d mysql:8

   # Run migrations
   pnpm run db:push
   ```

4. **Start development server**
   ```bash
   pnpm run dev
   ```

   Visit http://localhost:3000

## Development

### Available Scripts

- `pnpm run dev` - Start development server with hot reload
- `pnpm run build` - Build for production
- `pnpm run start` - Start production server
- `pnpm run check` - Type check with TypeScript
- `pnpm run format` - Format code with Prettier
- `pnpm run test` - Run tests
- `pnpm run db:push` - Run database migrations

### Project Structure

```
house-uncommon-grounds/
├── client/                  # Frontend React app
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── hooks/          # Custom hooks
│   │   ├── lib/            # Utilities
│   │   └── pages/          # Page components
│   └── public/             # Static assets
├── server/                 # Backend Express app
│   ├── _core/              # Core server functionality
│   ├── emails/             # Email templates (React Email)
│   ├── db.ts               # Database queries
│   ├── email.ts            # Email service
│   ├── orderRouter.ts      # Order API routes
│   ├── productRouter.ts    # Product API routes
│   └── stripe.ts           # Stripe configuration
├── shared/                 # Shared types and constants
├── drizzle/                # Database schema and migrations
└── scripts/                # Build and deployment scripts
```

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

### Quick Deploy to Railway

1. Push code to GitHub
2. Create new Railway project from GitHub repo
3. Add MySQL database
4. Configure environment variables
5. Deploy! 🚀

Estimated cost: **$5-20/month**

## Configuration

### Environment Variables

See `.env.example` for all available configuration options.

Required variables:
- `DATABASE_URL` - MySQL connection string
- `STRIPE_SECRET_KEY` - Stripe API key
- `STRIPE_WEBHOOK_SECRET` - Stripe webhook secret
- `RESEND_API_KEY` - Resend email API key
- `JWT_SECRET` - Secret for JWT tokens

### Email Templates

Email templates are located in `server/emails/` and built with React Email:
- `order-confirmation.tsx` - Customer order confirmation
- `admin-order-notification.tsx` - Admin new order alert

Customize these templates to match your branding.

### Product Data

Products are managed through the database. To add products:
1. Use the admin dashboard (future feature)
2. Or insert directly into the `products` table

## Features in Detail

### E-Commerce
- Product filtering by roast level, origin, flavor
- Advanced shopping cart with quantity management
- Multiple shipping options with dynamic pricing
- Free shipping over $40
- Stripe Checkout integration
- Order confirmation page

### Admin Dashboard
- View all orders with filtering
- Update order status (pending, processing, shipped, delivered)
- Print order details
- Order search and sorting
- Real-time status updates

### Email Notifications
- Beautiful, branded email templates
- Automatic order confirmations to customers
- Admin notifications for new orders
- Includes order details, shipping info, and tracking

## Contributing

This is a private project for House of Uncommon Grounds.

## License

MIT License - see LICENSE file for details

## Support

For issues or questions:
- Email: support@houseofuncommongrounds.com
- See [DEPLOYMENT.md](./DEPLOYMENT.md) for troubleshooting

---

Built with ☕ by House of Uncommon Grounds
