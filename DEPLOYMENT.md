# Deployment Guide - House of Uncommon Grounds

This guide covers deploying the House of Uncommon Grounds e-commerce platform to Railway.

## Prerequisites

Before deploying, you'll need accounts and API keys for:

1. **Railway** - https://railway.app (for hosting)
2. **Stripe** - https://stripe.com (for payments)
3. **Resend** - https://resend.com (for email notifications)
4. **AWS S3** - https://aws.amazon.com/s3/ (for file storage)

---

## Quick Deploy to Railway

### Step 1: Create Railway Project

1. Go to https://railway.app and sign in with GitHub
2. Click **"New Project"**
3. Select **"Deploy from GitHub repo"**
4. Choose the `house-uncommon-grounds` repository
5. Railway will automatically detect the configuration

### Step 2: Add MySQL Database

1. In your Railway project, click **"+ New"**
2. Select **"Database"** → **"Add MySQL"**
3. Railway will automatically set the `DATABASE_URL` environment variable

### Step 3: Configure Environment Variables

In your Railway project settings, add these environment variables:

#### Required Variables

```bash
NODE_ENV=production
JWT_SECRET=<generate-a-random-secret-key>
STRIPE_SECRET_KEY=<from-stripe-dashboard>
STRIPE_PUBLISHABLE_KEY=<from-stripe-dashboard>
STRIPE_WEBHOOK_SECRET=<configure-after-deployment>
RESEND_API_KEY=<from-resend-dashboard>
RESEND_FROM_EMAIL=House of Uncommon Grounds <orders@yourdomain.com>
ADMIN_EMAIL=admin@yourdomain.com
```

#### Optional Variables (for AWS S3)

```bash
AWS_ACCESS_KEY_ID=<your-aws-key>
AWS_SECRET_ACCESS_KEY=<your-aws-secret>
AWS_REGION=us-east-1
AWS_BUCKET_NAME=<your-bucket-name>
```

### Step 4: Run Database Migrations

1. In Railway, go to your project's **"Deployments"** tab
2. Open the **"Logs"** and wait for the deployment to complete
3. In the Railway dashboard, click on your service
4. Click **"Settings"** → **"Variables"** → **"Raw Editor"**
5. Verify `DATABASE_URL` is set
6. In your terminal, run:

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login to Railway
railway login

# Link to your project
railway link

# Run migrations
railway run pnpm run db:push
```

### Step 5: Configure Stripe Webhook

1. Get your Railway deployment URL (e.g., `https://your-app.up.railway.app`)
2. Go to https://dashboard.stripe.com/webhooks
3. Click **"Add endpoint"**
4. Enter URL: `https://your-app.up.railway.app/api/stripe`
5. Select event: `checkout.session.completed`
6. Click **"Add endpoint"**
7. Copy the **Webhook signing secret** (starts with `whsec_`)
8. In Railway, add environment variable:
   ```
   STRIPE_WEBHOOK_SECRET=whsec_your_secret_here
   ```

### Step 6: Configure Resend Email

1. Go to https://resend.com
2. Add and verify your domain
3. Create an API key
4. Update Railway environment variables:
   ```
   RESEND_FROM_EMAIL=House of Uncommon Grounds <orders@yourdomain.com>
   ```

### Step 7: Create Admin User

1. Visit your deployed site: `https://your-app.up.railway.app`
2. Sign up for an account
3. In Railway, run:
   ```bash
   railway run pnpm run db:push
   ```
4. Manually update the user role to 'admin' in the database

---

## Local Development

### Setup

1. Clone the repository
2. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
3. Fill in your environment variables in `.env`
4. Install dependencies:
   ```bash
   pnpm install
   ```
5. Set up local MySQL database:
   ```bash
   # Using Docker
   docker run --name mysql-dev -e MYSQL_ROOT_PASSWORD=password -e MYSQL_DATABASE=house_uncommon_grounds -p 3306:3306 -d mysql:8
   ```
6. Run database migrations:
   ```bash
   pnpm run db:push
   ```
7. Start development server:
   ```bash
   pnpm run dev
   ```

### Testing Stripe Locally

1. Install Stripe CLI: https://stripe.com/docs/stripe-cli
2. Login to Stripe:
   ```bash
   stripe login
   ```
3. Forward webhooks to local server:
   ```bash
   stripe listen --forward-to localhost:3000/api/stripe
   ```
4. Copy the webhook signing secret and add to `.env`:
   ```
   STRIPE_WEBHOOK_SECRET=whsec_...
   ```

### Testing Emails Locally

In development mode, if `RESEND_API_KEY` is not set, emails will be logged to console instead of being sent.

---

## Environment Variables Reference

| Variable | Required | Description |
|----------|----------|-------------|
| `NODE_ENV` | Yes | `development` or `production` |
| `PORT` | No | Server port (default: 3000) |
| `DATABASE_URL` | Yes | MySQL connection string |
| `JWT_SECRET` | Yes | Secret key for JWT tokens |
| `STRIPE_SECRET_KEY` | Yes | Stripe secret API key |
| `STRIPE_PUBLISHABLE_KEY` | Yes | Stripe publishable API key |
| `STRIPE_WEBHOOK_SECRET` | Yes | Stripe webhook signing secret |
| `RESEND_API_KEY` | Yes | Resend email API key |
| `RESEND_FROM_EMAIL` | Yes | From email address |
| `ADMIN_EMAIL` | Yes | Admin notification email |
| `AWS_ACCESS_KEY_ID` | No | AWS S3 access key |
| `AWS_SECRET_ACCESS_KEY` | No | AWS S3 secret key |
| `AWS_REGION` | No | AWS S3 region |
| `AWS_BUCKET_NAME` | No | AWS S3 bucket name |

---

## Monitoring & Maintenance

### View Logs

```bash
railway logs
```

### Check Database

```bash
railway run pnpm run db:push
```

### Restart Service

In Railway dashboard:
1. Go to your service
2. Click **"Settings"** → **"Redeploy"**

---

## Troubleshooting

### Build Failures

- Check Railway logs for specific errors
- Verify all environment variables are set
- Ensure `DATABASE_URL` is correctly formatted

### Database Connection Errors

- Verify MySQL database is running in Railway
- Check `DATABASE_URL` format: `mysql://user:password@host:port/database`

### Email Not Sending

- Verify `RESEND_API_KEY` is set
- Check domain is verified in Resend
- Verify `RESEND_FROM_EMAIL` matches verified domain

### Stripe Webhook Not Working

- Verify webhook URL is correct: `https://yourdomain.com/api/stripe`
- Check `STRIPE_WEBHOOK_SECRET` is correctly set
- View webhook delivery attempts in Stripe dashboard

---

## Production Checklist

- [ ] All environment variables configured
- [ ] MySQL database provisioned and migrated
- [ ] Stripe webhook configured and tested
- [ ] Resend domain verified
- [ ] Admin user created
- [ ] SSL/HTTPS enabled (automatic with Railway)
- [ ] Custom domain configured (optional)
- [ ] Backup strategy in place
- [ ] Monitoring set up

---

## Support

For issues with:
- **Railway**: https://railway.app/help
- **Stripe**: https://support.stripe.com
- **Resend**: https://resend.com/support
