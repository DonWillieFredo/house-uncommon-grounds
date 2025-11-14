# Quick Setup Guide

Get House of Uncommon Grounds running locally in under 10 minutes!

## Prerequisites

- Node.js 18+ installed
- pnpm installed (`npm install -g pnpm`)
- Docker (for MySQL) or local MySQL installation

---

## Step 1: Clone and Install

```bash
cd house-uncommon-grounds
pnpm install
```

---

## Step 2: Set Up MySQL Database

### Option A: Using Docker (Recommended)

```bash
docker run --name mysql-dev \
  -e MYSQL_ROOT_PASSWORD=password \
  -e MYSQL_DATABASE=house_uncommon_grounds \
  -p 3306:3306 \
  -d mysql:8
```

### Option B: Using Local MySQL

Create a database named `house_uncommon_grounds`

```sql
CREATE DATABASE house_uncommon_grounds;
```

---

## Step 3: Configure Environment Variables

```bash
cp .env.example .env
```

Edit `.env` and set minimum required values:

```env
# Database
DATABASE_URL=mysql://root:password@localhost:3306/house_uncommon_grounds

# Auth (generate a random string)
JWT_SECRET=your-super-secret-key-change-this

# Stripe Test Keys (get from https://dashboard.stripe.com/test/apikeys)
STRIPE_SECRET_KEY=sk_test_your_key_here
STRIPE_PUBLISHABLE_KEY=pk_test_your_key_here
STRIPE_WEBHOOK_SECRET=  # Leave empty for now, we'll set this up later

# Email (optional for local dev - will log to console if not set)
RESEND_API_KEY=  # Leave empty to test without sending emails
ADMIN_EMAIL=admin@localhost.com
```

---

## Step 4: Run Database Migrations

```bash
pnpm run db:push
```

This creates all necessary tables in your database.

---

## Step 5: Seed Products

```bash
pnpm run db:seed
```

This adds 15 coffee products to your database.

---

## Step 6: Create Admin User

```bash
pnpm run db:seed-admin
```

Follow the prompts to create an admin account.

---

## Step 7: Start Development Server

```bash
pnpm run dev
```

Visit: **http://localhost:3000**

---

## What You Can Do Now

✅ Browse products at `/shop`
✅ Add items to cart
✅ Go through checkout flow
✅ Access admin dashboard at `/admin/orders`

---

## Testing Stripe Payments Locally

### Option 1: Without Webhooks (Simplified)

Just use test credit cards in checkout:
- **Success**: `4242 4242 4242 4242`
- **Decline**: `4000 0000 0000 0002`
- Use any future expiry date and any 3-digit CVC

Orders will be created but emails won't be sent (webhook required for that).

### Option 2: With Webhooks (Full Testing)

1. Install Stripe CLI:
   ```bash
   # macOS
   brew install stripe/stripe-cli/stripe

   # Windows
   scoop install stripe

   # Linux
   # Download from https://github.com/stripe/stripe-cli/releases
   ```

2. Login to Stripe:
   ```bash
   stripe login
   ```

3. Forward webhooks to localhost:
   ```bash
   stripe listen --forward-to localhost:3000/api/stripe
   ```

4. Copy the webhook signing secret and add to `.env`:
   ```env
   STRIPE_WEBHOOK_SECRET=whsec_xxxxx
   ```

5. Restart your dev server

Now orders will be created AND emails will be logged to console!

---

## Testing Email Templates

### Without Resend (Console Logging)

If `RESEND_API_KEY` is not set, emails are logged to console:

```
📧 [DEV MODE] Order confirmation email would be sent to: customer@example.com
   Order: ORD-ABC123
```

### With Resend (Real Emails)

1. Sign up at https://resend.com (free for 3k emails/month)
2. Get API key
3. Add to `.env`:
   ```env
   RESEND_API_KEY=re_your_key_here
   RESEND_FROM_EMAIL=House of Uncommon Grounds <onboarding@resend.dev>
   ```
4. Restart dev server

Now real emails will be sent!

---

## Troubleshooting

### Port 3000 already in use
```bash
# The app will automatically find an available port
# Check the console output for the actual port being used
```

### Database connection error
```bash
# Check if MySQL is running
docker ps

# Restart MySQL container
docker restart mysql-dev
```

### "Products table doesn't exist"
```bash
# Run migrations again
pnpm run db:push
```

### Stripe webhook not working
```bash
# Make sure stripe listen is running in a separate terminal
stripe listen --forward-to localhost:3000/api/stripe
```

---

## Next Steps

Once you have everything running locally:

1. **Test the complete flow**
   - Add products to cart
   - Go through checkout
   - Use test card `4242 4242 4242 4242`
   - Check admin dashboard for new order

2. **Customize the content**
   - Update product descriptions
   - Add real product images (when ready)
   - Customize email templates in `server/emails/`

3. **Deploy to production**
   - See [DEPLOYMENT.md](./DEPLOYMENT.md)
   - Push to GitHub
   - Deploy to Railway

---

## Quick Command Reference

```bash
# Development
pnpm run dev              # Start dev server
pnpm run build            # Build for production
pnpm run check            # TypeScript type check
pnpm run format           # Format code

# Database
pnpm run db:push          # Run migrations
pnpm run db:seed          # Seed products
pnpm run db:seed-admin    # Create admin user

# Testing
pnpm run test             # Run tests
```

---

## Need Help?

- Check [README.md](./README.md) for project overview
- See [DEPLOYMENT.md](./DEPLOYMENT.md) for production deployment
- Review environment variables in `.env.example`

---

**Happy coding! ☕**
