# Deployment Checklist

Use this checklist to deploy House of Uncommon Grounds to Railway.

---

## ✅ Pre-Deployment (Completed)

- [x] Project cleaned up (removed docs, old files)
- [x] Email integration added (Resend)
- [x] Product seeding script created (15 products)
- [x] Admin user creation script created
- [x] Environment configuration documented
- [x] Local development tested
- [x] Git repository initialized
- [x] All changes committed

---

## 📋 Deployment Steps

### **Step 1: Push to GitHub** ⏳

```bash
# Create repository on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/house-uncommon-grounds.git
git branch -M main
git push -u origin main
```

---

### **Step 2: Sign Up for Required Services**

#### **Stripe** (Required)
1. Sign up at https://stripe.com
2. Get test keys from https://dashboard.stripe.com/test/apikeys
3. Note down:
   - `STRIPE_SECRET_KEY` (starts with `sk_test_`)
   - `STRIPE_PUBLISHABLE_KEY` (starts with `pk_test_`)

#### **Resend** (Required for emails)
1. Sign up at https://resend.com (FREE - 3k emails/month)
2. Create API key at https://resend.com/api-keys
3. Note down: `RESEND_API_KEY` (starts with `re_`)
4. Verify domain or use test domain

#### **Railway** (Hosting)
1. Sign up at https://railway.app
2. Connect GitHub account
3. You get $5 free credit monthly

---

### **Step 3: Deploy to Railway**

1. **Create New Project**
   - Go to https://railway.app/new
   - Select "Deploy from GitHub repo"
   - Choose `house-uncommon-grounds`

2. **Add MySQL Database**
   - Click "+ New" in Railway project
   - Select "Database" → "Add MySQL"
   - Railway auto-sets `DATABASE_URL`

3. **Configure Environment Variables**
   - Go to project settings → Variables
   - Add all from the list below

4. **Deploy**
   - Railway deploys automatically
   - Wait 2-5 minutes for first deployment

---

### **Step 4: Environment Variables for Railway**

```bash
# Application
NODE_ENV=production
VITE_APP_ID=house-uncommon-grounds

# Authentication
JWT_SECRET=<GENERATE_RANDOM_STRING>  # Use: openssl rand -base64 32

# Stripe (from Step 2)
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=  # Will add after Step 5

# Resend Email (from Step 2)
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL=House of Uncommon Grounds <orders@yourdomain.com>
ADMIN_EMAIL=your-email@example.com

# AWS S3 (Optional - can add later)
# AWS_ACCESS_KEY_ID=
# AWS_SECRET_ACCESS_KEY=
# AWS_REGION=
# AWS_BUCKET_NAME=
```

**DATABASE_URL** is automatically set by Railway ✅

---

### **Step 5: Run Database Migrations**

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Link to project
railway link

# Run migrations
railway run pnpm run db:push

# Seed products
railway run pnpm run db:seed

# Create admin user (optional)
railway run pnpm run db:seed-admin
```

---

### **Step 6: Configure Stripe Webhook**

1. Get your Railway URL (e.g., `https://house-uncommon-grounds-production.up.railway.app`)

2. Go to https://dashboard.stripe.com/test/webhooks

3. Click "Add endpoint"

4. Configure:
   - **Endpoint URL**: `https://your-app.railway.app/api/stripe`
   - **Events to send**: Select `checkout.session.completed`

5. Copy the **Webhook signing secret** (starts with `whsec_`)

6. Add to Railway environment variables:
   ```
   STRIPE_WEBHOOK_SECRET=whsec_your_secret_here
   ```

7. Railway will auto-redeploy

---

### **Step 7: Configure Resend Domain**

**Option A: Use Resend Test Domain** (Quick)
```bash
RESEND_FROM_EMAIL=House of Uncommon Grounds <onboarding@resend.dev>
```

**Option B: Use Your Domain** (Recommended for production)
1. Go to https://resend.com/domains
2. Click "Add Domain"
3. Add your domain (e.g., `houseofuncommongrounds.com`)
4. Add DNS records as instructed
5. Wait for verification
6. Update `RESEND_FROM_EMAIL`:
   ```
   RESEND_FROM_EMAIL=House of Uncommon Grounds <orders@yourdomain.com>
   ```

---

### **Step 8: Test in Production**

1. **Visit Your Site**
   - Open your Railway URL
   - Browse products at `/shop`

2. **Test Checkout**
   - Add items to cart
   - Go through checkout
   - Use test card: `4242 4242 4242 4242`
   - Any future expiry, any CVC

3. **Verify Order Created**
   - Check email for order confirmation
   - Check admin email for notification
   - Visit `/admin/orders` (if admin user created)

4. **Check Stripe Dashboard**
   - Go to https://dashboard.stripe.com/test/payments
   - See successful payment

---

## 🔍 Troubleshooting

### Build Fails
- Check Railway logs for errors
- Verify all environment variables are set
- Make sure `DATABASE_URL` exists

### Database Connection Errors
- Ensure MySQL database is added to Railway project
- Check `DATABASE_URL` is set correctly
- Run migrations: `railway run pnpm run db:push`

### Stripe Webhook Not Working
- Verify webhook URL is correct
- Check `STRIPE_WEBHOOK_SECRET` is set
- View webhook attempts in Stripe dashboard
- Check Railway logs for webhook errors

### Emails Not Sending
- Verify `RESEND_API_KEY` is set
- Check `RESEND_FROM_EMAIL` uses verified domain
- View logs in Resend dashboard
- Check Railway logs for email errors

### No Products Showing
- Run seed script: `railway run pnpm run db:seed`
- Check database: `railway run -- mysql -u root -p house_uncommon_grounds -e "SELECT * FROM products;"`

---

## 🎯 Post-Deployment

### **Optional Enhancements**

- [ ] Set up custom domain
- [ ] Switch Stripe to live mode (when ready)
- [ ] Add product images to S3
- [ ] Set up monitoring (Sentry, UptimeRobot)
- [ ] Enable HTTPS (automatic with Railway)
- [ ] Add Google Analytics
- [ ] Create database backup strategy

---

## 📊 Expected Costs

| Service | Cost |
|---------|------|
| Railway (Hobby) | $5-20/month |
| Resend (Free tier) | $0 (3k emails/month) |
| Stripe | Pay per transaction only |
| **Total** | **~$5-20/month** |

---

## 🆘 Need Help?

- Railway docs: https://docs.railway.app
- Stripe docs: https://stripe.com/docs
- Resend docs: https://resend.com/docs
- Project docs: See README.md, SETUP.md, DEPLOYMENT.md

---

**Good luck with your deployment! ☕🚀**
