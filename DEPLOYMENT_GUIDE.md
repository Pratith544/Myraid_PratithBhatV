# Deployment Guide - Vercel

This guide walks through deploying the Task Management Application to Vercel.

## Prerequisites

- GitHub account
- Vercel account (free signup at https://vercel.com)
- MongoDB Atlas account with a cluster set up

## Step 1: Push to GitHub

1. Create a new repository on GitHub
2. Initialize git (if not already done):
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

## Step 2: Create MongoDB Atlas Cluster

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create a database user:
   - Go to Database Access → Add New Database User
   - Save username and password
4. Create an IP whitelist:
   - Go to Network Access → Add IP Address
   - Click "Allow Access from Anywhere" (0.0.0.0/0) for development
5. Get the connection string:
   - Click "Connect" on your cluster
   - Select "Connect your application"
   - Copy the MongoDB URI
   - Replace `<password>` with your database user password

## Step 3: Deploy to Vercel

### Option A: Via Vercel Website (Recommended)

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Select the repository
5. Click Continue
6. **Important**: Add environment variables in "Environment Variables":
   ```
   MONGODB_URI = [your_mongodb_uri]
   JWT_SECRET = [generate_new_secret]
   ENCRYPTION_KEY = [generate_new_key]
   NODE_ENV = production
   ```

   Generate secrets with:
   ```bash
   # JWT_SECRET
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

   # ENCRYPTION_KEY (16 bytes = 32 hex chars)
   node -e "console.log(require('crypto').randomBytes(16).toString('hex'))"
   ```

7. Click "Deploy"
8. Wait for deployment to complete
9. Your app will be available at `https://your-project.vercel.app`

### Option B: Via Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts:
   - Confirm project settings
   - Add environment variables when prompted
   - Choose Production environment

## Step 4: Verify Deployment

1. Visit your Vercel URL
2. Test the following flows:
   - Register a new account
   - Login with the account
   - Create a task
   - Search and filter tasks
   - Edit and delete tasks
   - Logout

## Testing the Live App

### Test Registration:
```bash
curl -X POST https://your-app.vercel.app/api/auth?action=register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "TestPass123",
    "confirmPassword": "TestPass123"
  }'
```

### Test Login:
```bash
curl -X POST https://your-app.vercel.app/api/auth?action=login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "TestPass123"
  }' \
  -c cookies.txt
```

### Test Task Creation:
```bash
curl -X POST https://your-app.vercel.app/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Task",
    "description": "This is a test",
    "status": "TODO"
  }' \
  -b cookies.txt
```

## Troubleshooting

### MongoDB Connection Error
- Verify MONGODB_URI in Vercel environment variables
- Check MongoDB IP whitelist includes `0.0.0.0/0`
- Ensure database user password doesn't contain special characters that need URL encoding

### Authentication Errors
- Verify JWT_SECRET is set in environment variables
- Check that token is being sent in cookies
- Ensure NODE_ENV=production

### 500 Errors
- Check Vercel deployment logs
- Look for runtime errors in the Deployment → Logs section
- Check MongoDB connection status

## Updating After Deployment

Changes to your repository automatically deploy to Vercel:
1. Push changes to GitHub
2. Vercel automatically detects and rebuilds
3. The live site updates within seconds

## Custom Domain

To add a custom domain:
1. Go to Vercel Project Settings → Domains
2. Enter your domain
3. Follow the DNS configuration steps
4. SSL certificate is automatically provisioned

## Performance Monitoring

Monitor your app through Vercel Analytics:
- Go to Vercel Dashboard
- Check Real-time logs
- Monitor response times and errors
- Review database usage in MongoDB Atlas

## Security Checklist

✅ Use unique, strong JWT_SECRET and ENCRYPTION_KEY
✅ Never commit .env.local to GitHub
✅ Use HTTP-only cookies (already configured)
✅ Enable IP whitelist restrictions in MongoDB
✅ Set appropriate CORS headers
✅ Regularly update dependencies

## Next Steps

After successful deployment:
1. Share the live URL with others
2. Monitor application logs
3. Set up error tracking (optional: Sentry, LogRocket)
4. Configure custom domain
5. Set up automated backups for MongoDB
6. Monitor costs on both Vercel and MongoDB

---

For more help:
- [Vercel Documentation](https://vercel.com/docs)
- [MongoDB Atlas Documentation](https://docs.mongodb.com/atlas)
- [Next.js Deployment Guide](https://nextjs.org/docs/deployment)
